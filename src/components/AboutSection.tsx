import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MEDIA_ASSETS } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

export const AboutSection: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const words = t.about.leadParagraph.split(' ');

  return (
    <section
      id="about"
      className="relative w-full bg-[#FAF7F0] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Storytelling Column */}
          <div className={`lg:col-span-6 ${isRTL ? 'lg:order-2 text-right' : 'text-left'}`}>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#C6A46A]" />
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-[#702A42]">
                {t.about.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[52px] font-medium leading-[1.12] text-[#541C32]">
              {t.about.heading}
            </h2>

            {/* Animated Word Highlighting Lead Paragraph */}
            <p className="mt-7 font-editorial text-xl sm:text-2xl leading-[1.6] text-[#28201E]">
              {words.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  initial={shouldReduceMotion ? false : { opacity: 0.35 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.028, 0.75) }}
                  className="inline-block"
                >
                  {word}
                  {'\u00A0'}
                </motion.span>
              ))}
            </p>

            <p className="mt-5 text-base leading-[1.8] text-[#796D67]">
              {t.about.bodyParagraph}
            </p>

            {/* Floral Line-Art Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="h-[1px] flex-1 bg-[#C6A46A]/45" />
              <svg
                width="32"
                height="20"
                viewBox="0 0 48 24"
                fill="none"
                aria-hidden="true"
                className="text-[#C6A46A] shrink-0"
              >
                <path d="M24 2C26.5 8 26.5 14 24 22C21.5 14 21.5 8 24 2Z" stroke="currentColor" strokeWidth="1" />
                <path d="M8 14C14 11 18 12 22 16C16 17 12 16 8 14Z" stroke="currentColor" strokeWidth="1" />
                <path d="M40 14C34 11 30 12 26 16C32 17 36 16 40 14Z" stroke="currentColor" strokeWidth="1" />
              </svg>
              <div className="h-[1px] flex-1 bg-[#C6A46A]/45" />
            </div>

            {/* Complete Event Management Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.about.pillars.map((pillar, i) => (
                <div key={pillar.title} className="pt-2 border-t border-[#C6A46A]/50">
                  <div className="text-[11px] font-medium tracking-[0.18em] text-[#C6A46A] tabular-nums">
                    0{i + 1}
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#541C32]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#796D67]">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-xs tracking-[0.18em] uppercase text-[#702A42] font-medium">
              {t.about.founderLabel}
            </p>
          </div>

          {/* Dual Arch-Shaped Image Composition */}
          <div className={`lg:col-span-6 ${isRTL ? 'lg:order-1' : ''}`}>
            <div className="grid grid-cols-12 gap-4 sm:gap-6 items-end">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7 }}
                className="col-span-7"
              >
                <div className="p-2.5 border border-[#C6A46A]/65 rounded-t-[200px] bg-[#FFFDF8]">
                  <ResilientImage
                    src={MEDIA_ASSETS.aboutNikkahArch}
                    alt={
                      language === 'ur'
                        ? 'نکاح کی باوقار تقریب کے لیے سفید پھولوں کی محراب'
                        : 'Serene ivory floral arch framing a luxury Nikkah ceremony'
                    }
                    fallbackTitle={t.about.captionLeft}
                    containerClassName="rounded-t-[190px] aspect-[3/4]"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 text-xs tracking-[0.12em] uppercase text-[#796D67] text-center">
                  {t.about.captionLeft}
                </p>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="col-span-5 mb-8"
              >
                <div className="p-2 border border-[#C6A46A]/65 rounded-t-[140px] bg-[#FFFDF8]">
                  <ResilientImage
                    src={MEDIA_ASSETS.heroFloralTablescape}
                    alt={
                      language === 'ur'
                        ? 'گلدستوں اور شمعوں سے سجی ضیافت کی میز'
                        : 'Golden hour floral banquet tablescape with champagne candelabras'
                    }
                    fallbackTitle={t.about.captionRight}
                    containerClassName="rounded-t-[132px] aspect-[3/4]"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 text-xs tracking-[0.12em] uppercase text-[#796D67] text-center">
                  {t.about.captionRight}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
