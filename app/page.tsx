'use client';

import React, { useState } from 'react';
import { CitadelHeader } from '@/components/CitadelHeader';
import { CitadelHero } from '@/components/CitadelHero';
import { CitadelMarquee } from '@/components/CitadelMarquee';
import { CitadelAbout } from '@/components/CitadelAbout';
import { CitadelServices } from '@/components/CitadelServices';
import { CitadelCaseStudies } from '@/components/CitadelCaseStudies';
import { CitadelMap } from '@/components/CitadelMap';
import { CitadelLeadership } from '@/components/CitadelLeadership';
import { CitadelCosting } from '@/components/CitadelCosting';
import { LocationHours } from '@/components/LocationHours';
import { FaqSection } from '@/components/FaqSection';
import { CitadelCta } from '@/components/CitadelCta';
import { CitadelFooter } from '@/components/CitadelFooter';
import { SampleReportModal } from '@/components/SampleReportModal';
import { ContactModal } from '@/components/ContactModal';

export default function HomePage() {
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const handleOpenEstimator = () => {
    const el = document.getElementById('costing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-[#070d18] text-white selection:bg-[#2563eb] selection:text-white font-citadel">
      
      {/* 1. Citadel Fixed Glass Navigation */}
      <CitadelHeader
        onOpenEstimator={handleOpenEstimator}
        onOpenReportModal={() => setReportModalOpen(true)}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      {/* 2. Citadel Cinematic Hero with Bebas Neue Metric Counters */}
      <CitadelHero
        onOpenEstimator={handleOpenEstimator}
        onOpenReportModal={() => setReportModalOpen(true)}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      {/* 3. Citadel Infinite Standards & Accreditations Marquee Ticker */}
      <CitadelMarquee />

      {/* 4. Citadel About Section: Serving Clients With Multi-Market Needs */}
      <CitadelAbout
        onOpenReportModal={() => setReportModalOpen(true)}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      {/* 5. Citadel Technical Testing Spectrum (Services) */}
      <CitadelServices
        onOpenReportModal={() => setReportModalOpen(true)}
      />

      {/* 6. Citadel Flagship Interactive Case Studies Carousel */}
      <CitadelCaseStudies
        onOpenReportModal={() => setReportModalOpen(true)}
      />

      {/* 7. Citadel Interactive Regional Coverage Network Map */}
      <CitadelMap />

      {/* 8. Citadel Leadership & Technical Directorate */}
      <CitadelLeadership />

      {/* 9. Citadel Transparent Costing & Estimator */}
      <CitadelCosting />

      {/* 10. Bari Brahmana Laboratory Facility, Schedule & Courier Intake */}
      <LocationHours />

      {/* 11. Technical Clarifications (FAQ) */}
      <FaqSection />

      {/* 12. Citadel Full-Bleed Gradient Call-To-Action Banner */}
      <CitadelCta
        onOpenContactModal={() => setContactModalOpen(true)}
        onOpenReportModal={() => setReportModalOpen(true)}
      />

      {/* 13. Citadel Architectural Footer */}
      <CitadelFooter />

      {/* Specimen Report & Booking Modals */}
      <SampleReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

    </main>
  );
}
