import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Droplet, FileText, ChevronRight, Search, Eye, Scale, X } from 'lucide-react'
import gsap from 'gsap'
import { GradientTextureLayer } from '../components/BrandedBackground'

interface ProductsProps {
  openBrochureModal: (brochure: string, product: string) => void;
}

interface Product {
  id: string;
  title: string;
  tag: string;
  desc: string;
  brochure: string;
  lifespan: string;
  ph_range: string;
  compliance: string;
  cost_index: string;
  color?: string;
  images?: string[];
}

// 3D Tilt Product Card with Cursor Spotlight Tracking
function ProductCard({ 
  prod, 
  openBrochureModal, 
  setQuickViewProduct 
}: { 
  prod: Product; 
  openBrochureModal: (brochure: string, product: string) => void; 
  setQuickViewProduct: (prod: Product) => void; 
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const spotlight = spotlightRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -(y - centerY) / 12; // tilt X
    const rotateY = (x - centerX) / 12; // tilt Y

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power2.out'
    });

    if (spotlight) {
      gsap.to(spotlight, {
        background: `radial-gradient(circle at ${x}px ${y}px, rgba(21, 101, 192, 0.15) 0%, transparent 65%)`,
        duration: 0.15
      });
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const spotlight = spotlightRef.current;
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'elastic.out(1.1, 0.4)'
    });

    if (spotlight) {
      gsap.to(spotlight, {
        background: 'radial-gradient(circle at center, transparent 0%, transparent 100%)',
        duration: 0.35
      });
    }
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="bg-themeCard rounded-[20px] overflow-hidden shadow-premium border border-themeBorder flex flex-col group transition-all duration-300 h-full justify-between preserve-3d transform-gpu relative text-white"
    >
      {/* Spotlight dynamic background */}
      <div 
        ref={spotlightRef}
        className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-300"
      />

      {/* Image container header (top 45% visual weight) */}
      <div className="h-[210px] w-full relative flex flex-col items-center justify-center text-white overflow-hidden bg-slate-950 z-10">
        {prod.images && prod.images.length > 0 ? (
          <>
            <img 
              src={prod.images[0]} 
              alt={prod.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1324] via-slate-950/20 to-transparent" />
          </>
        ) : (
          <>
            <div className={`absolute inset-0 bg-gradient-to-br ${prod.color}`} />
            <div className="absolute inset-0 bg-slate-950/20 mix-blend-multiply" />
          </>
        )}
        
        {/* Tag Overlay Badge */}
        <div className="absolute top-4 left-4 bg-primary text-white text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded shadow-md z-10">
          {prod.tag}
        </div>

        {/* Quick Specs View Button */}
        <button 
          onClick={() => setQuickViewProduct(prod)}
          className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 border border-themeBorder p-2 rounded-full text-white transition-all opacity-0 group-hover:opacity-100 z-20"
          title="Quick Specs Preview"
        >
          <Eye size={15} />
        </button>
      </div>

      {/* Card Body details */}
      <div className="p-6 flex-grow flex flex-col justify-between relative z-10 bg-themeCard">
        <div>
          <h4 className="text-xl font-bold font-display text-themeText mb-2.5 group-hover:text-primary transition-colors">
            {prod.title}
          </h4>
          <p className="text-xs md:text-sm text-themeTextMuted mb-6 leading-relaxed line-clamp-3">
            {prod.desc}
          </p>
        </div>
        
        <div className="flex items-center justify-between border-t border-themeBorder pt-4 mt-auto">
          <Link to={`/products/${prod.id}`} className="text-[11px] font-bold text-primary hover:text-white flex items-center gap-1 uppercase tracking-wider transition-colors">
            Technical Specs <ChevronRight size={14} />
          </Link>
          <button 
            onClick={() => openBrochureModal(prod.brochure, prod.title)}
            className="border border-themeBorder hover:border-primary/50 text-[11px] font-bold text-themeText hover:text-white px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <FileText size={12} /> Download Brochure
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Products({ openBrochureModal }: ProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchProds = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (res.ok && data.success) {
          const styled = data.products.map((p: any) => {
            const styles: Record<string, string> = {
              'frp-tanks': 'from-blue-600/80 to-[#1565C0]',
              'galvanized-steel-tanks': 'from-[#1565C0] to-[#0F3D75]',
              'glass-fused-steel-tanks': 'from-[#0F3D75] to-secondary',
              'fusion-bonded-epoxy-tanks': 'from-slate-800/90 to-slate-900/95',
              'grain-storage-tanks': 'from-blue-700/80 to-blue-950/90',
              'custom-industrial-tanks': 'from-slate-700/90 to-[#1565C0]/90'
            };
            return {
              ...p,
              color: styles[p.id] || 'from-primary to-accent'
            };
          });
          setProducts(styled);
        }
      } catch (err) {
        console.error('Error fetching products listing:', err);
      }
    };
    fetchProds();
  }, []);

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-24 bg-themeBg min-h-screen text-white">
      
      {/* Banner */}
      <section className="relative overflow-hidden py-20 text-center border-b border-themeBorder">
        <GradientTextureLayer />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold font-display mb-3">Our Liquid Storage Systems</h1>
          <p className="text-xs md:text-sm text-themeTextMuted max-w-xl mx-auto uppercase tracking-widest font-bold">
            High performance industrial modular bolted steel configurations.
          </p>
        </div>
      </section>

      {/* Toolbar Search Section */}
      <section className="py-8 bg-themeBgAlt border-b border-themeBorder sticky top-16 z-30 shadow-md backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <input 
              type="text" 
              placeholder="Search storage systems (e.g. Zincalume, GFS, FRP)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0D1324]/50 border border-themeBorder rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary shadow-inner"
            />
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          </div>

          <div className="text-xs font-bold text-themeTextMuted uppercase tracking-wider">
            Showing <strong className="text-primary">{filteredProducts.length}</strong> of {products.length} Products
          </div>

        </div>
      </section>

      {/* Products grid list */}
      <section className="py-16 bg-[#05070C]">
        <div className="max-w-7xl mx-auto px-4">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-themeCard border border-themeBorder rounded-2xl p-8">
              <Droplet size={48} className="text-slate-600 mx-auto mb-4 animate-bounce" />
              <h4 className="font-bold text-lg text-white">No Products Match Search</h4>
              <p className="text-xs text-slate-500 mt-1">Try searching for other parameters or clear filters.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-4 border border-themeBorder hover:bg-themeBgAlt text-xs font-bold px-4 py-2 rounded-xl"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(prod => (
                <ProductCard 
                  key={prod.id} 
                  prod={prod} 
                  openBrochureModal={openBrochureModal} 
                  setQuickViewProduct={setQuickViewProduct} 
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Product Comparison matrix table */}
      <section className="py-24 bg-themeBgAlt border-t border-b border-themeBorder relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(21,101,192,0.02)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-20">
            <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-2"><Scale size={14} className="inline mr-1" /> Matrix</span>
            <h2 className="text-3xl font-extrabold font-display text-themeText">
              Modular Storage System Comparison
            </h2>
            <p className="text-xs text-themeTextMuted mt-2">Compare lifespans, pH tolerances, compliances and indexes side by side.</p>
          </div>

          <div className="overflow-hidden border border-themeBorder bg-themeCard rounded-2xl shadow-premium backdrop-blur-md">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left text-xs md:text-sm border-collapse">
                <thead>
                  <tr className="bg-[#0F3D75]/80 text-themeText border-b border-themeBorder">
                    <th className="p-4 font-semibold">Storage Technology</th>
                    <th className="p-4 font-semibold">Service Lifespan</th>
                    <th className="p-4 font-semibold">pH Tolerance Range</th>
                    <th className="p-4 font-semibold">Compliance Standards</th>
                    <th className="p-4 font-semibold">Cost Index</th>
                    <th className="p-4 font-semibold text-center">Technical Specs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-themeText">
                  {products.map((prod, idx) => (
                    <tr key={prod.id} className={idx % 2 === 0 ? 'bg-themeBgAlt' : 'bg-transparent'}>
                      <td className="p-4 font-bold text-white">{prod.title}</td>
                      <td className="p-4 text-themeTextMuted">{prod.lifespan}</td>
                      <td className="p-4 text-themeTextMuted font-mono">{prod.ph_range}</td>
                      <td className="p-4 text-themeTextMuted">{prod.compliance}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          prod.cost_index === 'Low' ? 'bg-green-500/10 text-green-400' :
                          prod.cost_index === 'Medium' ? 'bg-blue-500/10 text-blue-400' :
                          'bg-amber-500/10 text-amber-400'
                        }`}>
                          {prod.cost_index}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center items-center gap-2">
                          <Link to={`/products/${prod.id}`} className="text-primary hover:text-themeText font-bold text-[11px] flex items-center gap-0.5 uppercase tracking-wide transition-colors">
                            Specs
                          </Link>
                          <span className="text-white/10">|</span>
                          <button 
                            onClick={() => openBrochureModal(prod.brochure, prod.title)}
                            className="text-primary hover:text-themeText font-bold text-[11px] flex items-center gap-0.5 uppercase tracking-wide transition-colors"
                          >
                            Brochure
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal Popup details */}
      {quickViewProduct && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0D1324] w-full max-w-md rounded-2xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.7)] border border-themeBorder relative animate-fade-in-up">
            <button 
              onClick={() => setQuickViewProduct(null)}
              className="absolute right-4 top-4 text-themeTextMuted hover:text-white transition-colors z-10 bg-themeBgAlt p-1.5 rounded-full"
              aria-label="Close"
            >
              <X size={16} />
            </button>
            <div className={`p-6 text-white bg-gradient-to-br ${quickViewProduct.color} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-slate-950/20 mix-blend-multiply pointer-events-none" />
              <span className="text-[10px] uppercase font-bold tracking-widest bg-white/15 px-2.5 py-0.5 rounded relative z-10">{quickViewProduct.tag}</span>
              <h4 className="text-xl font-bold font-display mt-2 relative z-10">{quickViewProduct.title}</h4>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-xs md:text-sm text-themeTextMuted leading-relaxed">{quickViewProduct.desc}</p>
              
              <div className="grid grid-cols-2 gap-4 border-t border-themeBorder pt-4 text-xs text-themeTextMuted">
                <div>
                  <span className="font-bold text-white block text-[10px] uppercase">Service Lifespan</span>
                  <span>{quickViewProduct.lifespan}</span>
                </div>
                <div>
                  <span className="font-bold text-white block text-[10px] uppercase">pH Tolerance</span>
                  <span className="font-mono">{quickViewProduct.ph_range}</span>
                </div>
                <div>
                  <span className="font-bold text-white block text-[10px] uppercase">Compliances</span>
                  <span>{quickViewProduct.compliance}</span>
                </div>
                <div>
                  <span className="font-bold text-white block text-[10px] uppercase">Cost Index</span>
                  <span>{quickViewProduct.cost_index}</span>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Link 
                  to={`/products/${quickViewProduct.id}`} 
                  onClick={() => setQuickViewProduct(null)}
                  className="flex-1 bg-themeBgAlt hover:bg-white/10 text-center font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl border border-themeBorder transition-colors text-white"
                >
                  Full Specs
                </Link>
                <button 
                  onClick={() => {
                    setQuickViewProduct(null);
                    openBrochureModal(quickViewProduct.brochure, quickViewProduct.title);
                  }}
                  className="flex-1 bg-primary hover:bg-primary-light text-themeText font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl shadow-md transition-colors"
                >
                  Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
