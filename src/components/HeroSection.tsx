import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HERO_SLIDES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

const GOLD_DUST_PARTICLES = [
  { id: 1, left: '12%', top: '24%', size: 3, delay: 0, duration: 7.5 },
  { id: 2, left: '28%', top: '68%', size: 4, delay: 1.2, duration: 9 },
  { id: 3, left: '46%', top: '18%', size: 2.5, delay: 0.6, duration: 8.2 },
  { id: 4, left: '64%', top: '74%', size: 3.5, delay: 2.1, duration: 7.8 },
  { id: 5, left: '78%', top: '30%', size: 3, delay: 1.5, duration: 8.8 },
  { id: 6, left: '88%', top: '60%', size: 4, delay: 0.3, duration: 9.4 },
  { id: 7, left: '35%', top: '42%', size: 2.5, delay: 2.6, duration: 8 },
  { id: 8, left: '55%', top: '52%', size: 3, delay: 1.8, duration: 7.2 },
];

export const HeroSection: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-[88vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#28201E] text-[#FFFDF8]"
    >
      {/* Crossfading Background Photography with Layered Parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgParallaxY }}
        className="absolute inset-0 w-full h-[112%] -top-[6%]"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={language === 'ur' ? currentSlide.altUr : currentSlide.altEn}
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.4 : 1.8, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Measured Deep Burgundy & Espresso Editorial Scrim for 4.5:1+ contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#28201E]/75 via-[#541C32]/60 to-[#28201E]/88"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,164,106,0.14)_0%,transparent_65%)]"
        />
      </motion.div>

      {/* Soft Bokeh Lighting & Floating Gold Particles (Desktop & Reduced-Motion safe) */}
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="hidden md:block pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-16 left-1/4 w-72 h-72 rounded-full bg-[#C6A46A]/10 blur-3xl" />
          <div className="absolute bottom-12 right-1/5 w-80 h-80 rounded-full bg-[#D8B2B5]/10 blur-3xl" />
          {GOLD_DUST_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              className="absolute rounded-full bg-[#E5D3A5]"
              animate={{
                y: [-14, 14, -14],
                opacity: [0.2, 0.75, 0.2],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Subtle Champagne Hairline Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C6A46A]/25"
      />

      {/* Foreground Editorial Copy */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: contentParallaxY }}
        className="relative z-10 max-w-[1040px] mx-auto px-6 sm:px-10 py-20 sm:py-24 text-center"
      >
        {/* Decorative Floral Line Art */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-4 mb-5"
        >
          <span className="hidden sm:block w-12 h-[1px] bg-[#C6A46A]/65" />
          <svg
            width="36"
            height="20"
            viewBox="0 0 48 24"
            fill="none"
            aria-hidden="true"
            className="text-[#E5D3A5]"
          >
            <path d="M24 2C26.5 8 26.5 14 24 22C21.5 14 21.5 8 24 2Z" stroke="currentColor" strokeWidth="1" />
            <path d="M8 14C14 11 18 12 22 16C16 17 12 16 8 14Z" stroke="currentColor" strokeWidth="1" />
            <path d="M40 14C34 11 30 12 26 16C32 17 36 16 40 14Z" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="hidden sm:block w-12 h-[1px] bg-[#C6A46A]/65" />
        </motion.div>

        {/* Unboxed Spaced Labels */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase text-[#E5D3A5]"
        >
          {t.hero.labels}
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16 }}
          className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-medium leading-[1.08] tracking-[-0.01em] text-[#FFFDF8] max-w-4xl mx-auto"
        >
          {t.hero.headlinePrefix}{' '}
          <span className="italic font-normal text-[#E5D3A5] font-editorial">
            {t.hero.headlineHighlight}
          </span>
        </motion.h1>

        {/* Urdu Accent */}
        <motion.p
          dir="rtl"
          lang="ur"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="mt-5 font-urdu text-xl sm:text-2xl text-[#E5D3A5]/95"
        >
          {t.hero.urduAccent}
        </motion.p>

        {/* Supporting Editorial Copy */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.34 }}
          className={`mt-5 max-w-2xl mx-auto text-sm sm:text-base text-[#FAF7F0]/90 leading-[1.75] ${
            isRTL ? 'font-urdu-adaptive' : ''
          }`}
        >
          {t.hero.supporting}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.42 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#planner"
            className="group relative overflow-hidden inline-flex items-center justify-center px-8 py-3.5 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase bg-[#C6A46A] text-[#28201E] border border-[#C6A46A] transition-colors duration-300 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#FFFDF8]"
          >
            <span
              aria-hidden="true"
              className="hidden lg:block absolute inset-0 bg-[#E5D3A5] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"
            />
            <span className="relative z-10">{t.hero.ctaPrimary}</span>
          </a>

          <WhatsAppButton
            topic="Upcoming Event & Wedding Planning"
            contextName="hero_cta"
            label={t.hero.ctaWhatsapp}
            variant="dark"
            size="lg"
          />
        </motion.div>

        {/* Subtle Slide Indicators */}
        <div className="mt-10 flex items-center justify-center gap-2.5" aria-label="Hero slideshow controls">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`View slide ${idx + 1}`}
              aria-current={slideIndex === idx ? 'true' : undefined}
              className={`h-[2px] transition-all duration-300 cursor-pointer ${
                slideIndex === idx ? 'w-10 bg-[#E5D3A5]' : 'w-4 bg-[#FFFDF8]/35 hover:bg-[#FFFDF8]/65'
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <a
        href="#marquee"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[10px] tracking-[0.22em] uppercase text-[#E5D3A5]/90 hover:text-[#FFFDF8] transition-colors"
      >
        <span>{t.hero.scrollLabel}</span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.span>
      </a>
    </section>
  );
};
