import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const HowItWorks: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="w-full bg-[#541C32] text-[#FFFDF8] py-20 sm:py-28 border-b border-[#C6A46A]/40"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#E5D3A5]">
            {t.howItWorks.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#FFFDF8]">
            {t.howItWorks.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#FAF7F0]/80 leading-relaxed">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* 4 Connected Steps */}
        <div className="relative mt-16">
          {/* Desktop Connecting Champagne-Gold Line */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ originX: isRTL ? 1 : 0 }}
            className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-[#C6A46A]/65"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {t.howItWorks.steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex flex-col items-center text-center px-3"
              >
                <div className="relative z-10 w-16 h-16 flex items-center justify-center rounded-full bg-[#541C32] border border-[#C6A46A] text-[#E5D3A5] font-display text-2xl font-semibold tabular-nums">
                  {step.number}
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-[#FFFDF8]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#FAF7F0]/80 leading-relaxed max-w-xs">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
