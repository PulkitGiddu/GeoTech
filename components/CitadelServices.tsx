'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Layers, 
  Sprout, 
  Building2, 
  Droplet, 
  Clock, 
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { TEST_SERVICES } from '@/lib/data';
import { TestService } from '@/lib/types';

interface CitadelServicesProps {
  onSelectService?: (service: TestService) => void;
  onOpenReportModal?: () => void;
}

export const CitadelServices: React.FC<CitadelServicesProps> = ({ 
  onSelectService,
  onOpenReportModal 
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'geotechnical' | 'agricultural' | 'material' | 'environmental'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = TEST_SERVICES.filter(service => {
    const matchesTab = activeTab === 'all' || service.category === activeTab;
    const matchesSearch = 
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.keyParameters.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'geotechnical':
        return { label: 'Soil & Geotech', color: 'bg-blue-600/20 text-blue-300 border-blue-500/40' };
      case 'agricultural':
        return { label: 'Land & Agriculture', color: 'bg-emerald-600/20 text-emerald-300 border-emerald-500/40' };
      case 'material':
        return { label: 'Construction Materials', color: 'bg-slate-700/40 text-slate-300 border-slate-600' };
      case 'environmental':
        return { label: 'Water & Environment', color: 'bg-teal-600/20 text-teal-300 border-teal-500/40' };
      default:
        return { label: 'General', color: 'bg-white/10 text-white border-white/20' };
    }
  };

  return (
    <section id="services" className="py-24 bg-[#070d18] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-bold block">
              02 Analytical Services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.1em] text-white leading-[1.12] citadel-heading">
              Certified Testing Spectrum
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              Standardized laboratory testing executed on calibrated digital apparatus conforming to Bureau of Indian Standards (BIS) and IRC technical specifications.
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full md:w-80 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search IS Code, test name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded bg-slate-900 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors font-citadel"
            />
          </div>
        </div>

        {/* 3 Core Pillars Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          <div className="citadel-card p-6 space-y-3">
            <div className="w-10 h-10 rounded bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider citadel-heading">1. Soil &amp; Geotechnical Testing</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-citadel">
              Safe Bearing Capacity (SBC), Standard Penetration Test (SPT), California Bearing Ratio (CBR), and Proctor compaction for foundation design.
            </p>
            <div className="text-xs font-code text-blue-300 font-bold">IS: 1892 / IS: 6403 / IS: 2720</div>
          </div>

          <div className="citadel-card p-6 space-y-3">
            <div className="w-10 h-10 rounded bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold">
              <Sprout className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider citadel-heading">2. Land &amp; Agricultural Evaluation</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-citadel">
              Comprehensive agricultural soil fertility, NPK nutrient assay, micronutrient mapping, and organic carbon tests for crops and commercial apple orchards.
            </p>
            <div className="text-xs font-code text-emerald-300 font-bold">ICAR / AOAC Tested</div>
          </div>

          <div className="citadel-card p-6 space-y-3">
            <div className="w-10 h-10 rounded bg-slate-700/40 border border-slate-600 text-slate-200 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider citadel-heading">3. Construction Material Testing</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-citadel">
              Subsoil strata demarcation, borehole core recovery, concrete cube compressive strength, rebar tensile tests, and construction water purity.
            </p>
            <div className="text-xs font-code text-slate-300 font-bold">IS: 456 / IS: 516 / IS: 1786</div>
          </div>

        </div>

        {/* Tab Filters */}
        <div className="flex overflow-x-auto pb-4 gap-2 mb-8 no-scrollbar">
          {[
            { id: 'all', label: 'All Services (12)' },
            { id: 'geotechnical', label: 'Soil & Geotechnical (5)' },
            { id: 'agricultural', label: 'Agricultural Soil & Nutrients (2)' },
            { id: 'material', label: 'Concrete & Steel (3)' },
            { id: 'environmental', label: 'Water & Environment (2)' },
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded text-xs uppercase tracking-wider font-bold whitespace-nowrap transition-all font-citadel ${
                  isActive
                    ? 'bg-[#2563eb] text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => {
            const badge = getCategoryBadge(service.category);
            return (
              <div
                key={service.id}
                className="citadel-card p-6 flex flex-col justify-between group"
              >
                <div>
                  {/* Category & Standard Code */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${badge.color} font-code`}>
                      {badge.label}
                    </span>
                    <span className="font-code text-xs text-blue-400 font-bold">
                      {service.code}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors leading-snug font-citadel">
                    {service.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed font-citadel">
                    {service.description}
                  </p>

                  {/* Key Parameters */}
                  <div className="mt-4 pt-3 border-t border-white/10">
                    <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-2 font-bold">
                      Key Analytes Tested
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {service.keyParameters.map((param, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] bg-white/5 text-slate-300 px-2 py-0.5 rounded border border-white/10 font-code"
                        >
                          {param}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Sample Specifications & Turnaround */}
                  <div className="mt-4 space-y-1.5 text-xs text-slate-300 bg-black/30 p-3 rounded border border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Turnaround:</span>
                      <span className="text-white font-code font-bold flex items-center gap-1">
                        <Clock className="w-3 h-3 text-blue-400" />
                        {service.turnaroundDays}
                      </span>
                    </div>
                    <div className="text-[11px]">
                      <span className="text-slate-400">Sample Spec: </span>
                      {service.sampleRequired}
                    </div>
                  </div>
                </div>

                {/* Card Bottom: Starting Price & Jump to Costing */}
                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between">
                  <div className="text-xs">
                    <span className="text-slate-400">Unit base fee: </span>
                    <span className="font-code text-sm font-bold text-white">
                      ₹{service.basePriceEstimate.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <a
                    href="#costing"
                    className="text-xs font-bold uppercase tracking-wider text-blue-400 hover:text-blue-300 flex items-center space-x-1 group/btn font-citadel"
                  >
                    <span>View Rate</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
