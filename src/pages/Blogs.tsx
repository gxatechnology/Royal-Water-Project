import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, User, ArrowRight, Folder } from 'lucide-react'
import { BLOGS } from '../data/blogsData'
import { GradientTextureLayer } from '../components/BrandedBackground'

export default function Blogs() {
  return (
    <div className="pt-24 bg-themeBg">
      
      {/* Banner */}
      <section className="relative overflow-hidden py-20 text-center border-b border-themeBorder">
        <GradientTextureLayer />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold font-display mb-3">Company Insights & Technical Briefs</h1>
          <p className="text-sm md:text-base text-white/80 max-w-xl mx-auto uppercase tracking-widest font-semibold">
            Guides and analysis on materials science and water compliance.
          </p>
        </div>
      </section>

      {/* Blogs List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOGS.map(blog => (
              <div 
                key={blog.slug}
                className="bg-white rounded-2xl overflow-hidden shadow-premium border border-border flex flex-col group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Image Header Placeholder */}
                <div className="h-44 bg-gradient-to-br from-primary-dark to-slate-900 flex items-center justify-center p-6 text-center text-white relative">
                  <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md text-white border border-themeBorder px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">
                    {blog.readTime}
                  </div>
                  <h4 className="text-lg font-bold font-display leading-tight">{blog.title}</h4>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-[10px] uppercase tracking-wider text-themeTextMuted font-bold mb-3">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {blog.date}</span>
                      <span className="flex items-center gap-1"><Folder size={12} /> {blog.category}</span>
                    </div>
                    <p className="text-xs md:text-sm text-themeTextMuted leading-relaxed mb-6">
                      {blog.summary}
                    </p>
                  </div>

                  <Link 
                    to={`/blogs/${blog.slug}`}
                    className="w-full bg-slate-50 hover:bg-primary hover:text-themeText font-bold text-xs uppercase tracking-wider text-center py-2.5 rounded-lg border border-border flex items-center justify-center gap-1 transition-colors mt-auto"
                  >
                    Read Full Article <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
