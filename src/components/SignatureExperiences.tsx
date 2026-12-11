import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ExperienceStyle, SIGNATURE_EXPERIENCES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface SignatureExperiencesProps {
  onSelectStyle: (styleId: ExperienceStyle['id']) => void;
}

export const SignatureExperiences: React.FC<SignatureExperiencesProps> = ({
  onSelectStyle,
}) => {
  const { language, t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStyle = SIGNATURE_EXPERIENCES[activeIndex];

  const handleChooseStyle = (style: ExperienceStyle) => {
    onSelectStyle(style.id);
    const el = document.querySelector('#planner');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="experiences"
      className="w-full bg-[#E9DFD0]/45 py-20 sm:py-28 border-b border-[#C6A46A]/35"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
            {t.experiences.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#541C32]">
            {t.experiences.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#796D67] leading-relaxed">
            {t.experiences.subtitle}
          </p>
        </div>

        {/* Desktop Interactive Tabs View */}
        <div className="hidden md:block mt-12">
          <div
            role="tablist"
            aria-label={t.experiences.heading}
            className="flex items-center justify-center border-b border-[#C6A46A]/45 gap-2 lg:gap-8"
          >
            {SIGNATURE_EXPERIENCES.map((exp, idx) => {
              const selected = activeIndex === idx;
              const label = language === 'ur' ? exp.titleUr : exp.titleEn;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative pb-4 px-3 font-display text-xl lg:text-2xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C6A46A] ${
                    selected
                      ? 'text-[#541C32] font-semibold'
                      : 'text-[#796D67] hover:text-[#28201E]'
                  }`}
                >
                  <span className="text-xs font-sans-luxury tracking-[0.16em] text-[#C6A46A] mr-2 tabular-nums">
                    0{idx + 1}
                  </span>
                  {label}
                  {selected && (
                    <motion.span
                      layoutId="experience-tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#541C32]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStyle.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-10 grid grid-cols-12 gap-8 lg:gap-12 items-stretch bg-[#FFFDF8] border border-[#C6A46A]/55 p-6 lg:p-8"
            >
              <div className={`col-span-7 ${isRTL ? 'order-2' : ''}`}>
                <ResilientImage
                  src={activeStyle.image}
                  alt={language === 'ur' ? activeStyle.imageAltUr : activeStyle.imageAltEn}
                  fallbackTitle={language === 'ur' ? activeStyle.titleUr : activeStyle.titleEn}
                  containerClassName="w-full h-full min-h-[380px] aspect-[16/10]"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className={`col-span-5 flex flex-col justify-between py-2 ${
                  isRTL ? 'order-1 text-right' : 'text-left'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-3 h-3 rounded-full border border-[#C6A46A]"
                      style={{ backgroundColor: activeStyle.accentColor }}
                    />
                    <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#702A42]">
                      {language === 'ur' ? activeStyle.subtitleUr : activeStyle.subtitleEn}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-4xl font-semibold text-[#541C32]">
                    {language === 'ur' ? activeStyle.titleUr : activeStyle.titleEn}
                  </h3>

                  <p className="mt-4 text-base text-[#796D67] leading-[1.8]">
                    {language === 'ur' ? activeStyle.descUr : activeStyle.descEn}
                  </p>

                  {/* Unboxed palette note */}
                  <p className="mt-6 pt-5 border-t border-[#E9DFD0] text-xs tracking-[0.14em] uppercase text-[#796D67]">
                    {activeStyle.paletteLabels.join(' · ')}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleChooseStyle(activeStyle)}
                    className="px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] bg-[#541C32] text-[#FFFDF8] hover:bg-[#702A42] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {t.experiences.planStyleBtn}
                  </button>

                  <WhatsAppButton
                    topic={`${activeStyle.titleEn} Event Styling`}
                    contextName={`experience_tab_${activeStyle.id}`}
                    label={t.experiences.inquireWhatsappBtn}
                    variant="outline"
                    size="md"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Stacked Cards View */}
        <div className="md:hidden mt-10 flex flex-col gap-6">
          {SIGNATURE_EXPERIENCES.map((exp, idx) => (
            <article
              key={exp.id}
              className={`bg-[#FFFDF8] border border-[#C6A46A]/55 overflow-hidden ${
                isRTL ? 'text-right' : 'text-left'
              }`}
            >
              <ResilientImage
                src={exp.image}
                alt={language === 'ur' ? exp.imageAltUr : exp.imageAltEn}
                fallbackTitle={language === 'ur' ? exp.titleUr : exp.titleEn}
                containerClassName="aspect-[16/10] w-full"
                className="w-full h-full object-cover"
              />
              <div className="p-5">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C6A46A]">
                  0{idx + 1} · {language === 'ur' ? exp.subtitleUr : exp.subtitleEn}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#541C32]">
                  {language === 'ur' ? exp.titleUr : exp.titleEn}
                </h3>
                <p className="mt-2.5 text-sm text-[#796D67] leading-relaxed">
                  {language === 'ur' ? exp.descUr : exp.descEn}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleChooseStyle(exp)}
                    className="px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] bg-[#541C32] text-[#FFFDF8] cursor-pointer"
                  >
                    {t.experiences.planStyleBtn}
                  </button>
                  <WhatsAppButton
                    topic={`${exp.titleEn} Event Styling`}
                    contextName={`experience_mobile_${exp.id}`}
                    size="sm"
                    variant="outline"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
