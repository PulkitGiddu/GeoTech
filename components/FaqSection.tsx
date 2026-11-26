'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  CheckCircle2,
  HelpCircle,
  FileCheck
} from 'lucide-react';
import { FAQS } from '@/lib/data';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#050913] relative border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Citadel Style) */}
        <div className="mb-14 space-y-3 text-center">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 font-bold block">
            08 Technical Clarifications
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.1em] text-white leading-[1.12] citadel-heading">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto font-citadel leading-relaxed">
            Essential protocols regarding sample handling, standard IS specifications, and report certification.
          </p>
        </div>

        {/* Accordion List with Dark Glass Citadel Cards */}
        <div className="space-y-3.5">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`citadel-card border transition-all overflow-hidden ${
                  isOpen 
                    ? 'border-blue-500/50 bg-[#0a1528]' 
                    : 'border-white/10 bg-[#070d18] hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between text-base font-bold text-white transition-colors"
                >
                  <span className="pr-4 font-citadel text-sm sm:text-base leading-snug">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded flex items-center justify-center shrink-0 border transition-all ${
                    isOpen 
                      ? 'bg-blue-600 border-blue-400 text-white rotate-180' 
                      : 'bg-white/5 border-white/10 text-slate-400'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 space-y-3 font-citadel">
                        <p>{faq.answer}</p>
                        <div className="p-3 rounded bg-[#03060c] border border-white/10 flex items-center space-x-2 text-xs text-blue-300 font-code">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Conforms to Bureau of Indian Standards (BIS) &amp; NABL testing protocols</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
