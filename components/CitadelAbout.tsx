'use client';

import React from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Award, 
  MapPin, 
  CheckCircle2, 
  ArrowRight,
  Activity,
  Layers
} from 'lucide-react';
import { LAB_DETAILS } from '@/lib/data';

interface CitadelAboutProps {
  onOpenReportModal?: () => void;
  onOpenContactModal?: () => void;
}

export const CitadelAbout: React.FC<CitadelAboutProps> = ({
  onOpenReportModal,
  onOpenContactModal
}) => {
  return (
    <section id="about" className="py-24 bg-[#0a1220] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Citadel Style) */}
        <div className="max-w-3xl mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-bold block">
            01 About The Laboratory
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.1em] text-white leading-[1.12] citadel-heading">
            Serving Clients With Multi-Market Needs
          </h2>
          <p className="text-slate-300 text-base leading-relaxed font-citadel">
            Geotech International Analytical Lab Pvt Ltd in Bari Brahmana, Jammu is recognized for providing institutional geotechnical precision, soil testing, and construction material certification across Jammu &amp; Kashmir and Northern India.
          </p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Narrative & Mission */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed font-citadel">
              <p>
                Standing located at <strong className="text-white font-bold">6b, 2nd Rotary EPIP, SIDCO Complex, Bari Brahmana-181133</strong>, our testing facility was established to provide civil contractors, highway infrastructure agencies, structural consultants, and commercial agriculturalists with certified analytical certainty.
              </p>
              
              <div className="p-6 rounded bg-[#0f1d33] border-l-4 border-blue-500 border-r border-t border-b border-white/10 text-sm leading-relaxed space-y-2">
                <span className="font-bold text-white uppercase tracking-wider text-xs block font-code">
                  Customer Centricity At Our Core:
                </span>
                <p className="text-slate-200 italic">
                  "Customer centricity is at the core of Geotech International Analytical Lab Pvt Ltd in Bari Brahmana, Jammu and it is this belief that has led the business to build long-term relationships. Ensuring a positive customer experience, making available goods and/or services that are of top-notch quality is given prime importance."
                </p>
                <span className="text-[11px] text-slate-400 font-code block">
                  — Verified Business Listing &amp; Operational Charter, Bari Brahmana
                </span>
              </div>

              <p className="text-sm text-slate-400">
                From subsoil Safe Bearing Capacity (SBC) investigations for high-rise building foundations to high-precision agricultural nutrient profiling for commercial orchards, our lab delivers certified, tamper-proof test data conforming to the highest Indian Standard (BIS) and NABL guidelines.
              </p>
            </div>

            {/* Core Values 3-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="citadel-card p-4 space-y-2">
                <div className="text-[10px] uppercase tracking-widest text-slate-400 font-code">Location</div>
                <div className="text-sm font-bold text-white citadel-heading">Bari Brahmana</div>
                <p className="text-xs text-slate-400">SIDCO Complex Phase-II</p>
              </div>

              <div className="citadel-card p-4 space-y-2">
                <div className="text-[10px] uppercase tracking-widest text-slate-400 font-code">Reputation</div>
                <div className="text-sm font-bold text-blue-400 citadel-heading flex items-center gap-1">
                  <span>5.0 / 5.0 Rating</span>
                </div>
                <p className="text-xs text-slate-400">14 Verified Justdial Reviews</p>
              </div>

              <div className="citadel-card p-4 space-y-2">
                <div className="text-[10px] uppercase tracking-widest text-slate-400 font-code">Standards</div>
                <div className="text-sm font-bold text-white citadel-heading">IS &amp; NABL</div>
                <p className="text-xs text-slate-400">Bureau of Indian Standards</p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={onOpenContactModal}
                className="citadel-btn-primary"
              >
                <span>Contact Lab Desk</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenReportModal}
                className="citadel-btn-secondary"
              >
                <span>Inspect Specimen Certificate</span>
              </button>
            </div>

          </div>

          {/* Right Column: Citadel Visual Accreditation Card */}
          <div className="lg:col-span-5">
            <div className="citadel-card p-6 sm:p-8 space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-bold">
                    Accreditation &amp; Trust
                  </span>
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider mt-1 citadel-heading">
                    Why Jammu Trusts Us
                  </h3>
                </div>
                <div className="w-10 h-10 rounded bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold">
                  <Award className="w-5 h-5" />
                </div>
              </div>

              {/* Justdial Score Card */}
              <div className="p-4 rounded bg-[#0a1526] border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 uppercase font-code">Justdial Customer Score</div>
                  <div className="text-3xl font-normal text-white font-bebas tracking-wide mt-1">
                    5.0 <span className="text-sm font-citadel text-slate-400">/ 5.0</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">14 Client Ratings • Claimed Profile</div>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded font-code">
                  100% Recommended
                </span>
              </div>

              {/* Checklist */}
              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Calibrated Load Frames:</strong> Testing executed on motorized UTMs, Triaxial shear cells, and compression machines with annual master calibration.
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Expedited Turnaround (24–48h):</strong> Rapid testing reports available for time-sensitive infrastructure bids and site milestones.
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Statutory Authority Clearance:</strong> Reports accepted by CPWD, NHAI, J&amp;K PWD, R&amp;B, and municipal development bodies.
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 text-xs text-slate-400 font-code">
                Bari Brahmana Facility: <strong>Mon–Sat 9:00 AM – 5:30 PM</strong>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
