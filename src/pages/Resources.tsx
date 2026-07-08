import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Award, Book, Download, ShieldCheck } from 'lucide-react'
import { GradientTextureLayer } from '../components/BrandedBackground'

interface ResourcesProps {
  openBrochureModal: (brochure: string, product: string) => void;
}

export default function Resources({ openBrochureModal }: ResourcesProps) {
  const [filter, setFilter] = useState('all');

  const documents = [
    {
      title: 'Zincalume Tanks Brochure',
      category: 'brochures',
      desc: 'Detailed specifications of alloy ratios, liner options, Colorbond coatings, and capacities.',
      file: 'royal-water-project-brochure.pdf',
      product: 'Zincalume Corrugated Tanks',
      icon: <FileText size={24} className="text-primary-light" />
    },
    {
      title: 'Glass Fused Steel Brochure',
      category: 'brochures',
      desc: 'Learn about enamel bonding, high-temp firing processes, pH capabilities, and FM Global standards.',
      file: 'royal-water-project-brochure.pdf',
      product: 'Glass Fused Steel (GFS) Tanks',
      icon: <FileText size={24} className="text-primary-light" />
    },
    {
      title: 'Fire Water Tanks Catalog',
      category: 'brochures',
      desc: 'Detailed layout diagrams of vortex inhibitors, nozzle specifications, and NFPA-22 safety parameters.',
      file: 'royal-water-project-brochure.pdf',
      product: 'Zincalume Corrugated Tanks',
      icon: <FileText size={24} className="text-primary-light" />
    },
    {
      title: 'ISO 9001:2015 Certificate',
      category: 'certificates',
      desc: 'Copy of the ISO quality systems certificate for our manufacturing and design plants.',
      file: 'royal-water-project-brochure.pdf',
      product: 'FRP Storage Tanks',
      icon: <Award size={24} className="text-[#D32F2F]" />
    },
    {
      title: 'FM Global Conformity Report',
      category: 'certificates',
      desc: 'Conformity certification for fire water bolted steel reservoirs matching standard Class 4020.',
      file: 'royal-water-project-brochure.pdf',
      product: 'Glass Fused Steel (GFS) Tanks',
      icon: <Award size={24} className="text-[#D32F2F]" />
    },
    {
      title: 'Silo Installation Guide',
      category: 'manuals',
      desc: 'Technical manual outlining civil foundation specs, column support anchorings, and mass-flow calculations.',
      file: 'royal-water-project-brochure.pdf',
      product: 'Grain Silos & Systems',
      icon: <Book size={24} className="text-primary" />
    }
  ];

  const filteredDocs = filter === 'all'
    ? documents
    : documents.filter(doc => doc.category === filter);

  return (
    <div className="pt-24 bg-themeBg min-h-screen text-themeTextMuted">
      
      {/* Banner */}
      <section className="relative overflow-hidden py-24 text-center border-b border-themeBorder">
        <GradientTextureLayer />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold font-display mb-3 text-white">Technical Resource Center</h1>
          <p className="text-sm md:text-base text-themeTextMuted max-w-xl mx-auto uppercase tracking-widest font-semibold">
            Downloads, Standards, Reports & Compliance Certifications.
          </p>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="py-8 bg-themeBgAlt border-b border-themeBorder relative z-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-3">
          {[
            { id: 'all', label: 'All Documents' },
            { id: 'brochures', label: 'Brochures' },
            { id: 'certificates', label: 'Certificates' },
            { id: 'manuals', label: 'Technical Manuals' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all duration-300 ${
                filter === cat.id 
                  ? 'bg-primary text-white border-primary shadow-[0_4px_12px_rgba(21,101,192,0.3)]' 
                  : 'bg-themeBgAlt text-themeTextMuted border-themeBorder hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredDocs.map((doc, idx) => (
                <motion.div 
                  key={doc.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="bg-themeCard p-6 rounded-2xl shadow-premium border border-themeBorder flex flex-col justify-between group hover:border-themeBorder hover:shadow-[0_12px_35px_rgba(21,101,192,0.06)] hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-themeBgAlt border border-themeBorder flex items-center justify-center mb-6 text-primary group-hover:scale-105 transition-transform duration-300">
                      {doc.icon}
                    </div>
                    <h4 className="text-lg font-bold font-display text-themeText group-hover:text-primary transition-colors leading-tight mb-2">
                      {doc.title}
                    </h4>
                    <p className="text-xs text-themeTextMuted leading-relaxed mb-6 font-medium">
                      {doc.desc}
                    </p>
                  </div>

                  <button 
                    onClick={() => openBrochureModal(doc.file, doc.product)}
                    className="btn-hover-effect bg-primary hover:bg-primary-light text-themeText font-bold text-xs uppercase tracking-wider py-2.5 rounded-lg flex items-center justify-center gap-1.5 shadow-md w-full transition-colors"
                  >
                    <Download size={14} /> Download Brochure
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
