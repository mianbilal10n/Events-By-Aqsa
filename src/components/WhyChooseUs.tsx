import React from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Layers,
  Palette,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const PILLAR_ICONS = [
  Compass,
  Palette,
  CheckCircle2,
  CalendarCheck,
  SlidersHorizontal,
  Layers,
  HeartHandshake,
  Sparkles,
];

export const WhyChooseUs: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      className="w-full bg-[#FFFDF8] py-20 sm:py-28 border-b border-[#E9DFD0]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
            {t.whyUs.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#541C32]">
            {t.whyUs.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#796D67] leading-relaxed">
            {t.whyUs.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {t.whyUs.points.map((point, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <motion.div
                key={point.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min((idx % 4) * 0.06, 0.24) }}
                className={`bg-[#FAF7F0] border border-[#C6A46A]/45 p-6 flex flex-col justify-between ${
                  isRTL ? 'text-right' : 'text-left'
                }`}
              >
                <div>
                  <div className="w-10 h-10 flex items-center justify-center border border-[#C6A46A]/65 bg-[#FFFDF8] text-[#541C32]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#541C32]">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#796D67] leading-relaxed">
                    {point.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#E9DFD0] text-[11px] tracking-[0.2em] text-[#C6A46A] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
