import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronRight, FileText, CheckCircle2, HelpCircle, ArrowLeft, Droplet } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { GradientTextureLayer } from '../components/BrandedBackground'

interface ProductDetailProps {
  openBrochureModal: (brochure: string, product: string) => void;
}

interface SpecItem {
  label: string;
  value: string;
}

interface FAQItem {
  q: string;
  a: string;
}

interface ProductProfile {
  title: string;
  tag: string;
  desc: string;
  longDesc: string;
  brochure: string;
  color: string;
  advantages: string[];
  specs: SpecItem[];
  faqs: FAQItem[];
  images?: string[];
}

const PRODUCT_PROFILES: Record<string, ProductProfile> = {
  'frp-tanks': {
    title: 'FRP Storage Tanks',
    tag: 'Composite Polymers',
    desc: 'Molded custom composite tanks resistant to atmospheric chemicals and pressure loads.',
    longDesc: 'Fiber Reinforced Plastic (FRP) tanks are fabricated through advanced filament winding technology, layering high-tensile glass fibers with premium corrosion-resistant resins. Highly ideal for water treatment plants, chemical storage, food processing, and aggressive underground liquids.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-blue-600 to-[#0B5FA5]',
    advantages: [
      'Extremely lightweight yet offers high structural strength.',
      '100% rustproof and requires no external paint coatings.',
      'Excellent chemical resistance across varied pH media.',
      'Seamless smooth internal finish prevents bacteria settlement.'
    ],
    specs: [
      { label: 'Shell Material', value: 'High strength glass fibers wound with premium vinyl ester / epoxy resin' },
      { label: 'Design Standards', value: 'BS 4994, ASME RTP-1, ASTM D3299' },
      { label: 'Capacity Scope', value: '5 KL to 500 KL (Custom shapes available)' },
      { label: 'Operating Temp', value: '-10°C to 120°C (Based on resin selection)' },
      { label: 'Corrosion Suitability', value: 'Outstanding for dilute acids, alkalines, bleach, and raw sewage' }
    ],
    faqs: [
      { q: 'What is the service lifespan of FRP tanks?', a: 'Under normal operating conditions and temperature profiles, FRP tanks have a design life exceeding 20 to 30 years with minimal structural maintenance.' },
      { q: 'Are FRP tanks suitable for potable water?', a: 'Yes, when manufactured with FDA and WRAS approved food-grade resin linings, they are completely safe for storing drinking water.' }
    ]
  },
  'zincalume-corrugated-storage-tanks': {
    title: 'Zincalume Corrugated Tanks',
    tag: 'ZnAl Alloy Bolted',
    desc: '55% Al-Zn alloy coated steel bolted panels for dual sacrificial + barrier protection.',
    longDesc: 'ZnAl (Zincalume) tanks are constructed with structural steel panels coated in an advanced 55% Aluminium, 43.5% Zinc, and 1.5% Silicon alloy. The aluminium forms an oxide barrier blocking moisture, while the zinc provides active galvanic edge protection, rendering 4x the service life of hot-dip galvanized panels.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-[#0B5FA5] to-secondary',
    advantages: [
      'Dual protection: barrier shield plus sacrificial zinc galvanic action.',
      'Zincalume Colorbond options for premium UV and layout aesthetics.',
      'Internal food-grade PVC/EPDM liner isolates liquid from metal panels.',
      'Rapid, low-noise on-site bolted compilation (often under 10 days).'
    ],
    specs: [
      { label: 'Base Metal', value: 'High-tensile structural steel panels coated with 55% Al-Zn alloy' },
      { label: 'Coating Standard', value: 'AZ150 / AZ200 (150-200 g/m² mass)' },
      { label: 'Capacity Range', value: '10 KL to 5,000+ KL' },
      { label: 'Internal Liners', value: 'Reinforced Food-Grade PVC / EPDM / TPU Liner options' },
      { label: 'Compliance Standards', value: 'ISO 9001:2015, NFPA-22, FM Global, TAC (India)' }
    ],
    faqs: [
      { q: 'How does Zincalume compare to galvanized steel?', a: 'Zincalume alloy coating lasts up to four times longer than traditional hot-dip galvanized zinc under identical environmental exposures due to the barrier protection of aluminium.' },
      { q: 'What is the role of the internal liner?', a: 'The liner acts as a watertight bladder. It prevents the stored liquid from touching the metal plates, ensuring no corrosion occurs and preserving water purity.' }
    ],
    images: [
      '/images/products/authentic-galvanized-1.png',
      '/images/products/authentic-galvanized-2.png',
      '/images/products/authentic-galvanized-array.png'
    ]
  },
  'glass-fused-steel-tanks': {
    title: 'Glass Fused Steel (GFS) Tanks',
    tag: 'Enamel Fused 850°C',
    desc: 'Silica glass chemically fused to structural steel panels. AWWA and FM Global approved.',
    longDesc: 'GFS (Glass-Fused-to-Steel) bolted tanks represent the gold standard in heavy wastewater and municipal storage. Panels are coated with multiple layers of silica glass enamel and fired inside furnaces at 850°C. This initiates a physical-chemical fusion that merges the strength of steel with the absolute inertness of glass.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-secondary to-accent',
    advantages: [
      'Inert glass lining completely resistant to chemical and pH shifts.',
      'FM Global Approved for industrial fire safety and municipal reserves.',
      'Zero maintenance required - no re-coating needed over lifespan.',
      'Holiday Spark Test verified to ensure absolute pinhole-free coverage.'
    ],
    specs: [
      { label: 'Coating Material', value: 'Glass enamel chemically fused to structural carbon steel' },
      { label: 'Firing Temperature', value: 'Furnace cured at ~850°C (1562°F)' },
      { label: 'Coating Thickness', value: '0.25mm to 0.40mm (Double-sided)' },
      { label: 'pH Range Compatibility', value: 'pH 2 to pH 14' },
      { label: 'Quality Verification', value: '100% Holiday Spark Test (No conductivity allowance)' },
      { label: 'Compliance Standards', value: 'AWWA D103-09, OSHA, ISO 28765, FM Global' }
    ],
    faqs: [
      { q: 'Why is GFS preferred for Effluent Treatment Plants (ETP)?', a: 'Industrial wastewater contains aggressive acids, bases, and organic chemicals. The glass lining is completely inert, preventing structural breakdown and leaks.' },
      { q: 'What is the design service lifespan of GFS tanks?', a: 'Due to the durability of fused glass, these tanks boast a service life of 30 to 50+ years with virtually zero structural upkeep.' }
    ]
  },
  'fusion-bonded-epoxy-tanks': {
    title: 'Fusion Bonded Epoxy (FBE) Tanks',
    tag: 'Thermoset Powder',
    desc: 'Electrostatically applied epoxy coating providing extreme wear and impact resistance.',
    longDesc: 'Fusion Bonded Epoxy (FBE) bolted steel tanks utilize an advanced electrostatic powder coating. The steel panels are pre-heated above 200°C and sprayed with thermoset epoxy. The powder melts and cross-links, forming a highly adherent, uniform protective shell resistant to physical scraping, chipping, and chemical attack.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-slate-800 to-slate-900',
    advantages: [
      'Uniform dry film thickness with zero edge vulnerabilities.',
      'High adhesion level prevents under-film rust creep.',
      'More cost-effective than GFS while offering outstanding corrosion barriers.',
      'WRAS / NSF drinking water certified coatings.'
    ],
    specs: [
      { label: 'Coating Type', value: 'Thermosetting Fusion Bonded Epoxy (FBE) powder' },
      { label: 'Application Heat', value: 'Pre-heated steel sheets sprayed at ~200°C' },
      { label: 'Coating Thickness', value: '150 to 250 microns (DFT)' },
      { label: 'Base Carbon Steel', value: 'ASTM A36, S235, S355 equivalent' },
      { label: 'Fasteners', value: 'Grade 8.8 hot-dip galvanized / Stainless steel bolted fasteners' }
    ],
    faqs: [
      { q: 'What is the difference between FBE and painted steel?', a: 'Painted steel is applied wet and air-dried, leading to pinholes and weak adhesion. FBE is heat-fused, causing the molecules to cross-link into a solid, impenetrable barrier.' },
      { q: 'Can FBE tanks store sewage?', a: 'Yes, FBE tanks are widely used for domestic sewage treatment plants (STP) clarifiers and anaerobic holding systems.' }
    ]
  },
  'grain-storage-tanks': {
    title: 'Grain Silos & Systems',
    tag: 'Agro Industrial',
    desc: 'High-tensile steel bolted storage structures complete with aeration and sweep augers.',
    longDesc: 'Our agricultural grain storage silos are engineered with corrugated Zinc-Aluminium panels to protect dry bulk grains from moisture, spoilage, and insects. Available in flat-bottom and hopper-bottom cone styles, featuring integrated wind rings, side ladders, aeration fans, and motorized cleanout augers.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-blue-700 to-blue-900',
    advantages: [
      'Zincalume panels provide excellent thermal reflection, keeping grains cool.',
      'Integrated aeration vents and axial duct fans prevent moisture buildup.',
      'Modular bolted panels allow quick capacity extensions.',
      'Mass-flow discharge structures optimized to prevent grain packing.'
    ],
    specs: [
      { label: 'Steel Grade Panel', value: 'S350GD / S550GD (High-tensile structural steel)' },
      { label: 'Silo Diameters', value: 'From 3m to 32m (Custom sizing)' },
      { label: 'Volume Scope', value: '50 MT to 15,000+ MT (Metric Tons)' },
      { label: 'Aeration Vents', value: 'Gravity roof vents, side fans, under-floor aeration ducts' },
      { label: 'Auxiliaries', value: 'Sweep auger cleanouts, high/low grain level indicators, temperature cables' }
    ],
    faqs: [
      { q: 'Why is temperature monitoring crucial in silos?', a: 'Grains generate biological heat and respiration moisture. Left unchecked, hotspots form, leading to mold growth and grain deterioration. Thermal sensor cables alert staff instantly.' },
      { q: 'How long does a steel silo take to construct?', a: 'Bolted grain silos are rapidly compiled using hydraulic jacking kits. A 1,000 MT silo is typically completed in 12 to 15 working days.' }
    ],
    images: [
      '/images/products/authentic-grain-silo-1.png',
      '/images/products/grain-silo.webp'
    ]
  },
  'custom-solutions': {
    title: 'Underground & Custom Tanks',
    tag: 'Engineered Systems',
    desc: 'Specialized double-wall underground fuel and water tanks built to specifications.',
    longDesc: 'Our custom solutions division designs and engineers heavy double-walled underground tanks, chemical storage vessels, thermal energy storage (TES) structures, and custom-shaped modular reservoirs built to specific client schematics.',
    brochure: 'royal-water-project-brochure.pdf',
    color: 'from-slate-700 to-[#0B5FA5]',
    advantages: [
      'Double-walled containment designs prevent leaks and groundwater pollution.',
      'Coated with corrosion-resistant exterior membranes (polyurethane/coal tar).',
      'Structural reinforcement struts support soil pressure loads.',
      'Custom sizing ranges to fit difficult spaces.'
    ],
    specs: [
      { label: 'Wall Configuration', value: 'Double-walled steel / FRP jacket composite containment' },
      { label: 'Standard Compliances', value: 'UL 58, UL 1746, BS EN 12285' },
      { label: 'Capacity Scope', value: '5 KL to 200 KL (Based on underground depth calculations)' },
      { label: 'Leak Detection', value: 'Integrated vacuum/hydrostatic interstitial space monitors' }
    ],
    faqs: [
      { q: 'What is double-walled containment?', a: 'It features an inner steel tank wrapped by an outer tank jacket. The air gap between them is monitored continuously. If either wall breaks, leaks are detected before leaking to soil.' },
      { q: 'Are these tanks suitable for petroleum fuels?', a: 'Yes, our underground double-walled tanks are widely deployed at retail petroleum outlets and backup generator fuel farms.' }
    ]
  }
};

export default function ProductDetail({ openBrochureModal }: ProductDetailProps) {
  const { productId } = useParams<{ productId: string }>();
  const [dbProduct, setDbProduct] = useState<any>(null);
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [dbBrochure, setDbBrochure] = useState('royal-water-project-brochure.pdf');
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  useEffect(() => {
    const fetchProds = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (res.ok && data.success) {
          setAllProducts(data.products);
          const matched = data.products.find((p: any) => p.id === productId);
          if (matched) {
            setDbProduct(matched);
            if (matched.brochure) {
              setDbBrochure(matched.brochure);
            }
          }
        }
      } catch (err) {
        console.error('Error fetching dynamic brochure configuration:', err);
      }
    };
    fetchProds();
  }, [productId]);

  useEffect(() => {
    setActiveImgIndex(0);
  }, [productId]);

  // Resolve profile from hardcoded templates or construct dynamically from database
  let profile = productId ? PRODUCT_PROFILES[productId] : null;

  // Handle ID aliases between database and hardcoded profiles
  if (!profile && productId === 'galvanized-steel-tanks') {
    profile = PRODUCT_PROFILES['zincalume-corrugated-storage-tanks'];
  } else if (!profile && productId === 'custom-industrial-tanks') {
    profile = PRODUCT_PROFILES['custom-solutions'];
  }

  // If not found in hardcoded list but exists in database, construct dynamic profile
  if (!profile && dbProduct) {
    profile = {
      title: dbProduct.title,
      tag: dbProduct.tag || 'Industrial Storage',
      desc: dbProduct.desc,
      longDesc: dbProduct.desc + ' Engineered using premium high-grade structural bolted components. Built to withstand demanding local load parameters and weather extremes under global industrial guidelines.',
      brochure: dbProduct.brochure || 'royal-water-project-brochure.pdf',
      color: 'from-blue-600 to-[#0B5FA5]',
      advantages: [
        'Rapid modular bolted installation, cutting compile times.',
        'High-grade corrosion protection options (galvanized/glass/epoxy).',
        'Seismically certified structural anchor design.',
        'Low maintenance lifecycle with durable components.'
      ],
      specs: [
        { label: 'Capacity Scope', value: dbProduct.capacity || '10 KL to 5,000+ KL' },
        { label: 'Design Lifespan', value: dbProduct.lifespan || '35+ Years' },
        { label: 'pH Range', value: dbProduct.ph_range || 'pH 5 - pH 10' },
        { label: 'Compliance Standards', value: dbProduct.compliance || 'AWWA D103, ISO 9001' }
      ],
      faqs: [
        { q: `What is the delivery timeline for ${dbProduct.title}?`, a: 'Most modular bolted systems are fabricated and delivered to site within 15 to 25 working days, with on-site compilation completed shortly after.' },
        { q: 'Is a foundation structure required?', a: 'Yes, a standard level concrete foundation pad is required. Our engineering team provides detailed civil design specifications for site preparation.' }
      ],
      images: dbProduct.images || []
    };
  }

  if (!profile) {
    return (
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 text-center text-themeText bg-themeBg min-h-screen">
        <h2 className="text-3xl font-bold text-white">Product Profile Not Found</h2>
        <p className="text-themeTextMuted mt-2">The requested storage system does not exist or has been moved.</p>
        <Link to="/products" className="mt-6 inline-block bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-primary-light">
          Back to Products
        </Link>
      </div>
    );
  }

  // Filter out the current product to render in the Related list
  const relatedProducts = allProducts.filter(p => p.id !== productId).slice(0, 3);

  return (
    <div className="pt-24 bg-themeBg min-h-screen text-themeTextMuted">
      
      {/* Top banner */}
      <section className="relative overflow-hidden py-24 border-b border-themeBorder">
        <GradientTextureLayer />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-xs uppercase tracking-widest font-bold text-primary mb-2">{profile.tag}</div>
          <h1 className="text-4xl md:text-5xl font-extrabold font-display text-themeText">{profile.title}</h1>
          <div className="breadcrumb mt-4 justify-start font-medium opacity-80 text-xs text-themeTextMuted">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-primary">Products</Link>
            <span>/</span>
            <span className="text-themeText">{profile.title}</span>
          </div>
        </div>
      </section>

      {/* Overview and advantages */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-themeText mb-4">
              System Engineering Overview
            </h2>
            <p className="text-themeTextMuted text-sm md:text-base leading-relaxed mb-6">
              {profile.longDesc}
            </p>
            <p className="text-themeTextMuted text-sm leading-relaxed mb-8">
              Every unit is manufactured using high-grade structural components and goes through strict holiday spark testing and dimensional verification checks before on-site dispatch.
            </p>
            <button 
              onClick={() => openBrochureModal(dbBrochure, profile.title)}
              className="btn-hover-effect bg-primary hover:bg-primary-light text-themeText font-bold px-6 py-3 rounded-lg flex items-center gap-2 uppercase text-xs tracking-wider shadow-lg transition-colors"
            >
              <FileText size={16} /> Download Brochure
            </button>
          </div>

          <div className="bg-themeCard p-8 rounded-2xl border border-themeBorder shadow-premium">
            <h3 className="font-bold text-lg text-themeText mb-6 flex items-center gap-2">
              <CheckCircle2 size={20} className="text-[#D32F2F]" /> Engineering Advantages
            </h3>
            <ul className="space-y-4">
              {profile.advantages.map((adv, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-themeTextMuted">
                  <CheckCircle2 size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Professional Image Gallery / Carousel */}
      {profile.images && profile.images.length > 0 && (
        <section className="py-24 bg-themeBgAlt border-t border-b border-themeBorder relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
          <div className="max-w-5xl mx-auto px-4 relative z-10">
            <h3 className="text-2xl font-bold font-display text-themeText mb-2 text-center">
              Product Installation Gallery
            </h3>
            <p className="text-xs text-slate-500 text-center mb-10 uppercase tracking-widest font-semibold">
              Actual site photos of our modular storage assemblies
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
              {/* Main Image Viewport */}
              <div className="md:col-span-3 bg-slate-950 rounded-2xl overflow-hidden border border-themeBorder h-96 relative flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={activeImgIndex}
                    src={profile.images[activeImgIndex]} 
                    alt={`${profile.title} Installation View`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute bottom-4 left-4 bg-slate-900/70 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded backdrop-blur-sm">
                  Site Photo {activeImgIndex + 1}
                </div>
              </div>

              {/* Thumbnails Sidebar */}
              <div className="flex md:flex-col gap-3 justify-center">
                {profile.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIndex(idx)}
                    className={`relative rounded-xl overflow-hidden border-2 transition-all duration-300 flex-1 md:flex-initial h-20 md:h-24 shadow-sm ${
                      activeImgIndex === idx ? 'border-primary scale-[1.02] shadow' : 'border-themeBorder opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt="Thumbnail View" 
                      className="absolute inset-0 w-full h-full object-cover" 
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Specs Table */}
      <section className="py-24 bg-[#05070C] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h3 className="text-2xl font-bold font-display text-themeText mb-8">
            Technical Specification Matrix
          </h3>
          <div className="overflow-hidden border border-themeBorder rounded-2xl shadow-premium">
            <table className="w-full border-collapse text-left text-sm text-themeText">
              <thead>
                <tr className="bg-[#0D1324] border-b border-themeBorder text-white">
                  <th className="p-4 font-semibold uppercase tracking-wider text-xs">Parameter</th>
                  <th className="p-4 font-semibold uppercase tracking-wider text-xs">Technical Standard Specification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {profile.specs.map((spec, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-themeCard' : 'bg-transparent'}>
                    <td className="p-4 font-bold text-white w-64">{spec.label}</td>
                    <td className="p-4 text-themeTextMuted font-medium">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-themeBgAlt border-t border-b border-themeBorder relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h3 className="text-2xl font-bold font-display text-themeText mb-8 text-center">
            Technical Queries & FAQs
          </h3>
          <div className="space-y-6">
            {profile.faqs.map((faq, idx) => (
              <div key={idx} className="bg-themeCard p-6 rounded-2xl border border-themeBorder shadow-premium flex gap-4 hover:border-themeBorder transition-colors">
                <HelpCircle size={22} className="text-[#D32F2F] flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-themeText mb-2 text-sm md:text-base leading-snug">{faq.q}</h5>
                  <p className="text-xs md:text-sm text-themeTextMuted leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="py-24 bg-themeBg relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <h3 className="text-2xl font-bold font-display text-themeText mb-10 text-center">
              Related Storage Solutions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map(rel => (
                <div key={rel.id} className="bg-themeCard rounded-2xl overflow-hidden border border-themeBorder flex flex-col justify-between group hover:border-themeBorder hover:shadow-premium hover:-translate-y-1.5 transition-all duration-300">
                  <div className="p-6">
                    <span className="text-[10px] uppercase font-bold text-[#D32F2F] tracking-widest">{rel.tag}</span>
                    <h5 className="font-bold text-white text-base mt-1 group-hover:text-primary transition-colors">{rel.title}</h5>
                    <p className="text-xs text-themeTextMuted mt-2 leading-relaxed font-medium">{rel.desc}</p>
                  </div>
                  <div className="p-6 border-t border-themeBorder bg-[#0D1324]/20 flex items-center justify-between">
                    <Link to={`/products/${rel.id}`} className="text-xs font-bold text-primary hover:text-secondary uppercase tracking-wider flex items-center gap-1 transition-colors">
                      Specs <ChevronRight size={14} />
                    </Link>
                    <button 
                      onClick={() => openBrochureModal(rel.brochure, rel.title)}
                      className="border border-themeBorder hover:border-primary/50 text-xs font-bold text-themeText hover:text-white px-3 py-1 rounded transition-colors flex items-center gap-1"
                    >
                      <FileText size={12} /> Download Brochure
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
