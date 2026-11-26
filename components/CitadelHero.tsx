'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { 
  ArrowRight, 
  Calculator, 
  FileText, 
  PhoneCall, 
  ShieldCheck, 
  MapPin, 
  ChevronDown
} from 'lucide-react';
import { LAB_DETAILS } from '@/lib/data';
import { CountUpMetric } from './motion/CountUpMetric';

interface CitadelHeroProps {
  onOpenEstimator: () => void;
  onOpenReportModal: () => void;
  onOpenContactModal: () => void;
}

export const CitadelHero: React.FC<CitadelHeroProps> = ({
  onOpenEstimator,
  onOpenReportModal,
  onOpenContactModal,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll progression tracker for hero sequence (0 to 1 across 170vh container)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Stage 1 -> Stage 2 text transitions
  // Stage 1 (0 to 0.45): Regional Reach. Certified Precision.
  // Stage 2 (0.45 to 1.0): Local Strength. BIS & NABL Scale.
  const stage1Opacity = useTransform(scrollYProgress, [0, 0.35, 0.48], [1, 0.8, 0]);
  const stage1Y = useTransform(scrollYProgress, [0, 0.48], [0, -30]);

  const stage2Opacity = useTransform(scrollYProgress, [0.42, 0.58, 1], [0, 1, 1]);
  const stage2Y = useTransform(scrollYProgress, [0.42, 0.58], [30, 0]);

  // Mask scale & opacity expansion (ease power 1.28)
  const maskScale = useTransform(scrollYProgress, [0, 0.6, 1], [0.85, 1.15, 1.3]);
  const overlayDarkness = useTransform(scrollYProgress, [0, 0.5, 1], [0.75, 0.6, 0.82]);
  const scrollPromptOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <div 
      ref={containerRef} 
      id="hero" 
      className="relative h-[160vh] sm:h-[180vh] bg-[#050913]"
    >
      {/* Sticky Fullscreen Viewport */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-24 pb-8 overflow-hidden z-10">
        
        {/* Background Visual Layer: Media Slot / Architectural Strata Grid */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          
          {/* Animated SVG Technical Topography & Strata Mask */}
          <motion.div 
            style={{ 
              scale: shouldReduceMotion ? 1 : maskScale,
            }}
            className="absolute inset-0 flex items-center justify-center opacity-30"
          >
            <svg 
              className="w-[140vw] h-[140vh] max-w-none text-blue-500/25" 
              viewBox="0 0 1000 1000" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="0.8"
            >
              {/* Regional Geographic / Topographic Contour Lines */}
              <circle cx="500" cy="500" r="150" strokeDasharray="3 3" />
              <circle cx="500" cy="500" r="280" strokeDasharray="6 4" />
              <circle cx="500" cy="500" r="420" strokeDasharray="8 6" />
              <circle cx="500" cy="500" r="580" strokeDasharray="4 8" />
              
              {/* Geotechnical Coordinate Grids */}
              <line x1="100" y1="500" x2="900" y2="500" strokeWidth="0.5" strokeOpacity="0.4" />
              <line x1="500" y1="100" x2="500" y2="900" strokeWidth="0.5" strokeOpacity="0.4" />
              <line x1="220" y1="220" x2="780" y2="780" strokeWidth="0.3" strokeDasharray="2 4" strokeOpacity="0.3" />
              <line x1="220" y1="780" x2="780" y2="220" strokeWidth="0.3" strokeDasharray="2 4" strokeOpacity="0.3" />
            </svg>
          </motion.div>

          {/* Media Placeholder Slot (Image / Video Ready) */}
          <div 
            id="hero-bg-media"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#070d18]/80 to-[#050913]"
          />

          {/* Geometric Grid Pattern */}
          <div className="absolute inset-0 citadel-grid-pattern opacity-50" />

          {/* Dynamic Scroll Darkening Overlay */}
          <motion.div 
            style={{ opacity: shouldReduceMotion ? 0.75 : overlayDarkness }}
            className="absolute inset-0 bg-[#050913]"
          />

          {/* Deep Navy Radial Glow */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[400px] bg-gradient-to-r from-blue-600/15 via-blue-800/10 to-transparent blur-3xl rounded-full" />
        </div>

        {/* Center Content Container */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center my-auto w-full">
          
          {/* Top Tag Pill */}
          <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded bg-white/5 border border-white/10 text-[11px] sm:text-xs tracking-[0.14em] uppercase text-slate-300 font-citadel mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span>Bari Brahmana, Jammu</span>
            <span className="text-white/20">•</span>
            <span className="text-blue-300 font-bold">5.0★ Rated Lab</span>
            <span className="text-white/20 hidden sm:inline">•</span>
            <span className="text-slate-400 hidden sm:inline">NABL (ISO/IEC 17025) &amp; BIS Conforming</span>
          </div>

          {/* Two-Stage Scroll Text Stack */}
          <div className="relative min-h-[190px] sm:min-h-[230px] md:min-h-[270px] flex items-center justify-center">
            
            {/* Stage 1: Opening Value Proposition */}
            <motion.div
              style={{
                opacity: shouldReduceMotion ? 1 : stage1Opacity,
                y: shouldReduceMotion ? 0 : stage1Y,
                pointerEvents: shouldReduceMotion ? 'auto' : undefined,
              }}
              className="absolute inset-0 flex flex-col items-center justify-center space-y-4"
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-[0.08em] sm:tracking-[0.14em] uppercase text-white leading-[1.03] citadel-heading">
                Regional Reach. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-blue-400">
                  Analytical Precision.
                </span>
              </h1>
              <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-300 font-normal leading-relaxed font-citadel">
                Geotech International Analytical Lab Pvt Ltd combines advanced lab instrumentation with deep geotechnical expertise for infrastructure, agricultural, and industrial builders.
              </p>
            </motion.div>

            {/* Stage 2: Final Scale & Accreditation Statement */}
            <motion.div
              style={{
                opacity: shouldReduceMotion ? 0 : stage2Opacity,
                y: shouldReduceMotion ? 0 : stage2Y,
              }}
              className="absolute inset-0 flex flex-col items-center justify-center space-y-4"
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-[0.08em] sm:tracking-[0.14em] uppercase text-white leading-[1.03] citadel-heading">
                Local Strength. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-blue-400">
                  BIS &amp; NABL Scale.
                </span>
              </h1>
              <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-300 font-normal leading-relaxed font-citadel">
                Delivering verified safe bearing capacity, core borehole logging, concrete strength, and soil health reports across Jammu, Kashmir, Samba, and Ladakh.
              </p>
            </motion.div>

          </div>

          {/* Action CTAs */}
          <div className="pt-8 flex flex-wrap justify-center items-center gap-3 sm:gap-4 relative z-20">
            <button
              onClick={onOpenEstimator}
              className="citadel-btn-primary"
            >
              <Calculator className="w-4 h-4 text-blue-200" />
              <span>Calculate Testing Cost</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenContactModal}
              className="citadel-btn-secondary"
            >
              <PhoneCall className="w-4 h-4 text-blue-400" />
              <span>Book Sample Collection</span>
            </button>

            <button
              onClick={onOpenReportModal}
              className="citadel-btn-secondary border-dashed"
            >
              <FileText className="w-4 h-4 text-slate-400" />
              <span>Inspect Specimen Report</span>
            </button>
          </div>

          {/* Scroll Down Prompt (Fades out as user scrolls) */}
          <motion.div 
            style={{ opacity: shouldReduceMotion ? 0 : scrollPromptOpacity }}
            className="pt-6 hidden sm:flex items-center justify-center space-x-2 text-[10px] uppercase font-mono tracking-[0.2em] text-slate-500"
          >
            <span>Scroll to explore laboratory scale</span>
            <ChevronDown className="w-3.5 h-3.5 text-blue-400 animate-bounce" />
          </motion.div>

        </div>

        {/* Citadel Bebas Neue Metric Counter Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full mt-4">
          <div className="pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            <div className="space-y-1">
              <CountUpMetric target={1450} suffix="+" />
              <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-slate-400 font-citadel font-semibold">
                Boreholes Investigated
              </div>
            </div>

            <div className="space-y-1">
              <CountUpMetric 
                target={5.0} 
                decimals={1} 
                suffix=" ★" 
                className="text-5xl sm:text-6xl font-normal font-bebas text-blue-400 tracking-wide" 
              />
              <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-slate-400 font-citadel font-semibold">
                14 Justdial Verified Ratings
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-5xl sm:text-6xl font-normal font-bebas text-white tracking-wide">
                24–48H
              </div>
              <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-slate-400 font-citadel font-semibold">
                Fast-Track Turnaround
              </div>
            </div>

            <div className="space-y-1">
              <CountUpMetric 
                target={100} 
                suffix="%" 
                className="text-5xl sm:text-6xl font-normal font-bebas text-emerald-400 tracking-wide" 
              />
              <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-slate-400 font-citadel font-semibold">
                BIS &amp; NABL Conforming
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
