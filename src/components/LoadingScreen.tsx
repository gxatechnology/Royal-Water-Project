import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Keep loader active for 2.2 seconds before starting slide-up exit
    const timer = setTimeout(() => {
      // Premium GSAP exit timeline
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
        }
      });
      
      tl.to(contentRef.current, {
        opacity: 0,
        y: -30,
        duration: 0.45,
        ease: 'power2.in'
      })
      .to(containerRef.current, {
        yPercent: -100,
        duration: 0.9,
        ease: 'power4.inOut'
      }, "-=0.15");
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 bg-[#060A16] z-[9999] flex flex-col items-center justify-center text-white select-none overflow-hidden"
    >
      {/* Blueprint technical draft grid overlay */}
      <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(rgba(21,101,192,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(21,101,192,0.15)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      
      {/* Radial soft lighting backlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(21,101,192,0.1)_0%,transparent_75%)] pointer-events-none" />
      
      <div ref={contentRef} className="flex flex-col items-center relative z-10">
        
        {/* Technical Spinning Ring and Logo Wrapper */}
        <div className="relative mb-8 w-28 h-28 flex items-center justify-center">
          {/* Engineering CAD orbit ring */}
          <svg className="absolute w-full h-full animate-spin" style={{ animationDuration: '7s' }} viewBox="0 0 100 100">
            <circle 
              cx="50" 
              cy="50" 
              r="43" 
              stroke="rgba(21, 101, 192, 0.45)" 
              strokeWidth="1.5" 
              fill="transparent" 
              strokeDasharray="10, 6, 2, 6"
            />
          </svg>
          
          {/* Subtle outer ripple */}
          <div className="absolute inset-0 rounded-full border border-[#D32F2F]/20 animate-ping" style={{ animationDuration: '3.2s' }} />
          
          {/* Logo container */}
          <img 
            src="/images/logo.png" 
            alt="Royal Water Project Logo" 
            className="h-11 object-contain bg-white rounded p-1.5 shadow-[0_4px_25px_rgba(21,101,192,0.25)] relative z-10 animate-pulse"
            style={{ animationDuration: '2.5s' }}
          />
        </div>

        {/* Corporate Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-extrabold tracking-widest font-display text-white mb-2"
        >
          ROYAL WATER PROJECT
        </motion.h1>
        
        {/* Loading Tagline messages */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xs md:text-sm tracking-wider text-slate-350 font-bold text-center px-4 max-w-sm mb-1.5"
        >
          Building Sustainable Water Infrastructure
        </motion.p>
        
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-[10px] tracking-widest text-slate-400 font-semibold uppercase mb-10"
        >
          Initializing Engineering Excellence...
        </motion.span>

        {/* Technical Progress Bar with sweeping light overlay */}
        <div className="w-60 md:w-72 h-[3px] bg-white/5 rounded-full overflow-hidden relative shadow-inner">
          <motion.div 
            className="h-full bg-gradient-to-r from-primary via-secondary to-primary shadow-[0_0_12px_rgba(21,101,192,0.6)]"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.0, ease: 'easeInOut' }}
          />
          {/* Sweeping light sweep indicator */}
          <div className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-lightray" style={{ animationDuration: '1.4s', animationIterationCount: 'infinite' }} />
        </div>
      </div>
    </div>
  );
}
