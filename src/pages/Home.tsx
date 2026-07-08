import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Droplet, Award, ShieldAlert, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger);

interface HomeProps {
  openBrochureModal: (brochure: string, product: string) => void;
}

const DEFAULT_PRODUCTS = [
  {
    id: 'frp-tanks',
    title: 'FRP Storage Tanks',
    tag: 'Composite Polymers',
    desc: 'Molded custom composite tanks resistant to atmospheric chemicals and pressure loads.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-blue-600/80 to-[#1565C0]'
  },
  {
    id: 'zincalume-corrugated-storage-tanks',
    title: 'Zincalume Corrugated Tanks',
    tag: 'ZnAl Alloy Bolted',
    desc: '55% Al-Zn alloy coated steel bolted panels for dual sacrificial + barrier protection.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-[#1565C0] to-secondary',
    images: ['/images/products/authentic-galvanized-1.png']
  },
  {
    id: 'glass-fused-steel-tanks',
    title: 'Glass Fused Steel (GFS)',
    tag: 'Enamel Fused 850°C',
    desc: 'Silica glass chemically fused to structural steel panels. AWWA and FM Global approved.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-secondary to-accent'
  },
  {
    id: 'fusion-bonded-epoxy-tanks',
    title: 'Fusion Bonded Epoxy (FBE)',
    tag: 'Thermoset Powder',
    desc: 'Electrostatically applied epoxy coating providing extreme wear and impact resistance.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-slate-800/90 to-slate-900/95'
  },
  {
    id: 'grain-storage-tanks',
    title: 'Grain Silos & Systems',
    tag: 'Agro Industrial',
    desc: 'High-tensile steel bolted storage structures complete with aeration and sweep augers.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-blue-700/80 to-blue-950/90',
    images: ["/images/grain-silo-farm.png"]
  },
  {
    id: 'custom-solutions',
    title: 'Underground & Custom Tanks',
    tag: 'Engineered Systems',
    desc: 'Specialized double-wall underground fuel and water tanks built to specifications.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-slate-700/90 to-[#1565C0]/90'
  }
];

const HERO_SLIDES = [
  {
    url: '/images/hero_frp_tank.jpg',
    title: 'GFS & FRP Water Tanks',
    caption: 'Premium glass-fused-to-steel and FRP modular liquid storage systems.'
  },
  {
    url: '/images/products/authentic-galvanized-1.png',
    title: 'Zincalume Corrugated Tanks',
    caption: 'Heavy-duty Zn-Al alloy coated bolted steel containment reservoirs.'
  },
  {
    url: '/images/grain-silo-farm.png',
    title: 'Agricultural Silos & Systems',
    caption: 'Galvanized steel bulk grain storage structures and aeration equipment.'
  },
  {
    url: '/images/products/grain-silo.webp',
    title: 'Large Project Installations',
    caption: 'Multi-silo bulk containers designed for national logistics terminals.'
  }
];

// Interactive 3D particle sphere representing the water storage network
function ParticleSphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = 400;
    let height = canvas.height = 400;

    const resize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = canvas.width = rect.width * (window.devicePixelRatio || 1);
      height = canvas.height = rect.height * (window.devicePixelRatio || 1);
    };
    resize();
    window.addEventListener('resize', resize);

    const points: { x: number; y: number; z: number; ox: number; oy: number; oz: number }[] = [];
    const count = 280;
    const radius = 130;

    for (let i = 0; i < count; i++) {
      const theta = Math.acos(Math.random() * 2 - 1);
      const phi = Math.random() * Math.PI * 2;
      const x = radius * Math.sin(theta) * Math.cos(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(theta);
      points.push({ x, y, z, ox: x, oy: y, oz: z });
    }

    let rx = 0;
    let ry = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMouseMove);

    const fov = 350;
    const distance = 350;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      rx += (mouseY * 0.4 - rx) * 0.05;
      ry += (mouseX * 0.4 - ry) * 0.05;

      const cosX = Math.cos(rx * 0.1);
      const sinX = Math.sin(rx * 0.1);
      const cosY = Math.cos(ry * 0.1);
      const sinY = Math.sin(ry * 0.1);

      const projected = points.map(p => {
        let x1 = p.ox * cosY - p.oz * sinY;
        let z1 = p.ox * sinY + p.oz * cosY;
        let y2 = p.oy * cosX - z1 * sinX;
        let z2 = p.oy * sinX + z1 * cosX;

        const scale = fov / (distance + z2);
        const x2 = x1 * scale + width / 2;
        const y3 = y2 * scale + height / 2;

        return { x: x2, y: y3, z: z2, scale };
      }).sort((a, b) => b.z - a.z);

      projected.forEach((p, idx) => {
        const alpha = Math.max(0.1, Math.min(0.8, (distance - p.z) / (distance * 2)));
        ctx.fillStyle = idx % 8 === 0 
          ? `rgba(211, 47, 47, ${alpha * 0.9})` 
          : `rgba(21, 101, 192, ${alpha * 0.75})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, p.scale * 1.5), 0, Math.PI * 2);
        ctx.fill();

        for (let j = idx + 1; j < projected.length; j++) {
          const next = projected[j];
          const distSq = Math.pow(p.x - next.x, 2) + Math.pow(p.y - next.y, 2);
          if (distSq < 1200) {
            ctx.strokeStyle = `rgba(21, 101, 192, ${alpha * 0.06})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(next.x, next.y);
            ctx.stroke();
          }
        }
      });

      ctx.strokeStyle = 'rgba(211, 47, 47, 0.04)';
      ctx.beginPath();
      ctx.ellipse(width / 2, height / 2, radius * 1.4, radius * 0.35, Math.PI / 6, 0, Math.PI * 2);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full aspect-square max-w-[320px] lg:max-w-[400px] mx-auto block pointer-events-none filter drop-shadow-[0_0_30px_rgba(21,101,192,0.2)]"
    />
  );
}

export default function Home({ openBrochureModal }: HomeProps) {
  const statsRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance background slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  // Fetch dynamic product mappings
  useEffect(() => {
    const fetchProds = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (res.ok && data.success) {
          const mapped = data.products.map((p: any) => {
            const styles: Record<string, string> = {
              'frp-tanks': 'from-blue-600/80 to-[#1565C0]',
              'zincalume-corrugated-storage-tanks': 'from-[#1565C0] to-secondary',
              'glass-fused-steel-tanks': 'from-secondary to-accent',
              'fusion-bonded-epoxy-tanks': 'from-slate-800/90 to-slate-900/95',
              'grain-storage-tanks': 'from-blue-700/80 to-blue-950/90',
              'custom-solutions': 'from-slate-700/90 to-[#1565C0]/90'
            };
            return {
              ...p,
              color: styles[p.id] || 'from-primary to-accent'
            };
          });
          setProducts(mapped);
        }
      } catch (err) {
        console.error('Failed to load products settings:', err);
      }
    };
    fetchProds();
  }, []);

  // GSAP animations on scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Statistics incremental count
      const stats = document.querySelectorAll('.counter-number');
      stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target') || '0');
        gsap.fromTo(stat, 
          { textContent: '0' },
          { 
            textContent: target,
            duration: 2.5,
            ease: 'power3.out',
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: stat,
              start: 'top 85%',
              toggleActions: 'play none none none'
            },
            onUpdate: function() {
              if (target >= 10000) {
                stat.innerHTML = Math.floor(parseFloat(stat.textContent || '0')).toLocaleString() + '+';
              } else {
                stat.innerHTML = stat.textContent + '+';
              }
            }
          }
        );
      });

      // Stagger fade-in for product Bento cards
      gsap.from('.reveal-card', {
        opacity: 0,
        y: 40,
        stagger: 0.12,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reveal-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });

      // Why choose list triggers
      gsap.from('.choose-item', {
        opacity: 0,
        x: -25,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.choose-items-grid',
          start: 'top 85%'
        }
      });
    }, statsRef);

    return () => ctx.revert();
  }, [products]);

  // Magnetic button hover scripts
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(target, {
      x: x * 0.35,
      y: y * 0.35,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1.1, 0.4)'
    });
  };

  const displayProducts = products.length > 0 ? products : DEFAULT_PRODUCTS;

  return (
    <div className="relative overflow-x-hidden bg-background">
      
      {/* Redesigned Dark Luxury Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-slate-950">
        
        {/* Fullscreen Slider Background with GPU accelerated transitions */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full will-change-transform"
            >
              <img 
                src={HERO_SLIDES[currentSlide].url} 
                alt={HERO_SLIDES[currentSlide].caption} 
                className="w-full h-full object-cover object-center scale-105"
                loading="eager"
              />
            </motion.div>
          </AnimatePresence>
          
          {/* Dark Gradient Overlay for optimal readability */}
          <div 
            className="absolute inset-0 z-10 pointer-events-none" 
            style={{
              background: "linear-gradient(90deg, #05070C 0%, rgba(5, 7, 12, 0.75) 45%, rgba(5, 7, 12, 0.15) 100%)"
            }}
          />
        </div>

        {/* Hero Content Container */}
        <div className="max-w-7xl mx-auto px-4 w-full relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full pt-16">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-white flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-[#D32F2F] uppercase tracking-widest text-xs font-bold block mb-4 flex items-center gap-2">
                <Droplet size={14} className="animate-pulse text-[#D32F2F]" /> Water Infrastructure & Engineering
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold font-display leading-[1.05] text-white">
                Engineering the Future of Water Storage
              </h1>
              
              <div className="w-24 h-1.5 bg-[#D32F2F] mt-6 mb-8 rounded-full shadow-[0_0_10px_#D32F2F]" />
              
              <p className="text-sm md:text-base text-slate-300 font-medium leading-relaxed mb-8 max-w-lg">
                Delivering innovative FRP tanks, water storage systems, industrial solutions, and infrastructure projects with unmatched quality and engineering excellence.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/contact-us" 
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  className="btn-hover-effect bg-primary hover:bg-primary-light text-white font-bold px-7 py-3.5 rounded-xl uppercase tracking-wider text-xs shadow-[0_8px_20px_rgba(21,101,192,0.35)] transition-colors"
                >
                  Request Quote
                </Link>
                <button 
                  onClick={() => openBrochureModal('royal-water-project-brochure.pdf', HERO_SLIDES[currentSlide].title)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  className="btn-hover-effect border border-white/10 text-slate-200 hover:text-white hover:bg-white/10 bg-white/5 font-bold px-7 py-3.5 rounded-xl uppercase tracking-wider text-xs transition-all backdrop-blur-md"
                >
                  Download Brochure
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right 3D Particle Sphere Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, delay: 0.5 }}
              className="w-full flex items-center justify-center"
            >
              <ParticleSphereCanvas />
            </motion.div>
            
            {/* Slide Navigation Overlay Panel */}
            <div className="absolute bottom-[-100px] lg:bottom-[-60px] right-0 bg-[#0D1324]/80 backdrop-blur-md border border-white/5 p-4 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.5)] max-w-xs w-full text-white flex flex-col gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#D32F2F] tracking-widest block mb-1">
                  {HERO_SLIDES[currentSlide].title}
                </span>
                <p className="text-[11px] text-slate-300 font-semibold leading-normal">
                  {HERO_SLIDES[currentSlide].caption}
                </p>
              </div>
              
              <div className="flex items-center justify-between border-t border-white/5 pt-2.5">
                <div className="flex gap-1.5">
                  {HERO_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === currentSlide ? 'bg-[#1565C0] w-4' : 'bg-white/20 hover:bg-white/40 w-1.5'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex gap-1.5">
                  <button 
                    onClick={handlePrev}
                    className="w-7 h-7 rounded-full border border-white/5 bg-white/5 hover:bg-white hover:text-slate-950 flex items-center justify-center transition-all"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button 
                    onClick={handleNext}
                    className="w-7 h-7 rounded-full border border-white/5 bg-white/5 hover:bg-white hover:text-slate-950 flex items-center justify-center transition-all"
                    aria-label="Next slide"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Stats Divider Row */}
      <section ref={statsRef} className="bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-white py-14 border-y border-white/5 shadow-2xl relative z-20 mt-16 lg:mt-0">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="counter-number text-4xl md:text-5xl font-black font-display tracking-tight text-white mb-1" data-target="15">0+</div>
            <div className="text-[10px] uppercase tracking-widest text-white/75 font-bold">Years of Experience</div>
          </div>
          <div className="text-center">
            <div className="counter-number text-4xl md:text-5xl font-black font-display tracking-tight text-white mb-1" data-target="180">0+</div>
            <div className="text-[10px] uppercase tracking-widest text-white/75 font-bold">Completed Projects</div>
          </div>
          <div className="text-center">
            <div className="counter-number text-4xl md:text-5xl font-black font-display tracking-tight text-white mb-1" data-target="220">0+</div>
            <div className="text-[10px] uppercase tracking-widest text-white/75 font-bold">Industrial Clients</div>
          </div>
          <div className="text-center">
            <div className="counter-number text-4xl md:text-5xl font-black font-display tracking-tight text-white mb-1" data-target="15000">0+</div>
            <div className="text-[10px] uppercase tracking-widest text-white/75 font-bold">Million KL Sized</div>
          </div>
        </div>
      </section>

      {/* Bento Grid Products Section (Redesigned: Clean, Bright, Industrial) */}
      <section className="py-32 md:py-40 bg-gradient-to-b from-themeBg to-themeBgAlt border-b border-themeBorder relative overflow-hidden">
        {/* Subtle technical blueprint/grid overlay */}
        <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-20 reveal-title">
            <span className="text-primary font-extrabold text-xs uppercase tracking-widest block mb-2.5">Our Systems</span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-themeText leading-tight">
              Premium Product Portfolio
            </h2>
            <div className="h-1 w-12 bg-secondary mx-auto mt-4 rounded-full shadow-[0_2px_5px_rgba(211,47,47,0.3)]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 reveal-grid">
            {displayProducts.slice(0, 6).map(prod => (
              <div 
                key={prod.id} 
                className="bg-themeCard rounded-2xl overflow-hidden shadow-[0_4px_25px_rgba(224,231,255,0.05)] border border-themeBorder hover:border-primary/30 hover:shadow-[0_12px_35px_rgba(21,101,192,0.12)] transition-all duration-300 transform hover:-translate-y-2 flex flex-col group reveal-card"
              >
                {/* Card Header image wrapper */}
                <div className="h-56 relative overflow-hidden bg-slate-100 border-b border-slate-100">
                  {prod.images && prod.images.length > 0 ? (
                    <>
                      <img 
                        src={prod.images[0]} 
                        alt={prod.title} 
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" 
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-all duration-300" />
                    </>
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${prod.color || 'from-primary to-accent'} flex items-center justify-center`}>
                      <Droplet size={48} className="text-white/60 animate-pulse" />
                    </div>
                  )}
                </div>

                {/* Card Info Content */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-primary font-extrabold uppercase tracking-wider text-[10px] block mb-1.5">{prod.tag}</span>
                    <h4 className="text-lg font-bold font-display text-themeText group-hover:text-primary transition-colors leading-tight mb-3">{prod.title}</h4>
                    <p className="text-xs md:text-sm text-themeTextMuted font-medium leading-relaxed mb-6">
                      {prod.desc}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-themeBorder pt-4 mt-auto">
                    <Link to={`/products/${prod.id}`} className="text-[11px] font-extrabold text-primary hover:text-secondary flex items-center gap-1 uppercase tracking-wider transition-colors">
                      Technical Specs <ChevronRight size={14} />
                    </Link>
                    <button 
                      onClick={() => openBrochureModal(prod.brochure, prod.title)}
                      className="border border-themeBorder hover:border-primary/40 hover:bg-primary/5 text-[11px] font-extrabold text-themeTextMuted hover:text-primary px-3.5 py-1.5 rounded-lg flex items-center gap-1 transition-all duration-200"
                    >
                      Download Brochure
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section (Dark Luxury style) */}
      <section className="py-28 bg-[#05070C] text-slate-300 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#1565C0_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <span className="text-[#D32F2F] font-bold text-xs uppercase tracking-widest block mb-2">Corporate Standards</span>
            <h2 className="text-4xl md:text-5xl font-extrabold font-display leading-[1.1] text-white mb-6">
              Engineering Excellence in Water Treatment
            </h2>
            <p className="text-sm md:text-base text-slate-400 mb-8 leading-relaxed">
              We deliver durable, low-maintenance storage reservoirs and treatment units that help commercial developments, municipal zones, and agricultural farms secure clean, reliable liquid containment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 choose-items-grid">
              <div className="flex gap-2.5 choose-item">
                <CheckCircle2 size={18} className="text-[#D32F2F] flex-shrink-0 mt-1" />
                <span className="text-sm font-semibold text-white">ISO 9001:2015 Manufacturing</span>
              </div>
              <div className="flex gap-2.5 choose-item">
                <CheckCircle2 size={18} className="text-[#D32F2F] flex-shrink-0 mt-1" />
                <span className="text-sm font-semibold text-white">FM Global Conformity Standards</span>
              </div>
              <div className="flex gap-2.5 choose-item">
                <CheckCircle2 size={18} className="text-[#D32F2F] flex-shrink-0 mt-1" />
                <span className="text-sm font-semibold text-white">NFPA-22 Safety Compliant</span>
              </div>
              <div className="flex gap-2.5 choose-item">
                <CheckCircle2 size={18} className="text-[#D32F2F] flex-shrink-0 mt-1" />
                <span className="text-sm font-semibold text-white">Custom P&ID Structural Checks</span>
              </div>
            </div>
          </div>

          {/* Grid of features */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#0D1324]/45 p-6 rounded-2xl border border-white/5 flex flex-col justify-between h-48 shadow-premium hover:bg-white/5 transition-all group duration-300">
              <Droplet size={32} className="text-[#D32F2F] group-hover:scale-110 transition-transform" />
              <div>
                <h5 className="font-bold text-sm tracking-wide mb-1 text-white">Advanced Lining</h5>
                <p className="text-xs text-slate-400 leading-normal">FDA certified food-grade liners safe for potable water.</p>
              </div>
            </div>
            <div className="bg-[#0D1324]/45 p-6 rounded-2xl border border-white/5 flex flex-col justify-between h-48 shadow-premium hover:bg-white/5 transition-all group duration-300">
              <Award size={32} className="text-[#D32F2F] group-hover:scale-110 transition-transform" />
              <div>
                <h5 className="font-bold text-sm tracking-wide mb-1 text-white">Long Life</h5>
                <p className="text-xs text-slate-400 leading-normal">Bolted configurations rated for 40+ years service life.</p>
              </div>
            </div>
            <div className="bg-[#0D1324]/45 p-6 rounded-2xl border border-white/5 flex flex-col justify-between h-48 shadow-premium hover:bg-white/5 transition-all group duration-300">
              <ShieldAlert size={32} className="text-[#D32F2F] group-hover:scale-110 transition-transform" />
              <div>
                <h5 className="font-bold text-sm tracking-wide mb-1 text-white">Seismic Proof</h5>
                <p className="text-xs text-slate-400 leading-normal">Seismically rated anchors and wind brace structures.</p>
              </div>
            </div>
            <div className="bg-[#0D1324]/45 p-6 rounded-2xl border border-white/5 flex flex-col justify-between h-48 shadow-premium hover:bg-white/5 transition-all group duration-300">
              <i className="fa-solid fa-truck-ramp-box text-3xl text-[#D32F2F] group-hover:scale-110 transition-transform block"></i>
              <div>
                <h5 className="font-bold text-sm tracking-wide mb-1 text-white">Factory Assembly</h5>
                <p className="text-xs text-slate-400 leading-normal">Modular panels compile on site in less than 15 days.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Marquee Divider */}
      <section className="py-10 bg-[#080B14] overflow-hidden border-b border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-4 mb-5 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Trusted by Industrial Infrastructure Operators
        </div>
        
        <div className="relative w-full overflow-hidden py-2">
          {/* Subtle fade gradients on the left and right edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#080B14] via-[#080B14]/80 to-transparent z-25 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#080B14] via-[#080B14]/80 to-transparent z-25 pointer-events-none" />
          
          <div className="marquee-track flex gap-24 items-center">
            {/* First Copy */}
            {[
              {
                name: 'Tata Steel',
                alt: 'Tata Steel Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="5" y="5" width="30" height="30" rx="6" fill="#1565C0" />
                    <path d="M12 25L20 12L28 25H12Z" fill="white" />
                    <text x="45" y="26" fill="white" fontSize="16" fontWeight="bold" fontFamily="sans-serif">TATA STEEL</text>
                  </svg>
                )
              },
              {
                name: 'Reliance Industries',
                alt: 'Reliance Industries Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="15" fill="#0C2340" />
                    <path d="M20 10C16 14 16 18 20 22C24 18 24 14 20 10Z" fill="#D32F2F" />
                    <text x="45" y="26" fill="white" fontSize="16" fontWeight="bold" fontFamily="sans-serif">Reliance</text>
                  </svg>
                )
              },
              {
                name: 'Cipla Pharma',
                alt: 'Cipla Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="15" cy="20" r="10" stroke="#005A9C" strokeWidth="3" />
                    <circle cx="28" cy="20" r="10" stroke="#005A9C" strokeWidth="3" />
                    <text x="48" y="26" fill="white" fontSize="17" fontWeight="extrabold" fontFamily="sans-serif">Cipla</text>
                  </svg>
                )
              },
              {
                name: 'Amazon Warehouses',
                alt: 'Amazon Warehouses Logo',
                svg: (
                  <svg className="h-7 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <text x="10" y="22" fill="white" fontSize="18" fontWeight="bold" fontFamily="sans-serif">amazon</text>
                    <path d="M15 28C28 34 50 34 68 28" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M68 28L63 24M68 28L60 31" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                )
              },
              {
                name: 'Delhi Jal Board',
                alt: 'Delhi Jal Board Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 8C14 16 10 20 10 24C10 30 14 34 20 34C26 34 30 30 30 24C30 20 26 16 20 8Z" fill="#1565C0" />
                    <path d="M16 24C16 26 18 28 20 28C22 28 24 26 24 24" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    <text x="42" y="26" fill="white" fontSize="16" fontWeight="bold" fontFamily="sans-serif">DELHI JB</text>
                  </svg>
                )
              },
              {
                name: 'Adani Port Logistix',
                alt: 'Adani Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="5" y="10" width="8" height="24" rx="2" fill="#E31B23" />
                    <rect x="16" y="5" width="8" height="29" rx="2" fill="#0A5C36" />
                    <rect x="27" y="15" width="8" height="19" rx="2" fill="#005A9C" />
                    <text x="44" y="26" fill="white" fontSize="17" fontWeight="bold" fontFamily="sans-serif">adani</text>
                  </svg>
                )
              },
              {
                name: 'Apollo Tyres',
                alt: 'Apollo Tyres Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="12" stroke="#5D2D91" strokeWidth="4" />
                    <circle cx="20" cy="20" r="4" fill="#5D2D91" />
                    <text x="44" y="26" fill="white" fontSize="17" fontWeight="extrabold" fontFamily="sans-serif">apollo</text>
                  </svg>
                )
              }
            ].map((client, idx) => (
              <div 
                key={`client-1-${idx}`}
                className="group relative flex items-center justify-center h-9 w-44 transition-all duration-300 filter grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:scale-[1.08] hover:-translate-y-1 cursor-pointer"
                title={client.name}
              >
                {client.svg}
              </div>
            ))}

            {/* Second Copy (Duplicated for seamless loop animation) */}
            {[
              {
                name: 'Tata Steel',
                alt: 'Tata Steel Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="5" y="5" width="30" height="30" rx="6" fill="#1565C0" />
                    <path d="M12 25L20 12L28 25H12Z" fill="white" />
                    <text x="45" y="26" fill="white" fontSize="16" fontWeight="bold" fontFamily="sans-serif">TATA STEEL</text>
                  </svg>
                )
              },
              {
                name: 'Reliance Industries',
                alt: 'Reliance Industries Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="15" fill="#0C2340" />
                    <path d="M20 10C16 14 16 18 20 22C24 18 24 14 20 10Z" fill="#D32F2F" />
                    <text x="45" y="26" fill="white" fontSize="16" fontWeight="bold" fontFamily="sans-serif">Reliance</text>
                  </svg>
                )
              },
              {
                name: 'Cipla Pharma',
                alt: 'Cipla Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="15" cy="20" r="10" stroke="#005A9C" strokeWidth="3" />
                    <circle cx="28" cy="20" r="10" stroke="#005A9C" strokeWidth="3" />
                    <text x="48" y="26" fill="white" fontSize="17" fontWeight="extrabold" fontFamily="sans-serif">Cipla</text>
                  </svg>
                )
              },
              {
                name: 'Amazon Warehouses',
                alt: 'Amazon Warehouses Logo',
                svg: (
                  <svg className="h-7 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <text x="10" y="22" fill="white" fontSize="18" fontWeight="bold" fontFamily="sans-serif">amazon</text>
                    <path d="M15 28C28 34 50 34 68 28" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M68 28L63 24M68 28L60 31" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                )
              },
              {
                name: 'Delhi Jal Board',
                alt: 'Delhi Jal Board Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 8C14 16 10 20 10 24C10 30 14 34 20 34C26 34 30 30 30 24C30 20 26 16 20 8Z" fill="#1565C0" />
                    <path d="M16 24C16 26 18 28 20 28C22 28 24 26 24 24" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    <text x="42" y="26" fill="white" fontSize="16" fontWeight="bold" fontFamily="sans-serif">DELHI JB</text>
                  </svg>
                )
              },
              {
                name: 'Adani Port Logistix',
                alt: 'Adani Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="5" y="10" width="8" height="24" rx="2" fill="#E31B23" />
                    <rect x="16" y="5" width="8" height="29" rx="2" fill="#0A5C36" />
                    <rect x="27" y="15" width="8" height="19" rx="2" fill="#005A9C" />
                    <text x="44" y="26" fill="white" fontSize="17" fontWeight="bold" fontFamily="sans-serif">adani</text>
                  </svg>
                )
              },
              {
                name: 'Apollo Tyres',
                alt: 'Apollo Tyres Logo',
                svg: (
                  <svg className="h-8 w-auto" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="12" stroke="#5D2D91" strokeWidth="4" />
                    <circle cx="20" cy="20" r="4" fill="#5D2D91" />
                    <text x="44" y="26" fill="white" fontSize="17" fontWeight="extrabold" fontFamily="sans-serif">apollo</text>
                  </svg>
                )
              }
            ].map((client, idx) => (
              <div 
                key={`client-2-${idx}`}
                className="group relative flex items-center justify-center h-9 w-44 transition-all duration-300 filter grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:scale-[1.08] hover:-translate-y-1 cursor-pointer"
                title={client.name}
              >
                {client.svg}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
