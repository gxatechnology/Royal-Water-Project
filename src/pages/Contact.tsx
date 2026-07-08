import React, { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react'
import { getWhatsAppLink } from '../config/whatsapp'
import { GradientTextureLayer } from '../components/BrandedBackground'

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = {
      full_name: (document.getElementById('contactName') as HTMLInputElement).value.trim(),
      email: (document.getElementById('contactEmail') as HTMLInputElement).value.trim(),
      mobile: (document.getElementById('contactMobile') as HTMLInputElement).value.trim(),
      company_name: (document.getElementById('contactCompany') as HTMLInputElement).value.trim(),
      city: (document.getElementById('contactCity') as HTMLInputElement).value.trim(),
      state: (document.getElementById('contactState') as HTMLInputElement).value.trim(),
      product_interest: (document.getElementById('contactProduct') as HTMLSelectElement).value,
      industry: (document.getElementById('contactIndustry') as HTMLSelectElement).value,
      brochure_id: 'general-inquiry',
      source_url: window.location.pathname,
      message: (document.getElementById('contactMessage') as HTMLTextAreaElement).value.trim()
    };

    try {
      const response = await fetch('/api/leads/brochure', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
        (e.target as HTMLFormElement).reset();
      } else {
        alert(data.error || 'Failed to send inquiry.');
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      alert('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 bg-themeBg min-h-screen text-themeText">
      
      {/* Banner */}
      <section className="relative overflow-hidden py-24 text-center border-b border-themeBorder">
        <GradientTextureLayer />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold font-display mb-3 text-white">Contact Industrial Sales</h1>
          <p className="text-sm md:text-base text-themeTextMuted max-w-xl mx-auto uppercase tracking-widest font-semibold">
            Engineering offices, coordinates, and custom sizing requests.
          </p>
        </div>
      </section>

      {/* Contact details & Form */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
          
          {/* Column 1: Info Cards */}
          <div className="lg:col-span-1 bg-themeCard text-white p-8 rounded-2xl flex flex-col justify-between shadow-premium border border-themeBorder relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            <div className="space-y-8 relative z-10">
              <h3 className="text-2xl font-bold font-display text-themeText border-b border-themeBorder pb-2 inline-block">Office Channels</h3>
              
              <div className="flex gap-4">
                <MapPin className="text-[#D32F2F] flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-bold text-sm text-white">Registered Factory Address</h5>
                  <p className="text-xs text-themeTextMuted leading-relaxed mt-1">
                    Khata No. 435-436, Near Madhu Gas Godown, Basai Industrial Area, Sardar Wali Gali, Gurugram, Haryana-122006, India.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="text-[#D32F2F] flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-bold text-sm text-white">Direct Phone Line</h5>
                  <p className="text-xs text-themeTextMuted mt-1">+91-8800845716</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="text-[#D32F2F] flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-bold text-sm text-white">Sales & General Inquiry</h5>
                  <p className="text-xs text-themeTextMuted mt-1">sales@royalwaterproject.com</p>
                  <p className="text-xs text-themeTextMuted">info@royalwaterproject.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="text-[#D32F2F] flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-bold text-sm text-white">Working Hours</h5>
                  <p className="text-xs text-themeTextMuted mt-1">Monday - Saturday: 9am to 6pm</p>
                  <p className="text-xs text-themeTextMuted">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a 
              href={getWhatsAppLink(true)} 
              target="_blank" 
              rel="noreferrer"
              className="mt-8 bg-[#25D366] hover:bg-[#20ba5a] active:bg-[#128C7E] active:scale-95 text-themeText font-bold text-xs uppercase tracking-wider py-3.5 rounded-lg flex items-center justify-center gap-1.5 shadow-lg relative z-10 w-full btn-hover-effect transition-all"
            >
              <MessageSquare size={16} /> WhatsApp Chat Support
            </a>
          </div>

          {/* Column 2 & 3: Contact Form */}
          <div className="lg:col-span-2 bg-themeCard p-8 rounded-2xl shadow-premium border border-themeBorder">
            <h4 className="text-2xl font-bold font-display text-themeText mb-2">Request Structural Calculations</h4>
            <p className="text-xs text-themeTextMuted mb-6">Fill out the detailed matrix below to request P&ID specs and custom tank sizing calculations.</p>

            {success ? (
              <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-6 rounded-xl text-center">
                <i className="fa-solid fa-circle-check text-4xl text-green-500 mb-3 animate-bounce"></i>
                <h5 className="font-bold text-base">Inquiry Submitted Successfully!</h5>
                <p className="text-xs mt-1">Thank you. An engineering project manager will contact you with structural layouts soon.</p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="mt-4 border border-green-500/30 hover:bg-green-500/20 text-green-400 text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-themeTextMuted">Full Name *</label>
                    <input type="text" id="contactName" required placeholder="E.g., John Doe" className="bg-themeBgAlt border border-themeBorder rounded-lg p-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-primary" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-themeTextMuted">Business Email *</label>
                    <input type="email" id="contactEmail" required placeholder="E.g., manager@tatasteel.com" className="bg-themeBgAlt border border-themeBorder rounded-lg p-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-themeTextMuted">Mobile Number *</label>
                    <input type="tel" id="contactMobile" required placeholder="E.g., +91 9988776655" className="bg-themeBgAlt border border-themeBorder rounded-lg p-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-primary" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-themeTextMuted">Company Name *</label>
                    <input type="text" id="contactCompany" required placeholder="E.g., Tata Group" className="bg-themeBgAlt border border-themeBorder rounded-lg p-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-themeTextMuted">City *</label>
                    <input type="text" id="contactCity" required placeholder="E.g., Noida" className="bg-themeBgAlt border border-themeBorder rounded-lg p-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-primary" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-themeTextMuted">State *</label>
                    <input type="text" id="contactState" required placeholder="E.g., Uttar Pradesh" className="bg-themeBgAlt border border-themeBorder rounded-lg p-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-themeTextMuted">Target Product Category *</label>
                    <select id="contactProduct" required className="bg-[#0D1324] border border-themeBorder rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-primary">
                      <option value="FRP Tanks">FRP Storage Tanks</option>
                      <option value="Zincalume Corrugated Storage Tanks">Zincalume Corrugated Storage Tanks</option>
                      <option value="Glass Fused Steel Tanks">Glass Fused Steel (GFS) Tanks</option>
                      <option value="Fusion Bonded Epoxy Tanks">Fusion Bonded Epoxy (FBE) Tanks</option>
                      <option value="Grain Storage Tanks">Grain Storage Silos</option>
                      <option value="Custom Solutions">Underground & Special Solutions</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-themeTextMuted">Industry / Sector *</label>
                    <select id="contactIndustry" required className="bg-[#0D1324] border border-themeBorder rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-primary">
                      <option value="Wastewater / Sewage (ETP/STP)">ETP & STP Wastewater</option>
                      <option value="Fire Protection">Fire Protection Systems</option>
                      <option value="Industrial Process">Industrial Manufacturing</option>
                      <option value="Chemical Storage">Chemical Processing</option>
                      <option value="Agriculture / Grain">Agriculture & Grain</option>
                      <option value="Municipal Water">Municipal Infrastructure</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-themeTextMuted">Requirements Description *</label>
                  <textarea id="contactMessage" required placeholder="Briefly describe capacity required (e.g. 500 KL), storage medium (effluent, raw water, grains), and site layout guidelines..." className="bg-themeBgAlt border border-themeBorder rounded-lg p-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-primary min-h-[100px] resize-y" />
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-[#1565C0] hover:bg-primary-light disabled:opacity-50 text-themeText font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 uppercase text-xs tracking-wider shadow-lg btn-hover-effect transition-colors"
                >
                  <Send size={14} /> {loading ? 'Submitting query...' : 'Send Inquiry Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section className="py-24 bg-themeBgAlt border-t border-themeBorder">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-2xl font-bold font-display text-themeText mb-8">Registered Location Coordinates</h3>
          <div className="w-full h-96 rounded-2xl overflow-hidden border border-themeBorder shadow-md">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.8227651034407!2d76.99388371507856!3d28.45470878248888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d65aa2cdad%3A0x6e8e89547dbe6be0!2sBasai%20Rd%2C%20Basai%20Industrial%20Area%2C%20Gurugram%2C%20Haryana%20122006!5e0!3m2!1sen!2sin!4v1625752945281!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
              allowFullScreen={true}
              loading="lazy"
              title="Factory location map"
            />
          </div>
        </div>
      </section>

    </div>
  );
}
