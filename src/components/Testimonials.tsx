import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const Testimonials: React.FC = () => {
  const { language, t } = useLanguage();
  const [index, setIndex] = useState(0);

  const items = BUSINESS_CONFIG.testimonials;

  // Strictly hide empty testimonial cards until genuine customer reviews are supplied.
  if (!items || items.length === 0) {
    return null;
  }

  const current = items[index];
  const quote = language === 'ur' ? current.quoteUr : current.quoteEn;
  const occasion = language === 'ur' ? current.occasionUr : current.occasionEn;

  return (
    <section
      id="testimonials"
      className="w-full bg-[#E9DFD0]/45 py-20 sm:py-28 border-b border-[#C6A46A]/35"
    >
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 text-center">
        <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
          {t.testimonials.eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-[#541C32]">
          {t.testimonials.heading}
        </h2>

        <div className="mt-10 bg-[#FFFDF8] border border-[#C6A46A]/55 p-8 sm:p-12">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <p className="font-editorial italic text-xl sm:text-2xl lg:text-3xl leading-[1.6] text-[#28201E]">
                “{quote}”
              </p>
              <footer className="mt-6 text-xs tracking-[0.18em] uppercase text-[#702A42]">
                <span className="font-semibold text-[#541C32]">{current.clientName}</span>
                <span aria-hidden="true"> · </span>
                <span>{occasion}</span>
                {current.location && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span>{current.location}</span>
                  </>
                )}
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          {items.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + items.length) % items.length)
                }
                aria-label={t.testimonials.prev}
                className="w-9 h-9 flex items-center justify-center border border-[#C6A46A] text-[#541C32] hover:bg-[#541C32] hover:text-[#FFFDF8] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#796D67] tabular-nums">
                {index + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % items.length)}
                aria-label={t.testimonials.next}
                className="w-9 h-9 flex items-center justify-center border border-[#C6A46A] text-[#541C32] hover:bg-[#541C32] hover:text-[#FFFDF8] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
