'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Building, 
  Layers, 
  Truck, 
  ShieldCheck, 
  Phone, 
  Navigation,
  ArrowRight,
  Radio
} from 'lucide-react';
import { LAB_DETAILS } from '@/lib/data';

interface NetworkNode {
  id: string;
  name: string;
  type: string;
  district: string;
  coordinates: { x: number; y: number }; // percentage on map
  status: string;
  isHq?: boolean;
  capabilities: string[];
  description: string;
  dispatchTime: string;
}

const NETWORK_NODES: NetworkNode[] = [
  {
    id: 'hq-bari',
    name: 'Bari Brahmana Central Analytical Headquarters',
    type: 'Central Laboratory & Sample Intake Desk',
    district: 'Jammu / Samba Corridor (J&K)',
    coordinates: { x: 42, y: 65 },
    status: 'Permanent Primary Lab Facility',
    isHq: true,
    capabilities: [
      '2000 kN Computerized Compression Frame (CTM)',
      '1000 kN Universal Testing Machine (UTM)',
      'Digital Triaxial Shear Testing Machine',
      'Atomic Absorption Spectrophotometer (AAS)',
      'Automated CBR & Proctor Soil Compaction Rig'
    ],
    description: 'Located at 6b, 2nd Rotary EPIP, SIDCO Complex, Bari Brahmana-181133. Houses master calibration apparatus and primary reception desk for all physical specimens.',
    dispatchTime: 'Immediate Walk-in / Intake Desk'
  },
  {
    id: 'node-jammu',
    name: 'Jammu Urban & Commercial Foundation Unit',
    type: 'Field Core Drilling & SBC Testing',
    district: 'Jammu City & Suburbs',
    coordinates: { x: 38, y: 55 },
    status: 'Daily Active Field Unit',
    capabilities: [
      'Hydraulic Rotary Core Drilling (up to 45m)',
      'Standard Penetration Test (SPT) 63.5kg Hammer',
      'Plate Load Testing (IS 1888)',
      'Water Table & Strata Logging'
    ],
    description: 'Serving commercial developers, multi-story structural consultants, and flyover infrastructure projects across Jammu municipal corporation limits.',
    dispatchTime: '2 to 4 Hours Mobilization'
  },
  {
    id: 'node-samba',
    name: 'Samba & Kathua Industrial Corridor Division',
    type: 'Highway Subgrade & Material Testing',
    district: 'Samba – Kathua Industrial Highway',
    coordinates: { x: 55, y: 72 },
    status: 'Daily Active Field Unit',
    capabilities: [
      'Field In-situ Density (Core Cutter / Sand Replacement)',
      'Subgrade CBR & Compaction Investigation',
      'Concrete Mix Batch Verification',
      'Construction Mixing Water Sampling (IS 456)'
    ],
    description: 'Specialized field teams supporting logistics parks, heavy manufacturing plants, and NHAI highway widening tenders.',
    dispatchTime: 'Same-day Field Deployment'
  },
  {
    id: 'node-udhampur',
    name: 'Udhampur & Chenab Valley Mountain Unit',
    type: 'Hill Slope Stability & Rock Core Drilling',
    district: 'Udhampur, Reasi & Ramban',
    coordinates: { x: 48, y: 45 },
    status: 'High-Terrain Exploration Crew',
    capabilities: [
      'Rock Core Recovery & RQD Logging',
      'Mountain Slope Stability Assessment',
      'Tunnel Subgrade & Portal Geotechnical Analysis',
      'Hill Cutting Bearing Feasibility'
    ],
    description: 'Engineered for steep mountainous terrain, highway cutting stabilization, and railway infrastructure geotechnical surveys.',
    dispatchTime: '12 to 24 Hours Mobilization'
  },
  {
    id: 'node-kashmir',
    name: 'Kashmir Valley Horticulture & Agronomy Division',
    type: 'Agricultural Fertility & Soil Health Unit',
    district: 'Srinagar, Baramulla, Anantnag & Pulwama',
    coordinates: { x: 32, y: 28 },
    status: 'Agronomy Testing & Field Surveys',
    capabilities: [
      'Comprehensive Soil NPK & pH Diagnostics',
      'Micronutrient Spectrophotometry (Zn, Fe, Cu, Mn, B)',
      'Orchard Organic Carbon & Salinity Mapping',
      'Corrective Fertilizer Advisory'
    ],
    description: 'Serving high-density apple orchards, saffron fields, and commercial walnut plantations with customized soil diagnostics.',
    dispatchTime: 'Scheduled Regional Courier Pickup'
  },
  {
    id: 'node-ladakh',
    name: 'Ladakh High-Altitude Geotechnical Unit',
    type: 'Sub-Zero & Seismic Microzonation Unit',
    district: 'Leh & Kargil (UT of Ladakh)',
    coordinates: { x: 68, y: 20 },
    status: 'Specialized Harsh Terrain Deployment',
    capabilities: [
      'Permafrost & Subzero Soil Behavior Assessment',
      'High-Altitude Foundation Bearing Evaluation',
      'Seismic Hazard Microzonation',
      'Gravel-Cobble Refusal Drilling'
    ],
    description: 'Equipped with cold-weather hydraulic rigs and specialized tooling for extreme elevations across the Ladakh plateau.',
    dispatchTime: 'By Prior Project Appointment'
  }
];

export const CitadelMap: React.FC = () => {
  const [activeNodeId, setActiveNodeId] = useState<string>('hq-bari');
  const activeNode = NETWORK_NODES.find(n => n.id === activeNodeId) || NETWORK_NODES[0];

  return (
    <section id="map" className="py-24 bg-[#050913] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Citadel Style) */}
        <div className="max-w-3xl mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-bold block">
            04 Regional Network
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.1em] text-white leading-[1.12] citadel-heading">
            Local Expertise Wherever Your Projects Take Place
          </h2>
          <p className="text-slate-400 text-base leading-relaxed font-citadel">
            Headquartered in Bari Brahmana with rapid field testing and core drilling mobilization across Jammu, Kashmir, Ladakh, Punjab, and Himachal Pradesh.
          </p>
        </div>

        {/* 2-Column Map & Node Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Interactive Visual Node Map (7 cols) */}
          <div className="lg:col-span-7">
            <div className="citadel-card p-6 sm:p-8 relative overflow-hidden bg-[#070d18] border border-white/15">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div>
                  <span className="text-xs font-code uppercase text-blue-400 font-bold">
                    Northern India Geotechnical Grid
                  </span>
                  <div className="text-sm font-bold text-white uppercase tracking-wider font-citadel">
                    Select a testing node or deployment unit
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-xs font-code text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Active Deployment</span>
                </div>
              </div>

              {/* Schematic Map Canvas Container */}
              <div className="relative w-full h-[400px] sm:h-[460px] rounded bg-[#03060c] border border-white/10 p-6 flex flex-col justify-between overflow-hidden">
                
                {/* Geometric grid lines */}
                <div className="absolute inset-0 citadel-grid-pattern opacity-40 pointer-events-none" />

                {/* Region labels */}
                <div className="absolute top-4 right-4 text-[11px] font-code text-slate-500 uppercase tracking-widest pointer-events-none">
                  UT OF J&amp;K &bull; LADAKH
                </div>
                <div className="absolute bottom-4 left-4 text-[10px] font-code text-slate-500 pointer-events-none">
                  LAT: 32.7266° N &bull; LON: 74.8570° E
                </div>

                {/* Inter-Node Schematic Vector Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polygon points="25,20 45,15 75,18 85,35 70,55 58,78 35,80 20,60" fill="none" stroke="#2563eb" strokeWidth="0.6" strokeDasharray="2,2" />
                  <line x1="42" y1="65" x2="38" y2="55" stroke="#3b82f6" strokeWidth="0.5" />
                  <line x1="42" y1="65" x2="55" y2="72" stroke="#3b82f6" strokeWidth="0.5" />
                  <line x1="42" y1="65" x2="48" y2="45" stroke="#3b82f6" strokeWidth="0.5" />
                  <line x1="48" y1="45" x2="32" y2="28" stroke="#3b82f6" strokeWidth="0.5" />
                  <line x1="48" y1="45" x2="68" y2="20" stroke="#3b82f6" strokeWidth="0.5" />
                </svg>

                {/* Clickable Map Pins with Staggered Pop and Citadel Double-Ring Ripple */}
                {NETWORK_NODES.map((node, index) => {
                  const isActive = node.id === activeNodeId;
                  return (
                    <motion.button
                      key={node.id}
                      onClick={() => setActiveNodeId(node.id)}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        duration: 0.24, 
                        delay: index * 0.072, // Citadel popStaggerMs: 72ms
                        ease: 'easeOut'
                      }}
                      style={{ left: `${node.coordinates.x}%`, top: `${node.coordinates.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-transform z-20 cursor-pointer ${
                        isActive ? 'scale-125' : 'hover:scale-110'
                      }`}
                    >
                      <div className="relative flex items-center justify-center">
                        
                        {/* Citadel Concentric Double-Ring Ripple Effect (ringCount: 2, ringDurationMs: 1000) */}
                        {isActive && (
                          <>
                            <span className="absolute w-10 h-10 rounded-full border border-blue-400/60 animate-ping" />
                            <span className="absolute w-14 h-14 rounded-full border border-blue-500/30 animate-pulse" />
                          </>
                        )}

                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shadow-lg border transition-all ${
                          isActive 
                            ? 'bg-[#2563eb] border-white text-white shadow-[0_0_15px_rgba(37,99,235,0.8)]' 
                            : node.isHq
                              ? 'bg-blue-900 border-blue-400 text-blue-200'
                              : 'bg-slate-900 border-blue-500/60 text-blue-400 hover:bg-blue-600 hover:text-white'
                        }`}>
                          <MapPin className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <span className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-0.5 rounded text-[10px] font-code whitespace-nowrap tracking-wider font-bold transition-all ${
                        isActive 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'bg-black/80 text-slate-300 group-hover:text-white'
                      }`}>
                        {node.name.split(' ')[0]} {node.isHq ? '(HQ)' : ''}
                      </span>
                    </motion.button>
                  );
                })}

              </div>

              {/* Node Switcher Tabs */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {NETWORK_NODES.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => setActiveNodeId(node.id)}
                    className={`p-2.5 rounded text-left transition-all border text-xs font-citadel ${
                      node.id === activeNodeId
                        ? 'bg-blue-600/30 border-blue-500 text-white font-bold'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <div className="text-[10px] font-code text-blue-400 font-bold truncate">
                      {node.district.split('/')[0]}
                    </div>
                    <div className="truncate font-semibold mt-0.5">
                      {node.name.split(' ')[0]} {node.isHq ? 'HQ' : 'Unit'}
                    </div>
                  </button>
                ))}
              </div>

            </div>
          </div>

          {/* Right Column: Active Node Specifications Card (5 cols) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeNode.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.24 }}
                className="citadel-card p-6 sm:p-8 space-y-6 border border-white/15"
              >
                <div className="pb-4 border-b border-white/10">
                  <span className="text-[10px] font-code uppercase tracking-widest text-blue-400 font-bold block">
                    {activeNode.type}
                  </span>
                  <h3 className="text-xl font-black text-white uppercase tracking-wider mt-1 citadel-heading">
                    {activeNode.name}
                  </h3>
                  <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-2 font-code">
                    <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{activeNode.district}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-citadel">
                  {activeNode.description}
                </p>

                {/* Capabilities List */}
                <div className="space-y-2">
                  <div className="text-[11px] uppercase tracking-wider font-code text-slate-400 font-bold">
                    Field &amp; Lab Capabilities
                  </div>
                  <div className="space-y-1.5">
                    {activeNode.capabilities.map((cap, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300 font-citadel">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mobilization Time Banner */}
                <div className="p-3.5 rounded bg-[#03060c] border border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-citadel">Mobilization SLA:</span>
                  <span className="font-code font-bold text-white bg-blue-600/30 px-2 py-0.5 rounded border border-blue-500/40">
                    {activeNode.dispatchTime}
                  </span>
                </div>

                <div className="pt-2">
                  <a
                    href={`tel:${LAB_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
                    className="w-full citadel-btn-primary flex justify-center text-xs"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Deploy Unit to Your Site</span>
                  </a>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
