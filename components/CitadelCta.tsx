'use client';

import React from 'react';
import { 
  ArrowRight, 
  PhoneCall, 
  MessageCircle, 
  FileCheck2,
  ShieldCheck,
  Building2
} from 'lucide-react';
import { LAB_DETAILS } from '@/lib/data';

interface CitadelCtaProps {
  onOpenContactModal: () => void;
  onOpenReportModal: () => void;
}

export const CitadelCta: React.FC<CitadelCtaProps> = ({
  onOpenContactModal,
  onOpenReportModal,
}) => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#0a1220] via-[#0f2038] to-[#070d18] text-white relative border-t border-white/10 overflow-hidden">
      
      {/* Background Subtle Geometric Grid */}
      <div className="absolute inset-0 citadel-grid-pattern opacity-40 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        
        <div className="inline-flex items-center space-x-2.5 px-4 py-1 rounded bg-white/5 border border-white/10 text-xs tracking-[0.14em] uppercase text-blue-300 font-code font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
          <span>Commission Project Investigation</span>
        </div>

        {/* Display Heading (Citadel Montserrat Style) */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-[0.08em] sm:tracking-[0.12em] leading-[1.08] citadel-heading">
          Ready to Certify Your Site &amp; Materials?
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-citadel">
          Deliver physical specimens directly to our Bari Brahmana testing laboratory or mobilize our fleet of hydraulic core drilling rigs across Jammu &amp; Kashmir and Northern India.
        </p>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
          <button
            onClick={onOpenContactModal}
            className="citadel-btn-primary py-3.5 px-6 text-xs"
          >
            <PhoneCall className="w-4 h-4 text-blue-200" />
            <span>Book Sample Collection</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="https://wa.me/919419182345?text=Hello%20Geotech%20International%20Analytical%20Lab,%20I%20would%20like%20to%20inquire%20about%20soil%20testing%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="citadel-btn-secondary py-3.5 px-6 text-xs bg-emerald-600/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Lab Desk</span>
          </a>

          <button
            onClick={onOpenReportModal}
            className="citadel-btn-secondary py-3.5 px-6 text-xs"
          >
            <FileCheck2 className="w-4 h-4 text-blue-400" />
            <span>Inspect Specimen Report</span>
          </button>
        </div>

        {/* Address badge */}
        <div className="pt-6 text-xs text-slate-400 font-code">
          Laboratory Reception: 6b, 2nd Rotary EPIP, SIDCO Complex, Bari Brahmana-181133, Jammu (J&amp;K) &bull; Mon–Sat 9:00 AM – 5:30 PM
        </div>

      </div>
    </section>
  );
};
