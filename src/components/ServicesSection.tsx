import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ServiceItem, SERVICES_LIST } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface ServicesSectionProps {
  onSelectOccasionForPlanner?: (occasion: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectOccasionForPlanner,
}) => {
  const { language, t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const visibleServices = SERVICES_LIST.filter((s) => s.published);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeService]);

  const handlePlanService = (service: ServiceItem) => {
    setActiveService(null);
    if (onSelectOccasionForPlanner) {
      const mapping: Record<string, string> = {
        'complete-wedding-planning': 'Wedding',
        'wedding-event-management': 'Wedding',
        'mehndi-mayun-planning': 'Mehndi',
        'nikkah-ceremony-planning': 'Nikkah',
        'barat-walima-management': 'Barat',
        'engagement-celebrations': 'Engagement',
        'birthday-party-planning': 'Birthday',
        'bridal-shower-planning': 'Bridal Shower',
        'baby-shower-planning': 'Baby Shower',
        'corporate-event-management': 'Corporate Event',
      };
      onSelectOccasionForPlanner(mapping[service.id] || 'Other');
    }
    const el = document.querySelector('#planner');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="w-full bg-[#FFFDF8] border-y border-[#E9DFD0] py-20 sm:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#541C32]">
            {t.services.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#796D67] leading-relaxed">
            {t.services.subtitle}
          </p>
          <p className="mt-3 text-[11px] tracking-[0.18em] uppercase text-[#C6A46A] font-medium">
            {t.services.notice}
          </p>
        </div>

        {/* Asymmetrical Luxury Bento Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {visibleServices.map((service, idx) => {
            const title = language === 'ur' ? service.titleUr : service.titleEn;
            const desc = language === 'ur' ? service.descUr : service.descEn;
            const alt = language === 'ur' ? service.imageAltUr : service.imageAltEn;
            const isFeatured = idx === 0;

            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: Math.min((idx % 4) * 0.06, 0.25) }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -4, transition: { duration: 0.2 } }
                }
                className={`group flex flex-col justify-between bg-[#FAF7F0] border border-[#C6A46A]/45 hover:border-[#541C32]/60 transition-colors duration-300 overflow-hidden ${service.spanClass}`}
              >
                <div>
                  <div
                    className={`overflow-hidden ${
                      isFeatured ? 'aspect-[16/10] lg:aspect-[16/11]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={service.image}
                      alt={alt}
                      fallbackTitle={title}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className={`p-5 sm:p-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <span className="text-[11px] font-medium tracking-[0.18em] text-[#C6A46A] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3
                      className={`mt-1.5 font-display ${
                        isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                      } font-semibold text-[#541C32]`}
                    >
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#796D67] leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div
                  className={`px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#E9DFD0] flex flex-wrap items-center justify-between gap-2.5`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#541C32] hover:text-[#702A42] py-1.5 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C6A46A]"
                  >
                    <span>{t.services.exploreBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <WhatsAppButton
                    topic={service.whatsappTopic}
                    contextName={`service_card_${service.id}`}
                    size="sm"
                    variant="outline"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Exploration Dialog */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#28201E]/75 backdrop-blur-xs p-4 sm:p-6"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#FFFDF8] border border-[#C6A46A] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label={t.services.modalClose}
                className={`absolute top-4 ${
                  isRTL ? 'left-4' : 'right-4'
                } z-10 w-9 h-9 flex items-center justify-center bg-[#FFFDF8]/90 border border-[#C6A46A]/60 text-[#541C32] hover:bg-[#541C32] hover:text-[#FFFDF8] transition-colors cursor-pointer`}
              >
                <X className="w-4 h-4" />
              </button>

              <ResilientImage
                src={activeService.image}
                alt={language === 'ur' ? activeService.imageAltUr : activeService.imageAltEn}
                fallbackTitle={language === 'ur' ? activeService.titleUr : activeService.titleEn}
                containerClassName="aspect-[16/9] w-full"
                className="w-full h-full object-cover"
              />

              <div className={`p-6 sm:p-8 ${isRTL ? 'text-right' : 'text-left'}`}>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#C6A46A] font-medium">
                  {t.services.eyebrow}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-2 font-display text-3xl font-semibold text-[#541C32]"
                >
                  {language === 'ur' ? activeService.titleUr : activeService.titleEn}
                </h3>
                <p className="mt-4 text-base text-[#28201E] leading-relaxed">
                  {language === 'ur' ? activeService.descUr : activeService.descEn}
                </p>
                <p className="mt-3 text-sm text-[#796D67] leading-relaxed">
                  {language === 'ur' ? activeService.detailsUr : activeService.detailsEn}
                </p>

                <p className="mt-5 pt-4 border-t border-[#E9DFD0] text-xs text-[#796D67]">
                  {t.services.modalNote}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handlePlanService(activeService)}
                    className="px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] bg-[#541C32] text-[#FFFDF8] hover:bg-[#702A42] transition-colors cursor-pointer"
                  >
                    {t.services.modalPlanBtn}
                  </button>

                  <WhatsAppButton
                    topic={activeService.whatsappTopic}
                    contextName={`service_modal_${activeService.id}`}
                    size="md"
                    variant="outline"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
