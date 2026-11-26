'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Phone, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Menu, 
  X, 
  ArrowRight,
  FlaskConical,
  FileCheck2
} from 'lucide-react';
import { LAB_DETAILS } from '@/lib/data';

interface CitadelHeaderProps {
  onOpenEstimator?: () => void;
  onOpenReportModal?: () => void;
  onOpenContactModal?: () => void;
}

export const CitadelHeader: React.FC<CitadelHeaderProps> = ({ 
  onOpenEstimator, 
  onOpenReportModal,
  onOpenContactModal 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Banner Notice (Citadel Style) */}
      <div className="bg-[#050913] text-slate-300 text-[11px] py-2 px-4 hidden md:block border-b border-white/10 uppercase tracking-widest font-citadel">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-2 font-semibold text-white">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>Lab Hours: Mon – Sat 9:00 AM – 5:30 PM</span>
            </span>
            <span className="flex items-center space-x-1.5 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>SIDCO Complex, Bari Brahmana, Jammu</span>
            </span>
            <span className="flex items-center space-x-1.5 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>NABL (ISO/IEC 17025) &amp; BIS Standards</span>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1.5 bg-white/5 text-white px-2.5 py-0.5 rounded border border-white/10 font-bold">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>5.0 (14 Ratings on Justdial)</span>
            </div>
            <a 
              href={`tel:${LAB_DETAILS.phone.replace(/[^0-9+]/g, '')}`} 
              className="text-white hover:text-blue-400 font-bold flex items-center space-x-1.5 transition-colors font-code"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>{LAB_DETAILS.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar (Citadel Glass Architectural Style) */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#050913]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3' 
          : 'bg-[#070d18]/90 backdrop-blur-sm border-b border-white/10 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Name */}
            <Link href="/" className="flex items-center space-x-3.5 group">
              <div className="w-10 h-10 rounded bg-[#1e3a8a] border border-blue-400/40 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <FlaskConical className="w-5 h-5 text-blue-300" />
              </div>
              <div>
                <div className="font-extrabold text-base sm:text-lg tracking-[0.14em] text-white flex items-center gap-2 citadel-heading">
                  <span>GEOTECH</span>
                  <span className="text-[10px] uppercase px-1.5 py-0.5 bg-blue-600/30 text-blue-300 border border-blue-500/40 rounded font-code font-bold">
                    LAB PVT LTD
                  </span>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 hidden sm:block font-citadel">
                  Analytical Testing Laboratory • Bari Brahmana, Jammu
                </p>
              </div>
            </Link>

            {/* Desktop Navigation Links (Citadel Uppercase Style) */}
            <nav className="hidden xl:flex items-center space-x-7 text-xs font-bold text-slate-300 tracking-[0.12em] citadel-heading">
              <a href="#about" className="hover:text-blue-400 transition-colors">
                About
              </a>
              <a href="#services" className="hover:text-blue-400 transition-colors">
                Services
              </a>
              <a href="#case-studies" className="hover:text-blue-400 transition-colors">
                Case Studies
              </a>
              <a href="#network" className="hover:text-blue-400 transition-colors">
                Regional Map
              </a>
              <a href="#costing" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                <span>Costing</span>
                <span className="px-1.5 py-0.2 text-[9px] bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded font-code">
                  Estimator
                </span>
              </a>
              <a href="#leadership" className="hover:text-blue-400 transition-colors">
                Leadership
              </a>
              <a href="#location" className="hover:text-blue-400 transition-colors">
                Facility &amp; Hours
              </a>
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden sm:flex items-center space-x-3">
              {onOpenReportModal && (
                <button
                  onClick={onOpenReportModal}
                  className="citadel-btn-secondary text-[11px] py-2 px-3.5"
                >
                  <FileCheck2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Specimen Report</span>
                </button>
              )}

              <button
                onClick={onOpenContactModal}
                className="citadel-btn-primary text-[11px] py-2 px-4 group"
              >
                <span>Request Testing</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex xl:hidden items-center space-x-2">
              <button
                onClick={onOpenContactModal}
                className="px-3 py-1.5 text-xs font-bold rounded bg-[#2563eb] text-white sm:hidden uppercase tracking-wider"
              >
                Book
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded bg-slate-800 text-white border border-white/10"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#050913] border-b border-white/10 px-4 pt-3 pb-6 mt-3 space-y-3 animate-in fade-in duration-200 citadel-heading text-xs">
            <div className="flex flex-col space-y-2 font-bold tracking-wider text-slate-200">
              <a 
                href="#about" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-slate-800"
              >
                About The Laboratory
              </a>
              <a 
                href="#services" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-slate-800"
              >
                Testing Services
              </a>
              <a 
                href="#case-studies" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-slate-800"
              >
                Case Studies &amp; Reports
              </a>
              <a 
                href="#network" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-slate-800"
              >
                Regional Coverage Map
              </a>
              <a 
                href="#costing" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-slate-800 flex items-center justify-between"
              >
                <span>Costing &amp; Estimator</span>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded font-code">Live</span>
              </a>
              <a 
                href="#leadership" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-slate-800"
              >
                Technical Directorate
              </a>
              <a 
                href="#location" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-slate-800"
              >
                Facility Location &amp; Hours
              </a>
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2">
              {onOpenReportModal && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenReportModal();
                  }}
                  className="w-full py-2.5 px-3 rounded bg-slate-800 text-white flex items-center justify-center space-x-2 border border-white/10"
                >
                  <FileCheck2 className="w-4 h-4 text-blue-400" />
                  <span>Inspect Specimen Report</span>
                </button>
              )}

              <a
                href={`tel:${LAB_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
                className="w-full py-2.5 px-3 rounded bg-[#2563eb] text-white flex items-center justify-center space-x-2 font-bold"
              >
                <Phone className="w-4 h-4" />
                <span>Call Desk: {LAB_DETAILS.phone}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
