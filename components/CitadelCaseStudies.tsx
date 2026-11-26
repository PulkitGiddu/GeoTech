'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  MapPin, 
  FileCheck2, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck,
  Activity,
  Layers,
  Sprout
} from 'lucide-react';

interface CaseStudy {
  id: string;
  title: string;
  category: string;
  location: string;
  code: string;
  description: string;
  metrics: { label: string; value: string }[];
  result: string;
  tag: string;
  imagePlaceholderId: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    title: 'G+6 Commercial Complex Safe Bearing Capacity (SBC)',
    category: 'Geotechnical Investigation',
    location: 'SIDCO Industrial Complex, Bari Brahmana',
    code: 'IS: 1892 / IS: 6403',
    description: 'Executed 12.0m deep borehole investigation with continuous SPT logging and Triaxial shear testing to determine foundation bearing capacity on yellowish-brown silty clay strata.',
    metrics: [
      { label: 'Drilling Depth', value: '12.0 Meters' },
      { label: 'SPT N-Value', value: 'N = 29' },
      { label: 'Calculated SBC', value: '240 kN/m²' },
      { label: 'Factor of Safety', value: '3.0' },
    ],
    result: 'Net Safe Bearing Capacity certified at 240 kN/m² (approx 24.4 t/m²) for isolated footings at 2.5m depth. Approved by Municipal sanction authorities.',
    tag: 'Foundation Engineering',
    imagePlaceholderId: 'case-study-1'
  },
  {
    id: 'cs-2',
    title: 'Highway Subgrade CBR & Compaction Investigation',
    category: 'Highway & Transportation',
    location: 'Jammu–Samba Industrial Expressway Corridor',
    code: 'IS: 2720 (Part 8 & 16) / IRC: 75',
    description: 'Extensive subgrade soil sampling, Modified Proctor compaction testing, and 4-day soaked California Bearing Ratio (CBR) determination for heavy vehicular axle loading.',
    metrics: [
      { label: 'Max Dry Density', value: '2.12 g/cc' },
      { label: 'Optimum Moisture', value: '10.8%' },
      { label: 'Soaked CBR', value: '8.4%' },
      { label: 'Subgrade Class', value: 'Good (S4)' },
    ],
    result: 'Soaked CBR of 8.4% achieved, validating the flexible pavement thickness design in full compliance with NHAI and IRC specifications.',
    tag: 'Road Infrastructure',
    imagePlaceholderId: 'case-study-2'
  },
  {
    id: 'cs-3',
    title: 'High-Density Apple Orchard Soil Fertility Mapping',
    category: 'Agricultural Soil Health',
    location: 'Horticulture Corridor, Kashmir Valley',
    code: 'ICAR / AOAC Protocol',
    description: 'Comprehensive 40-acre composite soil testing measuring pH, Electrical Conductivity (EC), Organic Carbon, macro-nutrients (N, P, K), and micro-nutrients (Zn, Fe, Cu, Mn, B).',
    metrics: [
      { label: 'Soil pH', value: '6.8 (Neutral)' },
      { label: 'Organic Carbon', value: '0.84% (High)' },
      { label: 'Available Nitrogen', value: '320 kg/ha' },
      { label: 'Available Potash', value: '280 kg/ha' },
    ],
    result: 'Identified hidden Zinc and Boron deficiencies; provided corrective fertilization schedule that increased fruit export grade yield by 22%.',
    tag: 'Agricultural Science',
    imagePlaceholderId: 'case-study-3'
  },
  {
    id: 'cs-4',
    title: 'M25 & M40 Concrete Compressive Strength Certification',
    category: 'Construction Materials',
    location: 'Flyover & Overpass Construction, Jammu',
    code: 'IS: 516 / IS: 1199',
    description: 'Rigorous crushing strength testing of cast 150mm concrete cubes at 7-day and 28-day curing milestones using our computerized 2000 kN Compression Testing Machine (CTM).',
    metrics: [
      { label: '7-Day Compressive', value: '21.4 N/mm²' },
      { label: '28-Day Target', value: '25.0 N/mm²' },
      { label: '28-Day Achieved', value: '29.4 N/mm²' },
      { label: 'Peak Crushing Load', value: '661.5 kN' },
    ],
    result: '28-day crushing strength exceeded targeted characteristic design strength by +17.6% margin, receiving immediate quality clearance from supervising engineers.',
    tag: 'Structural Concrete',
    imagePlaceholderId: 'case-study-4'
  },
  {
    id: 'cs-5',
    title: 'TMT Steel Rebar Fe 550D Tensile & Ductility Audit',
    category: 'Metallurgical Materials',
    location: 'Industrial Infrastructure Project, Samba',
    code: 'IS: 1786',
    description: 'Complete mechanical tensile evaluation of 16mm and 25mm Fe 550D reinforcement rebar on our 1000 kN Computerized Universal Testing Machine (UTM).',
    metrics: [
      { label: '0.2% Proof Stress', value: '568 N/mm²' },
      { label: 'Tensile Strength', value: '645 N/mm²' },
      { label: 'TS / YS Ratio', value: '1.14' },
      { label: 'Elongation', value: '16.5%' },
    ],
    result: 'All rebar heats satisfied stringent earthquake ductility criteria (Fe 550D) with excellent bend/rebend performance without surface cracking.',
    tag: 'Reinforcement Steel',
    imagePlaceholderId: 'case-study-5'
  }
];

interface CitadelCaseStudiesProps {
  onOpenReportModal: () => void;
}

export const CitadelCaseStudies: React.FC<CitadelCaseStudiesProps> = ({ onOpenReportModal }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const prevCase = () => {
    setDirection('prev');
    setActiveIndex((prev) => (prev === 0 ? CASE_STUDIES.length - 1 : prev - 1));
  };

  const nextCase = () => {
    setDirection('next');
    setActiveIndex((prev) => (prev === CASE_STUDIES.length - 1 ? 0 : prev + 1));
  };

  const current = CASE_STUDIES[activeIndex];

  return (
    <section 
      id="case-studies" 
      className="py-24 bg-[#080f1d] relative border-b border-white/10 overflow-hidden"
    >
      {/* Background Architectural Blueprint Scrim & Grid */}
      <div className="absolute inset-0 citadel-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050913] via-transparent to-[#050913] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (Citadel Style) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-bold block">
              03 Project Case Studies
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.1em] text-white leading-[1.12] citadel-heading">
              Proven Project Deliverables
            </h2>
            <p className="text-slate-400 text-base leading-relaxed font-citadel">
              Explore authentic laboratory investigation records, borehole strata logs, and material certifications delivered across Northern India.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center space-x-3">
            <button
              onClick={prevCase}
              className="w-12 h-12 rounded bg-white/5 hover:bg-white/15 border border-white/15 flex items-center justify-center text-white transition-all hover:border-blue-500/50"
              aria-label="Previous Project"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-code font-bold text-slate-400 px-2 tracking-widest">
              {String(activeIndex + 1).padStart(2, '0')} / {String(CASE_STUDIES.length).padStart(2, '0')}
            </span>
            <button
              onClick={nextCase}
              className="w-12 h-12 rounded bg-white/5 hover:bg-white/15 border border-white/15 flex items-center justify-center text-white transition-all hover:border-blue-500/50"
              aria-label="Next Project"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Case Study Hero Box with AnimatePresence */}
        <div className="citadel-card p-6 sm:p-10 border border-white/15 relative overflow-hidden">
          
          {/* Subtle Dynamic Ambient Backlight */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-3xl rounded-full pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: direction === 'next' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction === 'next' ? -24 : 24 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10"
            >
              {/* Left 7 Cols: Details & Certified Outcome */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs uppercase font-mono font-bold px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40">
                    {current.tag}
                  </span>
                  <span className="text-xs uppercase font-code text-slate-400 font-semibold">
                    {current.code}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider citadel-heading leading-tight">
                  {current.title}
                </h3>

                <div className="flex items-center space-x-2 text-xs font-code text-slate-300">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{current.location}</span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed font-citadel">
                  {current.description}
                </p>

                {/* Verified Result Banner */}
                <div className="p-4 rounded bg-[#050913] border border-white/10 space-y-1">
                  <div className="text-[11px] uppercase font-mono font-bold text-emerald-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Certified Investigation Outcome</span>
                  </div>
                  <p className="text-xs text-slate-300 font-citadel">
                    {current.result}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={onOpenReportModal}
                    className="citadel-btn-primary"
                  >
                    <FileCheck2 className="w-4 h-4" />
                    <span>Inspect Specimen Certificate (4-Page PDF)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right 5 Cols: Quantitative Metrics Grid (Bebas Neue) & Image Placeholder */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Image Placeholder Slot for Project Photography */}
                <div 
                  id={current.imagePlaceholderId}
                  className="w-full h-36 rounded-lg bg-[#050913] border border-white/10 flex flex-col items-center justify-center p-4 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 citadel-grid-pattern opacity-30" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050913] via-transparent to-transparent" />
                  <div className="text-center relative z-10 space-y-1">
                    <span className="text-[10px] uppercase font-mono text-blue-400 font-bold block tracking-widest">
                      [FIELD SITE / SPECIMEN RECORD]
                    </span>
                    <span className="text-xs text-slate-400 font-citadel font-medium">
                      {current.location}
                    </span>
                  </div>
                </div>

                {/* Analytical Field Data Readouts */}
                <div className="bg-[#050913] p-6 sm:p-7 rounded-lg border border-white/10 space-y-5">
                  <div className="text-xs uppercase tracking-widest font-mono text-slate-400 pb-3 border-b border-white/10 font-bold">
                    Analytical Field Data Readouts
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    {current.metrics.map((metric, idx) => (
                      <div key={idx} className="space-y-1">
                        <span className="text-xs text-slate-400 block font-citadel font-medium">
                          {metric.label}
                        </span>
                        <div className="text-3xl sm:text-4xl font-normal font-bebas text-white tracking-wide">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-code">
                    <span>NABL Protocol Conforming</span>
                    <span className="text-blue-400 font-bold">Traceable Calibration</span>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Carousel Thumbnail Navigation */}
        <div className="mt-8 flex overflow-x-auto gap-3 pb-2 no-scrollbar">
          {CASE_STUDIES.map((study, idx) => (
            <button
              key={study.id}
              onClick={() => {
                setDirection(idx > activeIndex ? 'next' : 'prev');
                setActiveIndex(idx);
              }}
              className={`p-3 rounded text-left transition-all border shrink-0 max-w-[240px] ${
                activeIndex === idx
                  ? 'bg-blue-600/20 border-blue-500 text-white shadow-md'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20'
              }`}
            >
              <div className="text-[10px] font-mono text-blue-400 uppercase font-bold">
                Project 0{idx + 1}
              </div>
              <div className="text-xs font-bold truncate mt-0.5 font-citadel">
                {study.title}
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
