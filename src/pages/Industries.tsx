import React from 'react'
import { motion } from 'framer-motion'
import { Droplet, ShieldAlert, Wheat, ShieldCheck, Factory, Building, FileText } from 'lucide-react'
import { GradientTextureLayer } from '../components/BrandedBackground'

interface IndustriesProps {
  openBrochureModal: (brochure: string, product: string) => void;
}

export default function Industries({ openBrochureModal }: IndustriesProps) {
  const industries = [
    {
      title: 'Effluent Treatment Plants (ETP)',
      icon: <Factory size={32} className="text-primary-light" />,
      desc: 'Highly chemical-resistant GFS and FBE bolted steel tanks designed to contain aggressive industrial manufacturing chemicals and acid effluents.',
      brochure: 'etp-brochure.pdf',
      product: 'Effluent Treatment Plants'
    },
    {
      title: 'Sewage Treatment Plants (STP)',
      icon: <Droplet size={32} className="text-primary-light" />,
      desc: 'Hygienic, leak-proof sedimentation clarifiers, bio-reactors, and digestor reservoirs optimized for municipal and commercial sewage filtration.',
      brochure: 'stp-brochure.pdf',
      product: 'Sewage Treatment Plants'
    },
    {
      title: 'Agricultural & Farms',
      icon: <Wheat size={32} className="text-primary-light" />,
      desc: 'Large capacity crop silos engineered with high thermal reflective panels and aeration systems to prevent post-harvest spoilage.',
      brochure: 'grain-brochure.pdf',
      product: 'Grain Storage Tanks'
    },
    {
      title: 'Fire Water Protection',
      icon: <ShieldAlert size={32} className="text-primary-light" />,
      desc: 'Safety reserve tanks built matching TAC, FM Global, and NFPA-22 standards for instant fire hydrant and sprinkler connection availability.',
      brochure: 'fwt-brochure.pdf',
      product: 'Fire Water Tanks'
    },
    {
      title: 'Municipal & Government',
      icon: <ShieldCheck size={32} className="text-primary-light" />,
      desc: 'Drinking water reservoirs lined with certified FDA food-grade PVC bladders to secure drinking water safety for local communities.',
      brochure: 'gfs-brochure.pdf',
      product: 'Glass Fused Steel Tanks'
    },
    {
      title: 'Commercial Developments',
      icon: <Building size={32} className="text-primary-light" />,
      desc: 'Sleek Colorbond water tanks configured for space-saving rooftops or basement setups in hotels, IT parks, and high-rise commercial structures.',
      brochure: 'zincalume-brochure.pdf',
      product: 'Zincalume Corrugated Storage Tanks'
    }
  ];

  return (
    <div className="pt-24 bg-themeBg min-h-screen text-themeTextMuted">
      
      {/* Banner */}
      <section className="relative overflow-hidden py-24 text-center border-b border-themeBorder">
        <GradientTextureLayer />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-white">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold font-display mb-3 text-white"
          >
            Industries & Applications
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm md:text-base text-themeTextMuted max-w-xl mx-auto uppercase tracking-widest font-semibold"
          >
            Solution-first water storage systems across diverse sectors.
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-themeCard p-6 rounded-2xl shadow-premium border border-themeBorder flex flex-col justify-between group hover:border-themeBorder hover:shadow-[0_12px_35px_rgba(21,101,192,0.06)] transition-all duration-300 transform hover:-translate-y-1.5"
              >
                <div>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 shadow-sm text-primary group-hover:scale-105 transition-transform duration-300">
                    {ind.icon}
                  </div>
                  <h4 className="text-xl font-bold font-display text-themeText group-hover:text-primary transition-colors leading-tight mb-3">
                    {ind.title}
                  </h4>
                  <p className="text-xs md:text-sm text-themeTextMuted leading-relaxed mb-6 font-medium">
                    {ind.desc}
                  </p>
                </div>

                <button 
                  onClick={() => openBrochureModal(ind.brochure, ind.product)}
                  className="btn-hover-effect border border-themeBorder hover:border-primary/40 hover:bg-primary/5 text-xs font-bold text-themeText hover:text-primary py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all w-full mt-auto"
                >
                  <FileText size={14} /> Download Brochure
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
