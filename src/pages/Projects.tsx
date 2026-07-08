import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Calendar, Droplet, Layers } from 'lucide-react'
import { GradientTextureLayer } from '../components/BrandedBackground'

interface Project {
  id: number;
  title: string;
  category: 'industrial' | 'commercial' | 'agriculture' | 'government' | 'infrastructure';
  tag: string;
  client: string;
  location: string;
  date: string;
  capacity: string;
  type: string;
  image?: string;
}

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const projects: Project[] = [
    {
      id: 1,
      title: '500 KL Raw Water Storage',
      category: 'industrial',
      tag: 'Industrial',
      client: 'Tata Steel Plant Expansion',
      location: 'Jamshedpur, Jharkhand',
      date: 'November 2024',
      capacity: '500 KL',
      type: 'Zincalume Corrugated Bolted',
      image: '/images/products/authentic-galvanized-1.png'
    },
    {
      id: 2,
      title: '1000 KL Chemical Effluent Clarifier',
      category: 'infrastructure',
      tag: 'ETP Wastewater',
      client: 'Cipla Chemicals Base',
      location: 'Verna, Goa',
      date: 'August 2024',
      capacity: '1,000 KL (Dual System)',
      type: 'Glass Fused to Steel (Bolted)',
      image: '/images/products/wastewater-tank.webp'
    },
    {
      id: 3,
      title: '5000 MT Grain Silos Complex',
      category: 'agriculture',
      tag: 'Agricultural',
      client: 'Gujarat Agro Processing Hub',
      location: 'Ahmedabad, Gujarat',
      date: 'May 2024',
      capacity: '5,000 MT',
      type: 'Flat Bottom Grain Silo',
      image: '/images/products/authentic-grain-silo-1.png'
    },
    {
      id: 4,
      title: '750 KL FM Global Fire Water Tank',
      category: 'commercial',
      tag: 'Fire Safety',
      client: 'Amazon Logistix Terminal',
      location: 'Gurugram, Haryana',
      date: 'February 2024',
      capacity: '750 KL',
      type: 'Zincalume bolted fire tank',
      image: '/images/products/fire-water-tank.webp'
    },
    {
      id: 5,
      title: '250 KL Sludge Digestor Tank',
      category: 'government',
      tag: 'Municipal (STP)',
      client: 'Delhi Jal Board Sewage Area',
      location: 'Okhla, New Delhi',
      date: 'December 2023',
      capacity: '250 KL',
      type: 'Glass Fused to Steel (GLS)',
      image: '/images/products/glass-fused-steel-tank.webp'
    },
    {
      id: 6,
      title: '1500 KL Potable Water Reservoir',
      category: 'government',
      tag: 'Municipal',
      client: 'Bihar Urban Development Corp',
      location: 'Patna, Bihar',
      date: 'September 2023',
      capacity: '1,500 KL',
      type: 'Zincalume food-grade lined',
      image: '/images/products/authentic-galvanized-2.png'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-24 bg-themeBg min-h-screen text-themeTextMuted">
      
      {/* Banner */}
      <section className="relative overflow-hidden py-24 text-center border-b border-themeBorder">
        <GradientTextureLayer />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold font-display mb-3 text-white"
          >
            Completed Installations
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xs md:text-sm text-themeTextMuted max-w-xl mx-auto uppercase tracking-widest font-bold"
          >
            Track record of structural achievements across India.
          </motion.p>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="py-8 bg-themeBgAlt border-b border-themeBorder relative z-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-3">
          {['all', 'industrial', 'commercial', 'agriculture', 'government', 'infrastructure'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all duration-300 ${
                filter === cat 
                  ? 'bg-primary text-white border-primary shadow-[0_4px_12px_rgba(21,101,192,0.3)]' 
                  : 'bg-themeBgAlt text-themeTextMuted border-themeBorder hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map(proj => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={proj.id}
                  className="bg-themeCard rounded-2xl overflow-hidden shadow-premium border border-themeBorder flex flex-col group hover:border-themeBorder hover:shadow-[0_12px_35px_rgba(21,101,192,0.06)] hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className="h-48 relative flex flex-col items-center justify-center text-white overflow-hidden bg-slate-950">
                    {proj.image ? (
                      <>
                        <img 
                          src={proj.image} 
                          alt={proj.title} 
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" 
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1324] via-[#0D1324]/40 to-transparent" />
                      </>
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/95 to-primary/90" />
                        <div className="absolute inset-0 bg-slate-900/10 mix-blend-multiply" />
                      </>
                    )}
                    
                    <div className="relative z-10 flex flex-col items-center">
                      <Layers size={28} className="text-[#D32F2F] mb-2 group-hover:scale-110 transition-transform" />
                      <div className="text-[10px] uppercase tracking-widest font-bold opacity-90 text-themeText">{proj.tag}</div>
                      <div className="text-xl font-extrabold font-display mt-0.5 text-center px-4 text-white">{proj.capacity}</div>
                    </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h4 className="text-lg font-bold font-display text-themeText group-hover:text-primary transition-colors leading-tight mb-2">{proj.title}</h4>
                      <p className="text-xs text-themeTextMuted mb-4 font-semibold">Client: {proj.client}</p>
                    </div>

                    <div className="space-y-2.5 border-t border-themeBorder pt-4 text-xs text-themeTextMuted mt-auto">
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-primary flex-shrink-0" />
                        <span>{proj.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-[#D32F2F] flex-shrink-0" />
                        <span>{proj.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Droplet size={14} className="text-primary flex-shrink-0" />
                        <span>{proj.type}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
