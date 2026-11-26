'use client';

import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Check, 
  Clock, 
  Send, 
  RotateCcw,
  PackageCheck,
  Tag,
  ArrowRight
} from 'lucide-react';
import { TEST_SERVICES, LAB_DETAILS } from '@/lib/data';

interface CitadelCostingProps {
  onBookTest?: (details: string) => void;
}

export const CitadelCosting: React.FC<CitadelCostingProps> = ({ onBookTest }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'geotechnical' | 'agricultural' | 'environmental' | 'material'>('all');
  const [selectedTestIds, setSelectedTestIds] = useState<string[]>(['sbc-geotech', 'spt-boring']);
  const [sampleCount, setSampleCount] = useState<number>(2);
  const [isExpress, setIsExpress] = useState<boolean>(false);

  // Filter test options by category
  const availableTests = useMemo(() => {
    if (selectedCategory === 'all') return TEST_SERVICES;
    return TEST_SERVICES.filter(t => t.category === selectedCategory);
  }, [selectedCategory]);

  const toggleTest = (id: string) => {
    if (selectedTestIds.includes(id)) {
      if (selectedTestIds.length > 1) {
        setSelectedTestIds(selectedTestIds.filter(item => item !== id));
      }
    } else {
      setSelectedTestIds([...selectedTestIds, id]);
    }
  };

  const selectedTests = useMemo(() => {
    return TEST_SERVICES.filter(t => selectedTestIds.includes(t.id));
  }, [selectedTestIds]);

  // Pricing calculations
  const baseSubtotal = useMemo(() => {
    const sum = selectedTests.reduce((acc, t) => acc + t.basePriceEstimate, 0);
    return sum * sampleCount;
  }, [selectedTests, sampleCount]);

  const expressMultiplier = isExpress ? 1.25 : 1.0;
  const estimatedTotal = Math.round(baseSubtotal * expressMultiplier);

  const turnaroundTime = isExpress 
    ? '24–48 Hours (Express Fast-Track Schedule)' 
    : '4–6 Working Days (Standard Lab Schedule)';

  const handleShareQuote = () => {
    const testList = selectedTests.map(t => `• ${t.name} (${t.code})`).join('\n');
    const message = `Hello Geotech International Analytical Lab,\nI would like to request an official quote for:\n${testList}\nNumber of Samples/Boreholes: ${sampleCount}\nProcessing Speed: ${isExpress ? 'Express 48h Fast-Track' : 'Standard'}\nEstimated Budget: ₹${estimatedTotal.toLocaleString('en-IN')}\nPlease advise on sample drop-off / site collection schedule in Jammu.`;
    
    const whatsappUrl = `https://wa.me/919419182345?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="costing" className="py-24 bg-[#070d18] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-bold block">
            06 Transparent Rate Schedule
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.1em] text-white leading-[1.12] citadel-heading">
            Testing Costing &amp; Estimator
          </h2>
          <p className="text-slate-400 text-base leading-relaxed font-citadel">
            Institutional fee transparency with zero hidden surcharges. Review standard unit fees below or calculate an instant custom estimate for your project volume.
          </p>
        </div>

        {/* 4 Popular Pricing Benchmark Cards (Citadel Style) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          
          <div className="citadel-card p-5 space-y-2">
            <div className="text-xs font-code text-slate-400 font-semibold">IS: 516 / IS: 1199</div>
            <div className="text-sm font-bold text-white uppercase tracking-wider citadel-heading">Concrete Cube Crushing</div>
            <div className="text-4xl font-normal text-white font-bebas">₹900 <span className="text-xs font-citadel text-slate-400 font-normal">/ set of 3</span></div>
            <p className="text-xs text-slate-400 font-citadel">Compressive strength at 7, 14, or 28 days curing age.</p>
          </div>

          <div className="citadel-card p-5 space-y-2">
            <div className="text-xs font-code text-slate-400 font-semibold">ICAR / AOAC Spec</div>
            <div className="text-sm font-bold text-white uppercase tracking-wider citadel-heading">Agricultural Soil NPK</div>
            <div className="text-4xl font-normal text-emerald-400 font-bebas">₹1,400 <span className="text-xs font-citadel text-slate-400 font-normal">/ sample</span></div>
            <p className="text-xs text-slate-400 font-citadel">Nitrogen, Phosphorus, Potash, pH, EC, and Organic Carbon.</p>
          </div>

          <div className="citadel-card p-5 space-y-2">
            <div className="text-xs font-code text-slate-400 font-semibold">IS: 456 / IS: 3025</div>
            <div className="text-sm font-bold text-white uppercase tracking-wider citadel-heading">Construction Mixing Water</div>
            <div className="text-4xl font-normal text-blue-400 font-bebas">₹1,600 <span className="text-xs font-citadel text-slate-400 font-normal">/ test</span></div>
            <p className="text-xs text-slate-400 font-citadel">TDS, chlorides, sulphates, pH, and organic impurity checks.</p>
          </div>

          <div className="citadel-card p-5 space-y-2">
            <div className="text-xs font-code text-slate-400 font-semibold">IS: 1892 / IS: 6403</div>
            <div className="text-sm font-bold text-white uppercase tracking-wider citadel-heading">Safe Bearing Capacity (SBC)</div>
            <div className="text-4xl font-normal text-white font-bebas">₹6,500 <span className="text-xs font-citadel text-slate-400 font-normal">/ stratum</span></div>
            <p className="text-xs text-slate-400 font-citadel">Triaxial shear parameters &amp; settlement calculations.</p>
          </div>

        </div>

        {/* Estimator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Test Selector Controls (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 pb-1">
              {[
                { id: 'all', label: 'All Services' },
                { id: 'geotechnical', label: 'Soil & Geotech' },
                { id: 'agricultural', label: 'Agri & Soil Health' },
                { id: 'material', label: 'Concrete & Steel' },
                { id: 'environmental', label: 'Water & Environment' },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`px-3 py-1.5 rounded text-xs uppercase tracking-wider font-bold transition-all font-citadel ${
                    selectedCategory === cat.id
                      ? 'bg-[#2563eb] text-white'
                      : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Test Selection Checkbox Cards */}
            <div className="space-y-2.5 max-h-[440px] overflow-y-auto pr-2 custom-scrollbar">
              {availableTests.map(test => {
                const isSelected = selectedTestIds.includes(test.id);
                return (
                  <div
                    key={test.id}
                    onClick={() => toggleTest(test.id)}
                    className={`p-4 rounded border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-blue-900/20 border-blue-500 shadow-md'
                        : 'bg-slate-900/60 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start space-x-3">
                        <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors ${
                          isSelected ? 'bg-[#2563eb] text-white' : 'border border-white/20 bg-slate-800'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white flex items-center gap-2 font-citadel">
                            <span>{test.name}</span>
                            {test.popular && (
                              <span className="text-[10px] bg-blue-500/20 text-blue-300 border border-blue-500/40 px-2 py-0.2 rounded font-code font-bold">
                                High Demand
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-code">
                            <span className="text-blue-400 font-bold">{test.code}</span>
                            <span>•</span>
                            <span>Standard: {test.turnaroundDays}</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 font-citadel">
                            {test.description}
                          </p>
                        </div>
                      </div>
                      
                      <div className="text-right shrink-0">
                        <div className="text-xs font-code font-bold text-white">
                          ₹{test.basePriceEstimate.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[10px] text-slate-500 font-code">per unit</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Volume & Turnaround Speed Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded bg-slate-900/90 border border-white/10">
              
              {/* Sample/Borehole Quantity */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white uppercase tracking-wider font-citadel flex justify-between">
                  <span>Number of Samples / Boreholes</span>
                  <span className="font-code text-blue-400 font-bold">{sampleCount} Units</span>
                </label>
                <div className="flex items-center space-x-3">
                  <input
                    type="range"
                    min="1"
                    max="15"
                    value={sampleCount}
                    onChange={(e) => setSampleCount(parseInt(e.target.value))}
                    className="w-full accent-blue-500 bg-slate-800 rounded cursor-pointer h-2"
                  />
                </div>
                <div className="text-[10px] text-slate-400 font-code flex justify-between">
                  <span>1 Unit</span>
                  <span>5 Units (Standard)</span>
                  <span>15 Units (Major Site)</span>
                </div>
              </div>

              {/* Fast Track Option */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white uppercase tracking-wider font-citadel">
                  Processing Priority
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setIsExpress(false)}
                    className={`py-2 px-3 rounded text-xs font-semibold uppercase tracking-wider border text-center transition-all font-citadel ${
                      !isExpress
                        ? 'bg-[#1e3a8a] text-white border-blue-500'
                        : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    Standard (3–5d)
                  </button>
                  <button
                    onClick={() => setIsExpress(true)}
                    className={`py-2 px-3 rounded text-xs font-semibold uppercase tracking-wider border text-center transition-all font-citadel ${
                      isExpress
                        ? 'bg-blue-600 border-blue-400 text-white font-bold shadow-md'
                        : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    ⚡ Fast-Track (48h)
                  </button>
                </div>
                <div className="text-[11px] text-slate-400 font-citadel">
                  {isExpress ? '+25% surcharge for 48h emergency dispatch' : 'Standard lab queue timeline'}
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Live Calculated Estimate Summary Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="citadel-card p-6 sm:p-7 space-y-6 sticky top-24 border border-white/15">
              
              <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
                <div>
                  <h3 className="text-base font-black text-white uppercase tracking-wider citadel-heading">
                    Estimate Summary
                  </h3>
                  <p className="text-xs text-slate-400 font-code">Bari Brahmana Analytical Desk</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedTestIds(['sbc-geotech', 'spt-boring']);
                    setSampleCount(1);
                    setIsExpress(false);
                  }}
                  className="text-slate-400 hover:text-white p-1"
                  title="Reset Selection"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Selected Tests List */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-white uppercase tracking-wider font-citadel flex justify-between">
                  <span>Selected Protocols ({selectedTests.length}):</span>
                  <span className="text-slate-400 font-code">Qty: {sampleCount}</span>
                </div>
                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {selectedTests.map(t => (
                    <div key={t.id} className="flex justify-between items-center text-xs bg-black/40 p-2.5 rounded border border-white/10 font-citadel">
                      <span className="text-slate-200 font-medium truncate max-w-[210px]">{t.name}</span>
                      <span className="text-white font-code text-[11px] font-bold shrink-0">
                        ₹{(t.basePriceEstimate * sampleCount).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Turnaround & Sample Requirements */}
              <div className="p-3.5 bg-black/40 rounded border border-white/10 text-xs space-y-1.5 font-citadel">
                <div className="flex items-center space-x-2 text-white font-bold">
                  <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Turnaround: {turnaroundTime}</span>
                </div>
                <div className="text-[11px] text-slate-400">
                  <span className="text-slate-200 font-medium">Sample Spec: </span>
                  {selectedTests[0]?.sampleRequired || 'Standard core/bagged sample'}
                </div>
              </div>

              {/* Total Calculation Display (Bebas Neue) */}
              <div className="pt-2 border-t border-white/10 space-y-1">
                <div className="flex justify-between text-xs text-slate-400 font-code">
                  <span>Base Testing Fee:</span>
                  <span>₹{baseSubtotal.toLocaleString('en-IN')}</span>
                </div>
                {isExpress && (
                  <div className="flex justify-between text-xs text-blue-300 font-code">
                    <span>Priority Fast-Track (25%):</span>
                    <span>+₹{Math.round(baseSubtotal * 0.25).toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-2">
                  <span className="text-sm font-bold text-white uppercase tracking-wider citadel-heading">Estimated Quote:</span>
                  <div className="text-right">
                    <div className="text-4xl font-normal text-white font-bebas tracking-wide">
                      ₹{estimatedTotal.toLocaleString('en-IN')}*
                    </div>
                    <span className="text-[10px] text-slate-400 font-code block">*Excluding on-site drilling transport</span>
                  </div>
                </div>
              </div>

              {/* Direct Booking & Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={handleShareQuote}
                  className="w-full citadel-btn-primary flex justify-center text-xs py-3"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Estimate to WhatsApp (+91 94191 82345)</span>
                </button>

                <p className="text-[11px] text-center text-slate-400 font-citadel">
                  Bari Brahmana reception intake or on-site drilling dispatch.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
