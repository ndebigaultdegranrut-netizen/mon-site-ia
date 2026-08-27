import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DifferenceSection } from './components/DifferenceSection';
import { ServicesSection } from './components/ServicesSection';
import { PrinciplesSection } from './components/PrinciplesSection';
import { AboutSection } from './components/AboutSection';
import { PricingSimulator } from './components/PricingSimulator';
import { ZoneChecker } from './components/ZoneChecker';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { LegalModal } from './components/LegalModals';
import { ServiceItem } from './data/animaData';

export default function App() {
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<ServiceItem | null>(null);
  const [legalModalType, setLegalModalType] = useState<'mentions' | 'cgv' | 'confidentialite' | null>(null);

  // Pre-fill state for contact form
  const [contactPreFill, setContactPreFill] = useState({
    service: '',
    commune: '',
    estimate: '',
  });

  const handleBookService = (serviceTitle: string) => {
    setContactPreFill((prev) => ({
      ...prev,
      service: serviceTitle,
    }));
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyEstimate = (data: {
    serviceName: string;
    commune: string;
    totalPrice: number;
    details: string;
  }) => {
    setContactPreFill({
      service: data.serviceName,
      commune: data.commune,
      estimate: data.details,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#222222] font-sans selection:bg-brand-turquoise/20 selection:text-[#1B2A4A] flex flex-col">
      {/* Top Navigation */}
      <Navbar onOpenBooking={() => handleBookService('Bilan Éducatif & Comportemental')} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onOpenBooking={() => handleBookService('Bilan Éducatif & Comportemental')} />

        {/* What makes Anima'ra different */}
        <DifferenceSection />

        {/* Services Showcase */}
        <ServicesSection
          onOpenServiceModal={(service) => setSelectedServiceForModal(service)}
          onBookService={handleBookService}
        />

        {/* 9 Work Principles (Ma façon de travailler) */}
        <PrinciplesSection />

        {/* About Nadège, Background & Mascots Java & Pixel */}
        <AboutSection />

        {/* Pricing Tables & Interactive Real-Time Simulator */}
        <PricingSimulator onApplyEstimate={handleApplyEstimate} />

        {/* Interactive Zone Intervention & Communes Checker */}
        <ZoneChecker />

        {/* Client Testimonials */}
        <TestimonialsSection />

        {/* FAQ */}
        <FaqSection />

        {/* Contact & Booking Section */}
        <ContactSection
          initialService={contactPreFill.service}
          initialCommune={contactPreFill.commune}
          initialEstimate={contactPreFill.estimate}
        />
      </main>

      {/* Footer */}
      <Footer onOpenLegal={(type) => setLegalModalType(type)} />

      {/* Interactive Modals */}
      <ServiceDetailModal
        service={selectedServiceForModal}
        onClose={() => setSelectedServiceForModal(null)}
        onSelectForBooking={handleBookService}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
