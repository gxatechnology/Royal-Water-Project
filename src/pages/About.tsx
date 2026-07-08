import React from 'react'
import { motion } from 'framer-motion'
import { Award, Compass, Eye, ShieldCheck, Milestone } from 'lucide-react'
import { GradientTextureLayer } from '../components/BrandedBackground'

export default function About() {
  const timelineEvents = [
    { year: '2021', title: 'Company Inception', desc: 'RWP was incorporated in Gurugram, starting as a local supplier of corrugated liquid tanks.' },
    { year: '2022', title: 'Factory Construction', desc: 'Opened a state-of-the-art modular manufacturing and assembly factory in Basai Industrial Area.' },
    { year: '2023', title: 'GFS Engineering', desc: 'Acquired specialized furnace and enamelling technology to design Glass Fused to Steel bolted systems.' },
    { year: '2024', title: 'National Scale Expansion', desc: 'Supplied dedicated fire water storage tanks and ETP reservoirs to over 40 cities across India.' },
    { year: '2025', title: 'Global Compliances', desc: 'Acquired certified FM Global, ISO 9001:2015 and NFPA conformity audit scores for all portfolios.' }
  ];

  return (
    <div className="pt-24 bg-themeBg min-h-screen text-themeText">
      
      {/* Banner */}
      <section className="relative overflow-hidden py-24 text-center border-b border-themeBorder">
        <GradientTextureLayer />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold font-display mb-3 text-white"
          >
            About Royal Water Project
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xs md:text-sm text-themeTextMuted max-w-xl mx-auto uppercase tracking-widest font-bold"
          >
            Engineering sustainable liquid storage and water infrastructure.
          </motion.p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-2">Our Profile</span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-themeText mb-6">
              Industrial Bolted Tanks Manufacturers & Suppliers
            </h2>
            <p className="text-themeTextMuted mb-4 leading-relaxed text-sm md:text-base">
              Royal Water Project Pvt. Ltd. is a renowned brand in the liquid storage industry, delivering state-of-the-art engineering solutions for water conservancy, industrial processes, sewage management, and agricultural storage.
            </p>
            <p className="text-themeTextMuted mb-6 leading-relaxed text-sm">
              We manage everything from structural raw material processing to foundation civil checks and on-site assembly. Our systems are engineered in strict compliance with international safety and compliance benchmarks.
            </p>
            
            <div className="grid grid-cols-2 gap-6 bg-themeCard p-6 rounded-2xl border border-themeBorder">
              <div>
                <div className="text-3xl font-extrabold text-[#D32F2F] font-display">15+</div>
                <div className="text-xs uppercase font-semibold text-themeTextMuted tracking-wider mt-1">Years Team Experience</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-[#1565C0] font-display">180+</div>
                <div className="text-xs uppercase font-semibold text-themeTextMuted tracking-wider mt-1">Silos Installed</div>
              </div>
            </div>
          </div>

          {/* Vision & Mission Column */}
          <div className="space-y-6">
            <div className="bg-themeCard p-6 rounded-2xl shadow-premium border border-themeBorder flex gap-4 hover:border-themeBorder hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <Eye size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-themeText mb-1">Corporate Vision</h4>
                <p className="text-xs md:text-sm text-themeTextMuted leading-relaxed">
                  To become the world's most trusted name in eco-friendly industrial storage by engineering modular, zero-leak reservoirs that preserve liquid assets for generations.
                </p>
              </div>
            </div>

            <div className="bg-themeCard p-6 rounded-2xl shadow-premium border border-themeBorder flex gap-4 hover:border-themeBorder hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-12 h-12 rounded-lg bg-[#D32F2F]/10 text-[#D32F2F] flex items-center justify-center flex-shrink-0">
                <Compass size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-themeText mb-1">Corporate Mission</h4>
                <p className="text-xs md:text-sm text-themeTextMuted leading-relaxed">
                  To deliver rapid, bolted, FM Global-conforming water storage structures that match challenging site loads and reduce concrete construction emissions by 70%.
                </p>
              </div>
            </div>

            <div className="bg-themeCard p-6 rounded-2xl shadow-premium border border-themeBorder flex gap-4 hover:border-themeBorder hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-12 h-12 rounded-lg bg-green-500/10 text-green-500 flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-themeText mb-1">Core Values</h4>
                <p className="text-xs md:text-sm text-themeTextMuted leading-relaxed">
                  Precision calculations, zero-compromise quality checks, prompt installation timelines, and long-term after sales support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chronological Timeline Section */}
      <section className="py-24 bg-themeBgAlt border-t border-themeBorder relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-20">
            <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-2">Our History</span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-themeText">
              Evolutionary Timeline
            </h2>
            <div className="h-1 w-12 bg-accent mx-auto mt-4 rounded-full shadow-[0_0_10px_#D32F2F]" />
          </div>

          <div className="relative border-l-2 border-themeBorder max-w-3xl mx-auto pl-6 sm:pl-8 space-y-12">
            {timelineEvents.map((evt, idx) => (
              <motion.div 
                key={evt.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative bg-themeCard p-6 rounded-xl border border-themeBorder hover:border-themeBorder hover:bg-themeCard transition-colors"
              >
                {/* Year Pin */}
                <div className="absolute top-7 -left-[35px] sm:-left-[43px] w-6 h-6 rounded-full bg-[#D32F2F] flex items-center justify-center text-white border-4 border-[#080B14] shadow-[0_0_10px_rgba(211,47,47,0.4)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
                
                <span className="text-[#D32F2F] font-black text-xl tracking-tight block font-display mb-1">{evt.year}</span>
                <h4 className="font-extrabold text-lg text-themeText mb-1 flex items-center gap-1.5">
                  <Milestone size={16} className="text-[#1565C0]" /> {evt.title}
                </h4>
                <p className="text-xs md:text-sm text-themeTextMuted leading-relaxed">{evt.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
