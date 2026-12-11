import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ExperienceStyle } from './config/BusinessConfig';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SignatureExperiences } from './components/SignatureExperiences';
import { EventPlanner } from './components/EventPlanner';
import { PortfolioGallery } from './components/PortfolioGallery';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { PackagesSection } from './components/PackagesSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppWidget } from './components/WhatsAppButton';
import { CustomCursor } from './components/CustomCursor';

function AppContent() {
  const [preselectedOccasion, setPreselectedOccasion] = useState<string | null>(null);
  const [preselectedStyle, setPreselectedStyle] =
    useState<ExperienceStyle['id'] | null>(null);
  const [preselectedPackage, setPreselectedPackage] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#28201E]">
      <CustomCursor />

      {/* Section 01 — Luxury Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* Section 02 — Cinematic Hero */}
        <HeroSection />

        {/* Section 03 — Event Occasions Marquee */}
        <MarqueeSection />

        {/* Section 04 — About Events by Aqsa */}
        <AboutSection />

        {/* Section 05 — Complete Event Planning Services */}
        <ServicesSection
          onSelectOccasionForPlanner={(occ) => setPreselectedOccasion(occ)}
        />

        {/* Section 06 — Signature Event Experiences */}
        <SignatureExperiences
          onSelectStyle={(styleId) => setPreselectedStyle(styleId)}
        />

        {/* Section 07 — Complete Event Planner */}
        <EventPlanner
          preselectedOccasion={preselectedOccasion}
          preselectedStyle={preselectedStyle}
          preselectedPackage={preselectedPackage}
          onNotify={(msg) => setToastMessage(msg)}
        />

        {/* Section 08 — Event Portfolio */}
        <PortfolioGallery />

        {/* Section 09 — Event Transformation */}
        <BeforeAfterSlider />

        {/* Section 10 — Why Events by Aqsa */}
        <WhyChooseUs />

        {/* Section 11 — How Our Event Planning Works */}
        <HowItWorks />

        {/* Section 12 — Event Planning Packages */}
        <PackagesSection
          onSelectPackage={(pkgName) => setPreselectedPackage(pkgName)}
        />

        {/* Section 13 — Client Testimonials (hidden until genuine reviews supplied) */}
        <Testimonials />

        {/* Section 14 — FAQ Accordion */}
        <FAQSection />

        {/* Section 15 — Instagram Showcase (hidden until handle configured) */}
        <InstagramSection />

        {/* Section 16 — Contact & Location */}
        <ContactSection onNotify={(msg) => setToastMessage(msg)} />
      </main>

      {/* Section 17 — Luxury Footer */}
      <Footer />

      {/* Floating WhatsApp Conversion Widget (auto-hidden until number configured) */}
      <FloatingWhatsAppWidget />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-[#541C32] text-[#FFFDF8] border border-[#C6A46A] px-5 py-3 shadow-xl text-xs sm:text-sm"
          >
            <Check className="w-4 h-4 text-[#E5D3A5] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </MotionConfig>
  );
}
