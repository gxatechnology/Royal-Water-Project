import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Award, Droplet } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { getWhatsAppLink } from '../config/whatsapp'
import ThemeToggle from './ThemeToggle'
import gsap from 'gsap'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'products' | 'industries' | null>(null);
  const location = useLocation();
  
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav drawer on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Toggle mobile dropdown sections
  const toggleDropdown = (section: 'products' | 'industries') => {
    setActiveDropdown(prev => prev === section ? null : section);
  };

  // Magnetic button/link micro-interaction (Vanilla GSAP implementation)
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(target, {
      x: x * 0.28,
      y: y * 0.28,
      duration: 0.35,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.45,
      ease: 'elastic.out(1.1, 0.4)'
    });
  };

  return (
    <>
      {/* Top Banner details */}
      <div className="bg-[#05070C] text-slate-400 text-[11px] py-2 px-4 border-b border-white/5 relative z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <a href="tel:+918800845716" className="hover:text-white flex items-center gap-1.5 transition-colors">
              <i className="fa-solid fa-phone text-primary"></i> +91-8800845716
            </a>
            <a href="mailto:sales@royalwaterproject.com" className="hover:text-white flex items-center gap-1.5 transition-colors">
              <i className="fa-solid fa-envelope text-primary"></i> sales@royalwaterproject.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="opacity-75"><i className="fa-solid fa-clock"></i> Mon - Sat: 9:00 AM - 6:00 PM</span>
            <div className="flex items-center gap-3">
              <a href="https://www.linkedin.com/company/royal-water-project/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                <i className="fa-brands fa-linkedin text-sm"></i>
              </a>
              <a href={getWhatsAppLink(true)} target="_blank" rel="noreferrer" className="text-[#25D366] hover:opacity-80 transition-opacity">
                <i className="fa-brands fa-whatsapp text-sm"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Glass Header */}
      <header 
        ref={headerRef}
        className={`fixed left-0 right-0 z-40 transition-all duration-500 mx-auto px-4 ${
          scrolled 
            ? 'top-0 max-w-full pt-0' 
            : 'top-10 max-w-7xl pt-2'
        }`}
      >
        <div className={`w-full transition-all duration-500 rounded-2xl border ${
          scrolled
            ? 'bg-[#05070C]/80 border-white/5 shadow-2xl backdrop-blur-lg px-6 py-3 rounded-none border-x-0 border-t-0'
            : 'bg-[#0A0F1F]/60 border-white/5 shadow-premium backdrop-blur-md px-8 py-4.5'
        } flex justify-between items-center`}>
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <img 
              src="/images/logo.png" 
              alt="Royal Water Project Logo" 
              className="h-10 md:h-12 object-contain bg-white/95 rounded-xl p-1.5 shadow-md border border-white/10"
            />
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8 text-slate-300">
            <NavLink 
              to="/" 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={({ isActive }) => 
                `font-semibold text-[13px] tracking-wider transition-colors hover:text-white relative py-1 uppercase ${
                  isActive ? 'text-white after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-secondary after:shadow-[0_0_8px_#D32F2F]' : ''
                }`
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/about-us" 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={({ isActive }) => 
                `font-semibold text-[13px] tracking-wider transition-colors hover:text-white relative py-1 uppercase ${
                  isActive ? 'text-white after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-secondary after:shadow-[0_0_8px_#D32F2F]' : ''
                }`
              }
            >
              About
            </NavLink>

            {/* Products Dropdown */}
            <div 
              className="relative group py-1"
              onMouseEnter={() => setActiveDropdown('products')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="flex items-center gap-1 font-semibold text-[13px] tracking-wider transition-colors hover:text-white uppercase"
              >
                Products <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
              </button>
              
              {/* Mega Menu Panel */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[600px] transition-all duration-300 pointer-events-none group-hover:pointer-events-auto opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
                <div className="bg-[#0D1324]/95 text-slate-300 p-6 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/5 backdrop-blur-xl grid grid-cols-2 gap-4">
                  <div className="absolute top-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#0D1324] border-t border-l border-white/5" />
                  
                  <div className="col-span-2 text-xs font-bold text-primary tracking-widest uppercase border-b border-white/5 pb-2">
                    Storage & Container Systems
                  </div>

                  <Link to="/products/frp-tanks" className="p-3 rounded-xl hover:bg-white/5 transition-all group/item">
                    <div className="font-bold text-white text-sm flex items-center gap-1.5 group-hover/item:text-primary transition-colors"><Droplet size={14} className="text-primary" /> FRP Tanks</div>
                    <div className="text-xs text-slate-400 mt-1">High durability custom-molded composites.</div>
                  </Link>

                  <Link to="/products/zincalume-corrugated-storage-tanks" className="p-3 rounded-xl hover:bg-white/5 transition-all group/item">
                    <div className="font-bold text-white text-sm flex items-center gap-1.5 group-hover/item:text-primary transition-colors"><Droplet size={14} className="text-primary" /> Zincalume Tanks</div>
                    <div className="text-xs text-slate-400 mt-1">Al-Zn alloy bolted panel structures.</div>
                  </Link>

                  <Link to="/products/glass-fused-steel-tanks" className="p-3 rounded-xl hover:bg-white/5 transition-all group/item">
                    <div className="font-bold text-white text-sm flex items-center gap-1.5 group-hover/item:text-primary transition-colors"><Award size={14} className="text-primary" /> Glass Fused Steel (GFS)</div>
                    <div className="text-xs text-slate-400 mt-1">Enamel coated bolted steel tanks.</div>
                  </Link>

                  <Link to="/products/fusion-bonded-epoxy-tanks" className="p-3 rounded-xl hover:bg-white/5 transition-all group/item">
                    <div className="font-bold text-white text-sm flex items-center gap-1.5 group-hover/item:text-primary transition-colors"><Award size={14} className="text-primary" /> Fusion Bond Epoxy</div>
                    <div className="text-xs text-slate-400 mt-1">Powder-coated chemical barriers.</div>
                  </Link>

                  <Link to="/products/grain-storage-tanks" className="p-3 rounded-xl hover:bg-white/5 transition-all group/item col-span-2">
                    <div className="font-bold text-white text-sm flex items-center gap-1.5 group-hover/item:text-primary transition-colors"><Award size={14} className="text-primary" /> Grain Silos & Storage</div>
                    <div className="text-xs text-slate-400 mt-1">Industrial agriculture grain drying and modular bulk storage systems.</div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Industries Dropdown */}
            <div 
              className="relative group py-1"
              onMouseEnter={() => setActiveDropdown('industries')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="flex items-center gap-1 font-semibold text-[13px] tracking-wider transition-colors hover:text-white uppercase"
              >
                Industries <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
              </button>
              
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[250px] transition-all duration-300 pointer-events-none group-hover:pointer-events-auto opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
                <div className="bg-[#0D1324]/95 text-slate-300 p-4 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/5 backdrop-blur-xl flex flex-col gap-2">
                  <div className="absolute top-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#0D1324] border-t border-l border-white/5" />
                  
                  <Link to="/industries" className="p-2.5 rounded-lg hover:bg-white/5 transition-colors font-bold text-white text-sm hover:text-primary">
                    ETP & STP Wastewater
                  </Link>
                  <Link to="/industries" className="p-2.5 rounded-lg hover:bg-white/5 transition-colors font-bold text-white text-sm hover:text-primary">
                    Fire Water Tanks
                  </Link>
                </div>
              </div>
            </div>

            <NavLink 
              to="/projects" 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={({ isActive }) => 
                `font-semibold text-[13px] tracking-wider transition-colors hover:text-white relative py-1 uppercase ${
                  isActive ? 'text-white after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-secondary after:shadow-[0_0_8px_#D32F2F]' : ''
                }`
              }
            >
              Projects
            </NavLink>
            <NavLink 
              to="/resources" 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={({ isActive }) => 
                `font-semibold text-[13px] tracking-wider transition-colors hover:text-white relative py-1 uppercase ${
                  isActive ? 'text-white after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-secondary after:shadow-[0_0_8px_#D32F2F]' : ''
                }`
              }
            >
              Downloads
            </NavLink>
            <NavLink 
              to="/blogs" 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={({ isActive }) => 
                `font-semibold text-[13px] tracking-wider transition-colors hover:text-white relative py-1 uppercase ${
                  isActive ? 'text-white after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-secondary after:shadow-[0_0_8px_#D32F2F]' : ''
                }`
              }
            >
              Insights
            </NavLink>
            <NavLink 
              to="/contact-us" 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={({ isActive }) => 
                `font-semibold text-[13px] tracking-wider transition-colors hover:text-white relative py-1 uppercase ${
                  isActive ? 'text-white after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-secondary after:shadow-[0_0_8px_#D32F2F]' : ''
                }`
              }
            >
              Contact
            </NavLink>

            <ThemeToggle />
            <Link 
              to="/contact-us" 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="btn-hover-effect bg-primary hover:bg-primary-light text-white font-bold text-xs tracking-widest px-5 py-2.5 rounded-xl uppercase shadow-[0_8px_20px_rgba(21,101,192,0.3)] transition-colors"
            >
              Get Quote
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-white hover:text-primary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed top-24 left-0 w-full z-30 px-4"
          >
            <div className="bg-[#0D1324]/95 border border-white/5 rounded-2xl p-6 shadow-2xl backdrop-blur-xl text-slate-300 max-h-[80vh] overflow-y-auto">
              <div className="flex flex-col gap-4 font-semibold">
                <Link to="/" className="py-2 border-b border-white/5 hover:text-white transition-colors">Home</Link>
                <Link to="/about-us" className="py-2 border-b border-white/5 hover:text-white transition-colors">About</Link>
                
                {/* Mobile Products */}
                <div>
                  <button 
                    onClick={() => toggleDropdown('products')}
                    className="w-full flex justify-between items-center py-2 border-b border-white/5 hover:text-white transition-colors"
                  >
                    <span>Products</span>
                    <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'products' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === 'products' && (
                    <div className="pl-4 mt-2 flex flex-col gap-2.5 text-slate-400 font-medium text-sm">
                      <Link to="/products/frp-tanks" className="hover:text-white">FRP Tanks</Link>
                      <Link to="/products/zincalume-corrugated-storage-tanks" className="hover:text-white">Zincalume Tanks</Link>
                      <Link to="/products/glass-fused-steel-tanks" className="hover:text-white">Glass Fused Steel (GFS)</Link>
                      <Link to="/products/fusion-bonded-epoxy-tanks" className="hover:text-white">Fusion Bond Epoxy</Link>
                      <Link to="/products/grain-storage-tanks" className="hover:text-white">Grain Silos</Link>
                    </div>
                  )}
                </div>

                {/* Mobile Industries */}
                <div>
                  <button 
                    onClick={() => toggleDropdown('industries')}
                    className="w-full flex justify-between items-center py-2 border-b border-white/5 hover:text-white transition-colors"
                  >
                    <span>Industries</span>
                    <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'industries' ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === 'industries' && (
                    <div className="pl-4 mt-2 flex flex-col gap-2.5 text-slate-400 font-medium text-sm">
                      <Link to="/industries" className="hover:text-white">ETP & STP Wastewater</Link>
                      <Link to="/industries" className="hover:text-white">Fire Water Tanks</Link>
                    </div>
                  )}
                </div>

                <Link to="/projects" className="py-2 border-b border-white/5 hover:text-white transition-colors">Projects</Link>
                <Link to="/resources" className="py-2 border-b border-white/5 hover:text-white transition-colors">Downloads</Link>
                <Link to="/blogs" className="py-2 border-b border-white/5 hover:text-white transition-colors">Insights</Link>
                <Link to="/contact-us" className="py-2 hover:text-white transition-colors">Contact</Link>

                <div className="flex justify-between items-center py-2.5 border-t border-white/5 mt-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-slate-400">Select Theme</span>
                  <ThemeToggle />
                </div>

                <Link 
                  to="/contact-us" 
                  className="bg-primary hover:bg-primary-light text-white text-center py-3 rounded-xl mt-4 font-bold text-xs uppercase tracking-wider shadow-lg"
                >
                  Get Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
