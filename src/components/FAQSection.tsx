import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const FAQSection: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="w-full bg-[#FFFDF8] py-20 sm:py-28 border-b border-[#E9DFD0]"
    >
      <div className="max-w-[920px] mx-auto px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
            {t.faq.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#541C32]">
            {t.faq.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#796D67] leading-relaxed">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#C6A46A]/45 border-y border-[#C6A46A]/45">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const question = language === 'ur' ? item.questionUr : item.questionEn;
            const answer = language === 'ur' ? item.answerUr : item.answerEn;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div key={item.id} className="bg-[#FFFDF8]">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className={`w-full py-5 sm:py-6 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A46A] ${
                      isRTL ? 'text-right' : 'text-left'
                    }`}
                  >
                    <span className="font-display text-xl sm:text-2xl font-medium text-[#541C32]">
                      {question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#C6A46A] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#541C32]' : ''
                      }`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p
                        className={`pb-6 text-sm sm:text-base text-[#796D67] leading-[1.8] ${
                          isRTL ? 'text-right' : 'text-left'
                        }`}
                      >
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
