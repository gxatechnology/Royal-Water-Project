import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Linkedin, ArrowRight, ShieldCheck } from 'lucide-react'
import { getWhatsAppLink } from '../config/whatsapp'

export default function Footer() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter.');
  };

  return (
    <footer className="bg-[#060810] text-themeTextMuted pt-20 pb-8 border-t border-themeBorder relative overflow-hidden">
      {/* Soft spotlight decoration */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(21,101,192,0.06)_0%,transparent_70%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative z-10">
        
        {/* Column 1: About */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <img 
              src="/images/logo.png" 
              alt="Royal Water Project Logo" 
              className="h-10 object-contain bg-white/95 rounded p-1 shadow-sm"
            />
          </div>
          <p className="text-sm leading-relaxed">
            Royal Water Project Pvt. Ltd. manufactures premium industrial modular bolted steel tanks and agricultural storage systems. Engineered to withstand demanding loads under global standards.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <a 
              href="https://www.linkedin.com/company/royal-water-project/" 
              target="_blank" 
              rel="noreferrer" 
              className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-secondary transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href={getWhatsAppLink(true)} 
              target="_blank" 
              rel="noreferrer" 
              className="w-10 h-10 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white active:bg-[#128C7E] active:scale-95 transition-all duration-300 shadow-sm hover:shadow-[0_4px_15px_rgba(37,211,102,0.4)]"
            >
              <i className="fa-brands fa-whatsapp text-lg"></i>
            </a>
          </div>
        </div>

        {/* Column 2: Quick links */}
        <div>
          <h5 className="font-semibold text-white tracking-wider uppercase text-sm mb-6 border-b border-themeBorder pb-2 inline-block">
            Storage Systems
          </h5>
          <ul className="flex flex-col gap-3.5 text-sm">
            <li>
              <Link to="/products/frp-tanks" className="hover:text-secondary hover:translate-x-1.5 inline-block transition-transform duration-200">
                FRP Storage Tanks
              </Link>
            </li>
            <li>
              <Link to="/products/zincalume-corrugated-storage-tanks" className="hover:text-secondary hover:translate-x-1.5 inline-block transition-transform duration-200">
                Zincalume Bolted Tanks
              </Link>
            </li>
            <li>
              <Link to="/products/glass-fused-steel-tanks" className="hover:text-secondary hover:translate-x-1.5 inline-block transition-transform duration-200">
                Glass Fused Steel (GFS)
              </Link>
            </li>
            <li>
              <Link to="/products/fusion-bonded-epoxy-tanks" className="hover:text-secondary hover:translate-x-1.5 inline-block transition-transform duration-200">
                Fusion Bonded Epoxy (FBE)
              </Link>
            </li>
            <li>
              <Link to="/products/grain-storage-tanks" className="hover:text-secondary hover:translate-x-1.5 inline-block transition-transform duration-200">
                Grain Silos & Storage
              </Link>
            </li>
            <li>
              <Link to="/industries" className="hover:text-secondary hover:translate-x-1.5 inline-block transition-transform duration-200">
                STP & ETP Tanks
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Corporate Info */}
        <div>
          <h5 className="font-semibold text-white tracking-wider uppercase text-sm mb-6 border-b border-themeBorder pb-2 inline-block">
            Corporate Office
          </h5>
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex gap-2.5">
              <MapPin size={16} className="text-secondary flex-shrink-0 mt-0.5" />
              <span>
                Basai Industrial Area, Sardar Wali Gali, Gurugram, Haryana-122006, India.
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={16} className="text-secondary flex-shrink-0 mt-0.5" />
              <span>+91-8800845716</span>
            </li>
            <li className="flex gap-2.5">
              <Mail size={16} className="text-secondary flex-shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <a href="mailto:sales@royalwaterproject.com" className="hover:text-secondary">sales@royalwaterproject.com</a>
                <a href="mailto:info@royalwaterproject.com" className="hover:text-secondary">info@royalwaterproject.com</a>
              </div>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h5 className="font-semibold text-white tracking-wider uppercase text-sm mb-6 border-b border-themeBorder pb-2 inline-block">
            Insights Newsletter
          </h5>
          <p className="text-sm mb-4">
            Subscribe to receive technical bulletins, compliance updates, and agro silos guidelines.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <div className="relative">
              <input 
                type="email" 
                required 
                placeholder="E.g., manager@factory.com"
                className="w-full bg-themeBgAlt border border-themeBorder rounded-lg py-2.5 pl-3.5 pr-10 text-white placeholder-white/35 focus:outline-none focus:border-primary text-sm"
              />
              <button 
                type="submit" 
                className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary hover:text-white transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="text-[10px] text-white/40 flex items-center gap-1">
              <ShieldCheck size={10} /> We comply with corporate spam guidelines.
            </div>
          </form>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-themeBorder flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <div>
          &copy; {new Date().getFullYear()} Royal Water Project Pvt. Ltd. All rights reserved. Registered in Gurugram, India.
        </div>
        
        <div className="flex items-center gap-4 flex-wrap text-white/50">
          <span className="flex items-center gap-1.5"><i className="fa-solid fa-certificate text-secondary"></i> ISO 9001:2015 Certified</span>
          <span className="h-3 w-px bg-white/20" />
          <Link to="/admin/login" className="hover:text-secondary font-semibold flex items-center gap-1 transition-colors">
            <i className="fa-solid fa-lock text-[10px]"></i> Staff Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
