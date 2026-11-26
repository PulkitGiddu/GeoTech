'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  FileCheck2, 
  Printer, 
  ShieldCheck, 
  CheckCircle,
  ExternalLink,
  Phone
} from 'lucide-react';
import { LAB_DETAILS } from '@/lib/data';

interface SampleReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SampleReportModal: React.FC<SampleReportModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050913]/85 backdrop-blur-md"
          />

          {/* Modal Dialog Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl bg-[#080f1d] border border-white/20 rounded-xl shadow-2xl overflow-hidden my-auto z-10 text-white"
          >
            {/* Top Control Bar (Citadel Montserrat Header) */}
            <div className="bg-[#050913] border-b border-white/10 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-600/30 rounded border border-blue-500/40 text-blue-300">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white flex items-center gap-2 citadel-heading uppercase tracking-wider">
                    <span>Certified Geotechnical Specimen Report</span>
                    <span className="text-[10px] font-code px-2 py-0.5 bg-blue-500/20 text-blue-300 border border-blue-500/40 rounded font-bold">
                      AUTHENTIC LAYOUT
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 font-code mt-0.5">
                    Official Test Certificate Preview • Report ID: GIAL/GEO/TR-49
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => window.print()}
                  className="p-2 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors hidden sm:block"
                  title="Print Certificate"
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Report Content Paper */}
            <div className="max-h-[75vh] overflow-y-auto p-4 sm:p-8 bg-[#050913] text-slate-200 space-y-6">
              
              {/* Certificate Inner Frame */}
              <div className="p-6 sm:p-8 bg-[#0a1424] text-slate-200 rounded-lg shadow-sm border border-white/15 space-y-5 font-citadel">
                
                {/* Header / Logo */}
                <div className="border-b border-white/15 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <div className="text-lg sm:text-xl font-black tracking-wider text-white citadel-heading">
                      GEOTECH INTERNATIONAL ANALYTICAL LAB PVT LTD
                    </div>
                    <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mt-0.5 font-code">
                      Soil Testing &amp; Geotechnical Engineering Division
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      6b, 2nd Rotary EPIP, SIDCO Industrial Complex, Bari Brahmana, Jammu - 181133 (J&amp;K)
                    </div>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <div className="text-xs font-code font-bold bg-white/5 px-3 py-1.5 rounded border border-white/10 text-blue-300 inline-block">
                      DOC: GIAL/GEO/TR-49
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1 font-code">
                      Conforms to IS: 1892 &amp; IS: 6403
                    </div>
                  </div>
                </div>

                {/* Test Certificate Metadata Table */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-[#050913] p-4 rounded border border-white/10 font-citadel">
                  <div>
                    <span className="text-slate-500 block font-code text-[11px] uppercase">Client / Agency:</span>
                    <span className="font-bold text-white">Infra Builders Jammu Ltd.</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block font-code text-[11px] uppercase">Project Name:</span>
                    <span className="font-bold text-white">Commercial Complex (G+6)</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block font-code text-[11px] uppercase">Borehole No:</span>
                    <span className="font-bold text-blue-400 font-code">BH-02 (Depth: 12.0m)</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block font-code text-[11px] uppercase">Date of Testing:</span>
                    <span className="font-bold text-white font-code">Nov 2026</span>
                  </div>
                </div>

                {/* Borehole Soil Strata Table */}
                <div>
                  <div className="text-xs font-black uppercase text-white mb-2.5 font-code tracking-wider text-blue-400">
                    1. Subsoil Stratification &amp; Field SPT (Standard Penetration Test)
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border border-white/10">
                      <thead className="bg-[#050913] text-slate-300 font-semibold border-b border-white/10 font-code">
                        <tr>
                          <th className="p-2.5 border-r border-white/10">Depth (m)</th>
                          <th className="p-2.5 border-r border-white/10">Strata Description</th>
                          <th className="p-2.5 border-r border-white/10">Observed 'N'</th>
                          <th className="p-2.5 border-r border-white/10">Corrected 'N'</th>
                          <th className="p-2.5">Moisture Content</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-slate-300">
                        <tr>
                          <td className="p-2.5 border-r border-white/10 font-code">0.0 – 1.5 m</td>
                          <td className="p-2.5 border-r border-white/10">Filled-up Brown Silty Clay with kankar pebbles</td>
                          <td className="p-2.5 border-r border-white/10 font-code font-bold text-white">8</td>
                          <td className="p-2.5 border-r border-white/10 font-code font-bold text-white">8</td>
                          <td className="p-2.5 font-code">14.2 %</td>
                        </tr>
                        <tr className="bg-white/[0.02]">
                          <td className="p-2.5 border-r border-white/10 font-code">1.5 – 4.5 m</td>
                          <td className="p-2.5 border-r border-white/10">Medium dense yellowish-brown sandy silt (CI-MI)</td>
                          <td className="p-2.5 border-r border-white/10 font-code font-bold text-white">17</td>
                          <td className="p-2.5 border-r border-white/10 font-code font-bold text-white">16</td>
                          <td className="p-2.5 font-code">12.8 %</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 border-r border-white/10 font-code">4.5 – 9.0 m</td>
                          <td className="p-2.5 border-r border-white/10">Dense sand-gravel matrix with hard clay binder</td>
                          <td className="p-2.5 border-r border-white/10 font-code font-bold text-white">29</td>
                          <td className="p-2.5 border-r border-white/10 font-code font-bold text-white">26</td>
                          <td className="p-2.5 font-code">9.5 %</td>
                        </tr>
                        <tr className="bg-white/[0.02]">
                          <td className="p-2.5 border-r border-white/10 font-code">9.0 – 12.0 m</td>
                          <td className="p-2.5 border-r border-white/10">Very dense cobbles / gravelly stratum (Refusal)</td>
                          <td className="p-2.5 border-r border-white/10 font-code font-bold text-emerald-400">&gt; 50</td>
                          <td className="p-2.5 border-r border-white/10 font-code font-bold text-emerald-400">&gt; 50</td>
                          <td className="p-2.5 font-code">6.2 %</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Laboratory Test Results */}
                <div>
                  <div className="text-xs font-black uppercase text-white mb-2.5 font-code tracking-wider text-blue-400">
                    2. Shear &amp; Plasticity Parameters (IS: 2720)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <div className="p-3 bg-[#050913] rounded border border-white/10">
                      <span className="text-slate-500 block text-[10px] font-code uppercase">Cohesion (c)</span>
                      <span className="font-bold text-white font-code text-sm">0.18 kg/cm²</span>
                    </div>
                    <div className="p-3 bg-[#050913] rounded border border-white/10">
                      <span className="text-slate-500 block text-[10px] font-code uppercase">Friction Angle (φ)</span>
                      <span className="font-bold text-white font-code text-sm">29.5°</span>
                    </div>
                    <div className="p-3 bg-[#050913] rounded border border-white/10">
                      <span className="text-slate-500 block text-[10px] font-code uppercase">Liquid Limit (LL)</span>
                      <span className="font-bold text-white font-code text-sm">34.2 %</span>
                    </div>
                    <div className="p-3 bg-[#050913] rounded border border-white/10">
                      <span className="text-slate-500 block text-[10px] font-code uppercase">Plasticity Index (PI)</span>
                      <span className="font-bold text-white font-code text-sm">13.8 %</span>
                    </div>
                  </div>
                </div>

                {/* Final Engineering Recommendation */}
                <div className="p-5 bg-blue-950/40 rounded border border-blue-500/30 space-y-2">
                  <div className="text-xs font-bold text-blue-300 flex items-center space-x-1.5 font-code uppercase">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Final Engineering Recommendation: Safe Bearing Capacity (SBC)</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-citadel">
                    Based on shear failure criteria (IS: 6403-1981) and permissible settlement limitation of 25 mm for isolated/strip footings placed at a minimum depth of <strong className="text-white">2.50 meters</strong> below existing ground level, the recommended <strong className="text-blue-300">Net Safe Bearing Capacity (SBC) is 240 kN/m² (approx 24.4 t/m²)</strong> with a factor of safety of 3.0.
                  </p>
                </div>

                {/* Signature & Stamp Section */}
                <div className="pt-4 border-t border-white/10 flex justify-between items-end text-xs font-citadel">
                  <div>
                    <div className="text-[10px] text-slate-500 font-code uppercase">Tested by: Senior Analyst</div>
                    <div className="text-xs font-bold text-white">Geotech Analytical Team</div>
                  </div>
                  <div className="text-center">
                    <div className="w-24 h-12 border border-dashed border-blue-500/40 rounded flex items-center justify-center text-[10px] text-blue-300 font-code mb-1 bg-blue-950/30">
                      [LAB SEAL]
                    </div>
                    <span className="text-[10px] text-slate-500 font-code">Bari Brahmana Stamp</span>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-slate-500 font-code uppercase">Authorized Signatory:</div>
                    <div className="text-xs font-bold text-white">Chief Geotechnical Engineer</div>
                    <div className="text-[10px] text-blue-400 font-code">M.Tech (Geotech), MIE</div>
                  </div>
                </div>

              </div>

              <div className="text-xs text-slate-400 text-center font-citadel">
                Every analytical report issued by Geotech International Analytical Lab carries an authenticated QR code and physical seal for verification with government and municipal authorities.
              </div>

            </div>

            {/* Modal Bottom Actions */}
            <div className="bg-[#050913] px-6 py-4 border-t border-white/10 flex justify-end space-x-3">
              <button
                onClick={onClose}
                className="citadel-btn-secondary"
              >
                Close Window
              </button>
              <a
                href={`tel:${LAB_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
                className="citadel-btn-primary"
              >
                <Phone className="w-4 h-4" />
                <span>Commission Site Investigation</span>
              </a>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
