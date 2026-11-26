'use client';

import React from 'react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Navigation, 
  Truck, 
  Building,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { LAB_DETAILS } from '@/lib/data';

export const LocationHours: React.FC = () => {
  const schedule = [
    { day: 'Monday', hours: '9:00 AM – 5:30 PM', status: 'Full Operations' },
    { day: 'Tuesday', hours: '9:00 AM – 5:30 PM', status: 'Full Operations' },
    { day: 'Wednesday', hours: '9:00 AM – 5:30 PM', status: 'Full Operations' },
    { day: 'Thursday', hours: '9:00 AM – 5:30 PM', status: 'Full Operations' },
    { day: 'Friday', hours: '9:00 AM – 5:30 PM', status: 'Full Operations' },
    { day: 'Saturday', hours: '9:00 AM – 5:30 PM', status: 'Full Operations' },
    { day: 'Sunday', hours: '5:30 AM – 12:00 PM', status: 'Emergency On-Call' },
  ];

  return (
    <section id="location" className="py-24 bg-[#070d18] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Citadel Style) */}
        <div className="max-w-3xl mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-bold block">
            07 Facility Location &amp; Schedule
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.1em] text-white leading-[1.12] citadel-heading">
            Bari Brahmana Laboratory &amp; Intake Desk
          </h2>
          <p className="text-slate-400 text-base leading-relaxed font-citadel">
            Strategically located in the SIDCO Industrial Complex, Bari Brahmana for swift sample intake across Jammu, Samba, Kathua, Udhampur, and Northern India corridors.
          </p>
        </div>

        {/* Location & Hours Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Address, Map Card & Courier Logistics (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Primary Address Card */}
            <div className="citadel-card p-6 sm:p-8 space-y-5 border border-white/15">
              <div className="flex items-start justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-code text-blue-400 uppercase tracking-widest font-bold">
                    Physical Facility Address
                  </span>
                  <h3 className="text-lg font-black text-white uppercase tracking-wider mt-1 citadel-heading">
                    Geotech International Analytical Lab Pvt Ltd
                  </h3>
                </div>
                <div className="w-10 h-10 rounded bg-[#1e3a8a]/40 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Building className="w-5 h-5" />
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm text-slate-300">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div className="space-y-1 font-citadel">
                  <p className="font-bold text-white text-base">{LAB_DETAILS.address}</p>
                  <p className="text-xs text-slate-400">
                    Landmark: Near 2nd Rotary, Export Promotion Industrial Park (EPIP), SIDCO Complex, Bari Brahmana.
                  </p>
                </div>
              </div>

              {/* Direct Directions & Contact Action */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href="https://maps.google.com/?q=Geotech+International+Analytical+Lab+Bari+Brahmana+Jammu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="citadel-btn-primary"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`tel:${LAB_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
                  className="citadel-btn-secondary"
                >
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span>Call Reception Desk</span>
                </a>
              </div>
            </div>

            {/* Courier & Dispatch Guide */}
            <div className="p-6 rounded bg-[#0a1424] border border-white/10 space-y-3 font-citadel">
              <div className="flex items-center space-x-2 text-sm font-bold text-white">
                <Truck className="w-4 h-4 text-blue-400" />
                <span className="citadel-heading uppercase tracking-wider text-xs">Sample Courier &amp; Drop-Off Instructions</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
                <li>
                  <strong className="text-white">Core &amp; Disturbed Soil:</strong> Pack in double-layer polyethylene bags, labeled with Borehole #, Site Name, and Sampling Depth.
                </li>
                <li>
                  <strong className="text-white">Concrete Cubes:</strong> Specify casting date, grade (e.g. M25), and target testing age (7, 14, or 28 Days).
                </li>
                <li>
                  <strong className="text-white">Water Samples:</strong> Deliver in clean, unreactive plastic or glass containers (minimum 2.0 Litres).
                </li>
                <li>
                  Deliveries via DTDC, Blue Dart, or project site vehicles can be consigned directly to the Bari Brahmana central intake desk.
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column: Schedule & Operating Hours Table (5 cols) */}
          <div className="lg:col-span-5">
            <div className="citadel-card p-6 sm:p-8 space-y-5 border border-white/15">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center space-x-2.5">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <h3 className="text-base font-black text-white uppercase tracking-wider citadel-heading">
                    Operating Schedule
                  </h3>
                </div>
                <span className="text-[10px] font-code px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded font-bold uppercase">
                  Open Mon–Sat
                </span>
              </div>

              {/* Weekly Schedule Table */}
              <div className="divide-y divide-white/5 text-xs font-citadel">
                {schedule.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between">
                    <span className="font-semibold text-slate-300">{item.day}</span>
                    <div className="text-right">
                      <span className="font-code font-bold text-white block">{item.hours}</span>
                      <span className="text-[10px] font-code text-slate-500">{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-[#050913] rounded border border-white/10 text-xs text-slate-300 space-y-1 font-citadel">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>On-Site Core Drilling Mobilization</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Mobile hydraulic rotary rigs, SPT testing crews, and emergency technicians can be dispatched by appointment across J&amp;K, Himachal, and Ladakh.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
