'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Send, 
  CheckCircle, 
  Phone, 
  Mail, 
  Building2, 
  MapPin,
  CalendarCheck,
  ShieldCheck,
  FlaskConical
} from 'lucide-react';
import { LAB_DETAILS } from '@/lib/data';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceCategory: 'geotechnical',
    location: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppDirect = () => {
    const text = `Hello Geotech International Analytical Lab,\nName: ${formData.name || 'Client'}\nContact: ${formData.phone || 'Pending'}\nService Needed: ${formData.serviceCategory}\nProject Location: ${formData.location || 'Jammu'}\nNotes: ${formData.notes || 'Interested in laboratory testing services'}`;
    const url = `https://wa.me/919419182345?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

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

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#080f1d] border border-white/20 rounded-xl shadow-2xl overflow-hidden my-auto z-10 text-white"
          >
            {/* Header */}
            <div className="bg-[#050913] border-b border-white/10 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-600/30 rounded border border-blue-500/40 text-blue-300">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white citadel-heading uppercase tracking-wider">
                    Book Testing or On-Site Boring
                  </h3>
                  <p className="text-xs text-slate-400 font-code">
                    Geotech International Analytical Lab Pvt Ltd
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 font-citadel">
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-black text-white citadel-heading uppercase tracking-wide">
                    Request Received
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Our technical desk at Bari Brahmana has registered your project requirements. A testing coordinator will contact you promptly.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      onClick={handleWhatsAppDirect}
                      className="citadel-btn-primary"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Confirm on WhatsApp Now</span>
                    </button>
                    <button
                      onClick={onClose}
                      className="citadel-btn-secondary"
                    >
                      <span>Close Window</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider font-code mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Er. Rajesh Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded bg-[#050913] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors font-citadel text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider font-code mb-1">
                        Phone / Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 94191 82345"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded bg-[#050913] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors font-citadel text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider font-code mb-1">
                        Testing Category
                      </label>
                      <select
                        value={formData.serviceCategory}
                        onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded bg-[#050913] border border-white/15 text-white focus:outline-none focus:border-blue-500 transition-colors font-citadel text-xs sm:text-sm"
                      >
                        <option value="geotechnical" className="bg-[#080f1d] text-white">Soil Investigation / Safe Bearing Capacity</option>
                        <option value="agricultural" className="bg-[#080f1d] text-white">Agricultural Soil Health &amp; NPK</option>
                        <option value="material" className="bg-[#080f1d] text-white">Concrete Cube &amp; Rebar Steel Testing</option>
                        <option value="environmental" className="bg-[#080f1d] text-white">Water Quality &amp; Potability (IS 456 / IS 10500)</option>
                        <option value="field-drilling" className="bg-[#080f1d] text-white">On-Site Borehole SPT Core Drilling</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider font-code mb-1">
                        Site Location in J&amp;K
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Bari Brahmana, Samba, Jammu"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded bg-[#050913] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors font-citadel text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider font-code mb-1">
                      Testing Scope or Site Details
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Specify borehole depth, structure details (e.g. G+4 building, bridge, orchard acreage)..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded bg-[#050913] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors font-citadel text-xs sm:text-sm"
                    />
                  </div>

                  <div className="p-3 bg-[#050913] rounded border border-white/10 text-xs text-slate-300 flex items-center space-x-2 font-code">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>NABL &amp; BIS conforming protocols. Certified PDF &amp; stamped hardcopy.</span>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="citadel-btn-primary w-full sm:w-1/2 flex justify-center py-3"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="citadel-btn-secondary w-full sm:w-1/2 flex justify-center py-3 border-emerald-500/40 text-emerald-300 hover:bg-emerald-950/40"
                    >
                      <Phone className="w-4 h-4 text-emerald-400" />
                      <span>WhatsApp Directly</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
