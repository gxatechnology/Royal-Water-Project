import React from 'react'

export function GradientTextureLayer() {
  return (
    <>
      {/* Base gradient */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none" 
        style={{
          background: "linear-gradient(90deg, #0D47A1 0%, #7B1FA2 50%, #D32F2F 100%)"
        }}
      />
      {/* Pulsing light overlay */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_30%_20%,rgba(15,111,255,0.04)_0%,transparent_40%)] animate-pulse pointer-events-none" style={{ animationDuration: '8s' }} />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_70%_80%,rgba(229,57,53,0.03)_0%,transparent_40%)] animate-pulse pointer-events-none" style={{ animationDuration: '12s' }} />
      
      {/* Blueprint grid lines */}
      <div className="absolute inset-0 z-0 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      {/* Engineering dots */}
      <div className="absolute inset-0 z-0 opacity-[0.08] bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
      
      {/* Architectural blueprints elements */}
      <svg className="absolute -top-10 -right-10 w-[450px] h-[450px] opacity-[0.025] text-primary pointer-events-none z-0" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="0.3" strokeDasharray="3, 3" />
        <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.2" />
        <line x1="8" y1="50" x2="92" y2="50" stroke="currentColor" strokeWidth="0.15" />
        <line x1="50" y1="8" x2="50" y2="92" stroke="currentColor" strokeWidth="0.15" />
        <path d="M25 25L75 75M75 25L25 75" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1, 4" />
      </svg>

      <svg className="absolute -bottom-20 -left-20 w-[400px] h-[400px] opacity-[0.02] text-secondary pointer-events-none z-0" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.25" />
        <rect x="25" y="25" width="50" height="50" stroke="currentColor" strokeWidth="0.2" strokeDasharray="2, 2" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.1" />
      </svg>
    </>
  );
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: React.ReactNode;
}

export function PageHeaderBackground({ title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden py-24 text-center border-b border-white/5">
      <GradientTextureLayer />
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold font-display mb-3 text-white tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-xs md:text-sm text-slate-400 max-w-2xl mx-auto uppercase tracking-widest font-bold">
            {subtitle}
          </p>
        )}
        {breadcrumbs && (
          <div className="mt-4 flex justify-center items-center gap-1.5 text-xs text-slate-500 font-medium">
            {breadcrumbs}
          </div>
        )}
      </div>
    </section>
  );
}

interface SectionBackgroundProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function SectionBackground({ children, className = '', id }: SectionBackgroundProps) {
  return (
    <section id={id} className={`relative overflow-hidden ${className}`}>
      <GradientTextureLayer />
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </section>
  );
}
