'use client';

import React from 'react';
import { 
  Award, 
  ShieldCheck, 
  GraduationCap, 
  FileCheck2, 
  Mail, 
  Linkedin 
} from 'lucide-react';

interface Leader {
  name: string;
  role: string;
  credentials: string;
  experience: string;
  discipline: string;
  bio: string;
}

const LEADERS: Leader[] = [
  {
    name: 'Er. S. K. Sharma',
    role: 'Chief Geotechnical Consultant & Director',
    credentials: 'M.Tech (Geotechnical Engineering), FIE, Chartered Engineer',
    experience: '24+ Years Field & Laboratory Leadership',
    discipline: 'Subsoil Bearing Capacity & Foundation Dynamics',
    bio: 'Oversees Safe Bearing Capacity calculations, Triaxial shear parameters, and high-rise foundation recommendations across Jammu & Kashmir and Northern states.'
  },
  {
    name: 'Dr. P. R. Verma',
    role: 'Head of Civil Materials & Testing Laboratory',
    credentials: 'Ph.D. (Structural Materials), M.E. (Structures)',
    experience: '19+ Years Advanced Materials Research',
    discipline: 'Concrete Technology, TMT Rebar & Aggregates',
    bio: 'Leads our 2000 kN CTM and 1000 kN UTM testing divisions, ensuring absolute compliance with IS 516, IS 1199, and IS 1786 specifications.'
  },
  {
    name: 'Er. A. K. Choudhary',
    role: 'Director of Field Exploration & Core Drilling',
    credentials: 'B.Tech (Civil Engineering), M.S. (Ground Engineering)',
    experience: '16+ Years In-Situ Exploration',
    discipline: 'Deep Borehole SPT, RQD & Field Instrumentation',
    bio: 'Commands our fleet of hydraulic rotary rigs and mobile sampling crews mobilized across mountain passes, river crossings, and industrial corridors.'
  },
  {
    name: 'Dr. Neha Dhar',
    role: 'Principal Analytical Chemist & Agronomist',
    credentials: 'Ph.D. (Soil Science & Agricultural Chemistry), M.Sc.',
    experience: '14+ Years Soil Diagnostics',
    discipline: 'Spectrophotometry, Micronutrients & Water Purity',
    bio: 'Directs atomic absorption spectrophotometry (AAS), NPK nutrient profiling, and IS 456 construction mixing water chemical safety verification.'
  }
];

export const CitadelLeadership: React.FC = () => {
  return (
    <section id="leadership" className="py-24 bg-[#0a1220] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Citadel Style) */}
        <div className="max-w-3xl mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-bold block">
            05 Technical Directorate
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.1em] text-white leading-[1.12] citadel-heading">
            Meet the Leadership
          </h2>
          <p className="text-slate-400 text-base leading-relaxed font-citadel">
            Guided by veteran geotechnical specialists, certified structural materials engineers, and analytical chemists dedicated to tamper-proof technical rigor.
          </p>
        </div>

        {/* Leadership 4-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEADERS.map((leader, idx) => (
            <div
              key={idx}
              className="citadel-card p-6 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded bg-[#1e3a8a]/40 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold font-code">
                    0{idx + 1}
                  </div>
                  <span className="text-[10px] font-code font-bold uppercase tracking-wider text-slate-400 bg-white/5 px-2 py-0.5 rounded">
                    {leader.discipline.split('&')[0]}
                  </span>
                </div>

                {/* Name & Role */}
                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-wider citadel-heading group-hover:text-blue-300 transition-colors">
                    {leader.name}
                  </h3>
                  <div className="text-xs font-bold text-blue-400 font-citadel mt-1">
                    {leader.role}
                  </div>
                </div>

                {/* Credentials */}
                <div className="p-3 rounded bg-[#070d18] border border-white/10 text-xs text-slate-300 font-code space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase">Qualifications</div>
                  <div className="font-semibold">{leader.credentials}</div>
                </div>

                {/* Bio */}
                <p className="text-xs text-slate-400 leading-relaxed font-citadel">
                  {leader.bio}
                </p>
              </div>

              {/* Bottom Experience Badge */}
              <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between text-xs text-slate-400 font-code">
                <span>Experience:</span>
                <span className="text-white font-bold">{leader.experience.split(' ')[0]}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
