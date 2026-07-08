import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { getWhatsAppLink } from '../config/whatsapp';

export default function MobileStickyActions() {
  return (
    <div className="fixed bottom-5 left-4 right-4 z-40 md:hidden animate-fade-in pointer-events-auto">
      <div className="bg-white/90 dark:bg-[#0D1324]/90 backdrop-blur-xl border border-slate-200 dark:border-white/5 rounded-2xl p-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.5)] flex gap-3">
        {/* Call Button */}
        <a
          href="tel:+918800845716"
          className="flex-1 bg-primary hover:bg-primary-light text-white font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all duration-200 border border-primary/20"
          aria-label="Call Royal Water Project Support"
        >
          <Phone size={14} className="animate-pulse" />
          <span>Call Us</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={getWhatsAppLink(true)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-[#25D366] hover:bg-[#20BA5A] text-white font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all duration-200 border border-[#25D366]/20"
          aria-label="Chat with Royal Water Project on WhatsApp"
        >
          <MessageSquare size={14} />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
