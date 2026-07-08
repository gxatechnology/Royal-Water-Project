import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, Check, ShieldCheck, Download } from 'lucide-react'
import confetti from 'canvas-confetti'

// Zod schema matching the form requirements
const leadFormSchema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  company_name: z.string().min(2, 'Company must be at least 2 characters'),
  mobile: z.string().min(8, 'Enter a valid mobile number (min 8 digits)'),
  email: z.string().email('Please enter a valid email address'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  product_interest: z.string().min(1, 'Please select a product'),
  message: z.string().optional()
});

type LeadFormInput = z.infer<typeof leadFormSchema>;

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  brochureId: string;
  defaultProduct: string;
}

export default function LeadModal({ isOpen, onClose, brochureId, defaultProduct }: LeadModalProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm<LeadFormInput>({
    resolver: zodResolver(leadFormSchema)
  });

  // Sync default product selection when modal props change
  useEffect(() => {
    if (isOpen) {
      setValue('product_interest', defaultProduct);
      setSuccess(false);
      reset({
        product_interest: defaultProduct,
        full_name: '',
        company_name: '',
        mobile: '',
        email: '',
        city: '',
        state: '',
        message: ''
      });
    }
  }, [isOpen, defaultProduct, setValue, reset]);

  const onSubmit = async (data: LeadFormInput) => {
    setLoading(true);
    try {
      const response = await fetch('/api/leads/brochure', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...data,
          industry: 'Industrial', // default for backend compatibility
          source_url: window.location.pathname
        })
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setSuccess(true);
        
        // Fire confetti!
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });

        // Trigger automatic brochure PDF download
        const downloadLink = document.createElement('a');
        downloadLink.href = resData.download_url;
        downloadLink.setAttribute('download', resData.download_url.split('/').pop() || brochureId);
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);

        // Auto-close modal after 4 seconds
        setTimeout(() => {
          onClose();
        }, 4000);
      } else {
        alert(resData.error || 'Failed to submit request. Please try again.');
      }
    } catch (err) {
      console.error('Lead submit error:', err);
      alert('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#091D37]/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div 
        className="bg-white w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-border animate-fade-in-up relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-white hover:text-accent transition-colors z-10"
          aria-label="Close modal"
        >
          <X size={22} />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-6">
          <h4 className="text-xl font-bold font-display">Download Product Brochure</h4>
          <p className="text-xs text-white/80 mt-1">
            Please provide your details to receive the brochure. Our technical team may contact you to assist with your project requirements.
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          {!success ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-primary-dark">Full Name *</label>
                  <input 
                    type="text" 
                    placeholder="E.g., John Doe"
                    {...register('full_name')}
                    className="border border-border rounded-lg p-2 text-sm focus:outline-none focus:border-primary"
                  />
                  {errors.full_name && <span className="text-[10px] text-red-500 font-medium">{errors.full_name.message}</span>}
                </div>
                
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-primary-dark">Company Name *</label>
                  <input 
                    type="text" 
                    placeholder="E.g., Tata Steel"
                    {...register('company_name')}
                    className="border border-border rounded-lg p-2 text-sm focus:outline-none focus:border-primary"
                  />
                  {errors.company_name && <span className="text-[10px] text-red-500 font-medium">{errors.company_name.message}</span>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-primary-dark">Mobile Number *</label>
                  <input 
                    type="tel" 
                    placeholder="E.g., +91 9988776655"
                    {...register('mobile')}
                    className="border border-border rounded-lg p-2 text-sm focus:outline-none focus:border-primary"
                  />
                  {errors.mobile && <span className="text-[10px] text-red-500 font-medium">{errors.mobile.message}</span>}
                </div>
                
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-primary-dark">Business Email *</label>
                  <input 
                    type="email" 
                    placeholder="E.g., john@cipla.com"
                    {...register('email')}
                    className="border border-border rounded-lg p-2 text-sm focus:outline-none focus:border-primary"
                  />
                  {errors.email && <span className="text-[10px] text-red-500 font-medium">{errors.email.message}</span>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-primary-dark">City *</label>
                  <input 
                    type="text" 
                    placeholder="E.g., Mumbai"
                    {...register('city')}
                    className="border border-border rounded-lg p-2 text-sm focus:outline-none focus:border-primary"
                  />
                  {errors.city && <span className="text-[10px] text-red-500 font-medium">{errors.city.message}</span>}
                </div>
                
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-primary-dark">State *</label>
                  <input 
                    type="text" 
                    placeholder="E.g., Maharashtra"
                    {...register('state')}
                    className="border border-border rounded-lg p-2 text-sm focus:outline-none focus:border-primary"
                  />
                  {errors.state && <span className="text-[10px] text-red-500 font-medium">{errors.state.message}</span>}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-primary-dark">Product Interested In *</label>
                <select 
                  {...register('product_interest')}
                  className="border border-border rounded-lg p-2 text-sm bg-white focus:outline-none focus:border-primary w-full"
                >
                  <option value="FRP Storage Tanks">FRP Storage Tanks</option>
                  <option value="Zincalume Corrugated Tanks">Zincalume Corrugated Tanks</option>
                  <option value="Glass Fused Steel (GFS) Tanks">Glass Fused Steel (GFS) Tanks</option>
                  <option value="Fusion Bonded Epoxy (FBE) Tanks">Fusion Bonded Epoxy (FBE) Tanks</option>
                  <option value="Grain Silos & Systems">Grain Silos & Systems</option>
                  <option value="Underground & Custom Tanks">Underground & Custom Tanks</option>
                </select>
                {errors.product_interest && <span className="text-[10px] text-red-500 font-medium">{errors.product_interest.message}</span>}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-primary-dark">Project Requirement / Message (Optional)</label>
                <textarea 
                  placeholder="Describe your fluid capacity requirements, layout details, or certifications needed..."
                  {...register('message')}
                  className="border border-border rounded-lg p-2 text-sm focus:outline-none focus:border-primary min-h-[70px] resize-y"
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 disabled:opacity-50 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 uppercase text-xs tracking-wider shadow-lg btn-hover-effect"
              >
                <Download size={14} /> {loading ? 'Registering request...' : 'Download Brochure'}
              </button>

              <div className="text-[10px] text-text-muted text-center flex items-center justify-center gap-1">
                <ShieldCheck size={12} className="text-[#38A169]" /> We protect your business contact details securely.
              </div>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-4 animate-bounce">
                <Check size={36} />
              </div>
              <h5 className="text-lg font-bold text-primary-dark">Thank you!</h5>
              <p className="text-sm text-text-muted mt-2 max-w-sm">
                Thank you! Your brochure download has started. Our team will contact you shortly.
              </p>
              <button 
                onClick={onClose}
                className="mt-6 border border-border hover:bg-slate-50 px-5 py-2 text-sm font-semibold rounded-lg"
              >
                Close Window
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
