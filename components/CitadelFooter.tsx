'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { 
  FlaskConical, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Star, 
  ArrowUp, 
  ExternalLink
} from 'lucide-react';
import { LAB_DETAILS } from '@/lib/data';

export const CitadelFooter: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll-driven parallax gradient glow (Citadel data-module="footer-parallax-gradient")
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const gradientY = useTransform(scrollYProgress, [0, 1], ['40px', '-40px']);
  const gradientOpacity = useTransform(scrollYProgress, [0, 1], [0.3, 0.75]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      ref={footerRef}
      id="footer-brand"
      className="bg-[#03060c] text-slate-300 border-t border-white/10 text-xs relative overflow-hidden"
    >
      {/* Scroll-driven Parallax Gradient Glow */}
      <motion.div 
        style={{
          y: shouldReduceMotion ? 0 : gradientY,
          opacity: shouldReduceMotion ? 0.4 : gradientOpacity,
        }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-t from-blue-700/25 via-blue-900/10 to-transparent blur-3xl pointer-events-none rounded-full"
      />

      {/* Top Footer Strip: Reception hotline & address */}
      <div className="border-b border-white/10 py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded bg-[#1e3a8a]/40 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-white font-bold text-sm citadel-heading">Laboratory Location</div>
                <div className="text-slate-400 text-xs font-citadel">SIDCO Complex, Bari Brahmana, Jammu-181133</div>
              </div>
            </div>

            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded bg-[#1e3a8a]/40 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-white font-bold text-sm citadel-heading">Direct Sample Intake</div>
                <a href={`tel:${LAB_DETAILS.phone.replace(/[^0-9+]/g, '')}`} className="text-blue-400 hover:underline text-xs font-code font-bold">
                  {LAB_DETAILS.phone} / {LAB_DETAILS.altPhone}
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded bg-[#1e3a8a]/40 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-white font-bold text-sm citadel-heading">Working Hours</div>
                <div className="text-slate-400 text-xs font-citadel">Mon–Sat: 9:00 AM – 5:30 PM (Sun Emergency)</div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            
            {/* Col 1 & 2: About brand */}
            <div className="lg:col-span-2 space-y-5">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded bg-[#2563eb] flex items-center justify-center text-white font-bold shadow-md">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <span className="text-white font-black text-lg tracking-[0.14em] citadel-heading">
                  GEOTECH INTERNATIONAL LAB
                </span>
              </div>
              
              <p className="text-slate-400 leading-relaxed text-xs max-w-sm font-citadel">
                Leading analytical testing laboratory in Bari Brahmana, Jammu. Providing civil engineers, contractors, government agencies, and agriculturalists with certified subsoil, concrete, rebar, water, and nutrient diagnostics.
              </p>

              <div className="flex items-center space-x-2 pt-1">
                <div className="flex items-center space-x-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded text-white font-bold text-xs font-citadel">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>5.0 / 5.0 Rating (14 Justdial Reviews)</span>
                </div>
              </div>
            </div>

            {/* Col 3: Testing Services */}
            <div className="space-y-3">
              <div className="text-white font-bold text-xs uppercase tracking-widest font-mono">
                Testing Disciplines
              </div>
              <ul className="space-y-2 text-slate-400 text-xs font-citadel">
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Safe Bearing Capacity (SBC)</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">SPT Core Borehole Drilling</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">California Bearing Ratio (CBR)</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Soil Health &amp; NPK Nutrients</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Concrete Cube Crushing (IS 516)</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">TMT Steel Rebar Tensile</a></li>
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Construction Water (IS 456)</a></li>
              </ul>
            </div>

            {/* Col 4: Quick Nav & Tools */}
            <div className="space-y-3">
              <div className="text-white font-bold text-xs uppercase tracking-widest font-mono">
                Navigation
              </div>
              <ul className="space-y-2 text-slate-400 text-xs font-citadel">
                <li><a href="#about" className="hover:text-blue-400 transition-colors">About Company</a></li>
                <li><a href="#case-studies" className="hover:text-blue-400 transition-colors">Case Studies</a></li>
                <li><a href="#map" className="hover:text-blue-400 transition-colors">Regional Map</a></li>
                <li><a href="#costing" className="hover:text-blue-400 transition-colors">Cost Estimator</a></li>
                <li><a href="#leadership" className="hover:text-blue-400 transition-colors">Leadership</a></li>
                <li><a href="#location" className="hover:text-blue-400 transition-colors">Bari Brahmana Lab</a></li>
                <li>
                  <a 
                    href="https://www.justdial.com/Jammu/Geotech-International-Analytical-Lab-Pvt-Ltd-Bari-Brahmana/9999PX191-X191-220316015734-M3E1_BZDET/services-Soil-Testing-Services"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-400 transition-colors inline-flex items-center gap-1 text-blue-300 font-bold"
                  >
                    <span>Justdial Directory</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 5: Standards & Accreditations */}
            <div className="space-y-3">
              <div className="text-white font-bold text-xs uppercase tracking-widest font-mono">
                Governing Standards
              </div>
              <div className="space-y-2 text-[11px] text-slate-400">
                <div className="p-3 rounded bg-white/5 border border-white/10">
                  <div className="font-bold text-white font-code">IS: 1892 &amp; IS: 6403</div>
                  <div className="text-[10px] text-slate-400">Subsurface exploration &amp; safe bearing capacity</div>
                </div>
                <div className="p-3 rounded bg-white/5 border border-white/10">
                  <div className="font-bold text-white font-code">IS: 2720 (Parts 1-40)</div>
                  <div className="text-[10px] text-slate-400">Standard laboratory testing of soils</div>
                </div>
                <div className="p-3 rounded bg-white/5 border border-white/10">
                  <div className="font-bold text-white font-code">IS: 456 &amp; IS: 516</div>
                  <div className="text-[10px] text-slate-400">Concrete &amp; construction water specifications</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Back to Top */}
      <div className="border-t border-white/10 py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-code text-[11px]">
          <p className="text-slate-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Geotech International Analytical Lab Pvt Ltd. All rights reserved. Bari Brahmana-181133, Jammu (J&amp;K).
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </footer>
  );
};
