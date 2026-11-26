'use client';

import React from 'react';

export const CitadelMarquee: React.FC = () => {
  const items = [
    'BUREAU OF INDIAN STANDARDS (BIS)',
    'NABL ISO/IEC 17025 ACCREDITATION BENCHMARKS',
    'IS: 1892 SUBSURFACE INVESTIGATION',
    'IS: 6403 SAFE BEARING CAPACITY (SBC)',
    'IS: 2131 STANDARD PENETRATION TEST (SPT)',
    'IS: 2720 SOIL LABORATORY TESTING (PARTS 1-40)',
    'IS: 456 & IS: 516 CONCRETE SPECIFICATIONS',
    'IS: 1786 TMT STEEL REBAR TENSILE DUCTILITY',
    'IS: 10500 WATER POTABILITY STANDARDS',
    'CPWD & NHAI SPECIFICATIONS CONFORMANCE',
    'IRC: 75 HIGHWAY SUBGRADE EVALUATION',
    'ICAR AGRICULTURAL NUTRIENT & PH PROTOCOLS'
  ];

  return (
    <div className="border-y border-white/10 bg-[#050913] py-4 overflow-hidden relative select-none">
      {/* Edge gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#050913] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#050913] to-transparent z-10 pointer-events-none"></div>

      <div className="animate-citadel-marquee flex items-center space-x-8 text-xs font-bold tracking-[0.18em] text-slate-300 font-code">
        {/* Repeating 2x for seamless loop */}
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-6 whitespace-nowrap">
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
          </div>
        ))}
      </div>
    </div>
  );
};
