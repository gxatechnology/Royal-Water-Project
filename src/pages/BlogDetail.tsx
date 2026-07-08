import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, User, Folder, ChevronRight, ArrowLeft } from 'lucide-react'
import { BLOGS } from '../data/blogsData'
import { GradientTextureLayer } from '../components/BrandedBackground'

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  
  const blog = slug ? BLOGS.find(b => b.slug === slug) : null;

  if (!blog) {
    return (
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-primary-dark">Article Not Found</h2>
        <p className="text-themeTextMuted mt-2">The requested insights article does not exist or has been archived.</p>
        <Link to="/blogs" className="mt-6 inline-block bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider">
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 bg-themeBg">
      
      {/* Top banner */}
      <section className="relative overflow-hidden py-20 border-b border-themeBorder">
        <GradientTextureLayer />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-white">
          <div className="text-xs uppercase tracking-widest font-bold text-accent mb-2">{blog.category}</div>
          <h1 className="text-3xl md:text-5xl font-extrabold font-display leading-tight">{blog.title}</h1>
          <div className="breadcrumb mt-4 justify-start font-medium opacity-80 text-xs text-white">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/blogs">Blogs</Link>
            <span>/</span>
            <span>{blog.title}</span>
          </div>
        </div>
      </section>

      {/* Details Body */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/blogs" className="text-xs font-bold text-primary hover:text-accent flex items-center gap-1.5 uppercase tracking-wider mb-6">
            <ArrowLeft size={14} /> Back to Listings
          </Link>

          {/* Metadata */}
          <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wider text-themeTextMuted mb-8 pb-4 border-b border-border">
            <span className="flex items-center gap-1"><Calendar size={14} /> Published: {blog.date}</span>
            <span className="flex items-center gap-1"><User size={14} /> By: {blog.author}</span>
            <span className="flex items-center gap-1"><Folder size={14} /> Category: {blog.category}</span>
          </div>

          {/* HTML contents */}
          <article 
            className="prose prose-slate max-w-none text-themeTextMuted text-sm md:text-base leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Bottom CTA */}
          <div className="bg-slate-50 border border-border p-8 rounded-2xl text-center mt-16 max-w-2xl mx-auto">
            <h4 className="font-bold text-lg text-primary-dark mb-1">Need Technical Compliance Sizing?</h4>
            <p className="text-xs text-themeTextMuted mb-6">Our structural engineer lines are available for custom calculation quotes.</p>
            <Link to="/contact-us" className="bg-primary hover:bg-primary-dark text-themeText font-bold px-6 py-2.5 rounded-lg text-xs uppercase tracking-wider shadow-lg inline-block">
              Request Free Consultation
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
