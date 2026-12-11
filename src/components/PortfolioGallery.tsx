import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioItem,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

export const PortfolioGallery: React.FC = () => {
  const { language, t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const desktopSectionRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const usePinnedScroll = !shouldReduceMotion && filteredItems.length >= 4;

  const { scrollYProgress } = useScroll({
    target: desktopSectionRef,
    offset: ['start start', 'end end'],
  });

  const horizontalShift = useTransform(
    scrollYProgress,
    [0, 1],
    isRTL ? ['0%', '48%'] : ['0%', '-52%']
  );

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem: PortfolioItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const nudgeDesktopScroll = (direction: 'left' | 'right') => {
    const track = desktopTrackRef.current;
    if (!track) return;
    const offset = direction === 'right' ? 440 : -440;
    track.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="portfolio"
      className="w-full bg-[#FFFDF8] border-b border-[#E9DFD0] py-20 sm:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className={isRTL ? 'text-right' : 'text-left'}>
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
              {t.portfolio.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#541C32]">
              {t.portfolio.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#796D67] leading-relaxed">
              {t.portfolio.subtitle}
            </p>
          </div>

          {selectedCategory !== 'All' && (
            <div className="shrink-0">
              <WhatsAppButton
                topic={`${selectedCategory} Event Portfolio Inquiry`}
                contextName={`portfolio_category_${selectedCategory}`}
                label={`${t.portfolio.inquireCategoryBtn} ${
                  t.portfolio.categories[selectedCategory] || selectedCategory
                }`}
                variant="primary"
                size="md"
              />
            </div>
          )}
        </div>

        <p className="mt-4 text-xs text-[#796D67] border-b border-[#E9DFD0] pb-5">
          {t.portfolio.disclaimer}
        </p>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-medium uppercase tracking-[0.08em] border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A46A] ${
                  active
                    ? 'bg-[#541C32] text-[#FFFDF8] border-[#541C32]'
                    : 'bg-[#FAF7F0] text-[#28201E] border-[#C6A46A]/45 hover:border-[#541C32]'
                }`}
              >
                {t.portfolio.categories[cat] || cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Pinned Horizontal-Scroll Portfolio */}
      <div
        ref={desktopSectionRef}
        className={`hidden lg:block mt-10 ${
          usePinnedScroll ? 'h-[195vh] relative' : ''
        }`}
      >
        <div
          className={
            usePinnedScroll
              ? 'sticky top-24 overflow-hidden py-4'
              : 'max-w-[1320px] mx-auto px-10 overflow-hidden py-4'
          }
        >
          <div className="max-w-[1320px] mx-auto px-10 mb-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => nudgeDesktopScroll('left')}
              aria-label={t.portfolio.scrollLeft}
              className="w-9 h-9 flex items-center justify-center border border-[#C6A46A]/60 text-[#541C32] hover:bg-[#541C32] hover:text-[#FFFDF8] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => nudgeDesktopScroll('right')}
              aria-label={t.portfolio.scrollRight}
              className="w-9 h-9 flex items-center justify-center border border-[#C6A46A]/60 text-[#541C32] hover:bg-[#541C32] hover:text-[#FFFDF8] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div
            ref={desktopTrackRef}
            className={
              usePinnedScroll
                ? 'overflow-visible pl-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]'
                : 'overflow-x-auto no-scrollbar'
            }
          >
            <motion.div
              style={usePinnedScroll ? { x: horizontalShift } : undefined}
              className="flex gap-6 w-max items-end"
            >
              {filteredItems.map((item, idx) => {
                const title = language === 'ur' ? item.titleUr : item.titleEn;
                const caption = language === 'ur' ? item.captionUr : item.captionEn;
                const alt = language === 'ur' ? item.imageAltUr : item.imageAltEn;
                const catLabel = t.portfolio.categories[item.category] || item.category;

                return (
                  <article
                    key={item.id}
                    className="group w-[380px] xl:w-[420px] shrink-0 bg-[#FAF7F0] border border-[#C6A46A]/50 overflow-hidden"
                  >
                    <button
                      type="button"
                      data-cursor="view"
                      onClick={() => setLightboxIndex(idx)}
                      className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A46A]"
                      aria-label={`${title} — ${t.portfolio.viewLabel}`}
                    >
                      <div className="overflow-hidden aspect-[4/3]">
                        <ResilientImage
                          src={item.image}
                          alt={alt}
                          fallbackTitle={title}
                          containerClassName="w-full h-full"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                    </button>

                    <div className={`p-5 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C6A46A]">
                        {catLabel}
                      </div>
                      <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#541C32]">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#796D67] leading-relaxed">
                        {caption}
                      </p>

                      <div className="mt-4 pt-3 border-t border-[#E9DFD0] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="text-xs font-medium uppercase tracking-[0.12em] text-[#541C32] hover:text-[#702A42] cursor-pointer"
                        >
                          {t.portfolio.viewLabel}
                        </button>
                        <WhatsAppButton
                          topic={`${item.category} (${item.titleEn})`}
                          contextName={`portfolio_item_${item.id}`}
                          size="sm"
                          variant="subtle"
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Masonry Grid */}
      <div className="lg:hidden max-w-[1320px] mx-auto px-5 sm:px-8 mt-8">
        <div className="columns-1 sm:columns-2 gap-5 space-y-5">
          {filteredItems.map((item, idx) => {
            const title = language === 'ur' ? item.titleUr : item.titleEn;
            const caption = language === 'ur' ? item.captionUr : item.captionEn;
            const alt = language === 'ur' ? item.imageAltUr : item.imageAltEn;
            const catLabel = t.portfolio.categories[item.category] || item.category;

            return (
              <article
                key={item.id}
                className="break-inside-avoid bg-[#FAF7F0] border border-[#C6A46A]/50 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full cursor-pointer"
                  aria-label={`${title} — ${t.portfolio.viewLabel}`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={alt}
                    fallbackTitle={title}
                    containerClassName={`${item.aspectClass} w-full`}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className={`p-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <div className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C6A46A]">
                    {catLabel}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#541C32]">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs text-[#796D67]">{caption}</p>
                  <div className="mt-3 pt-3 border-t border-[#E9DFD0] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-xs font-medium uppercase tracking-[0.1em] text-[#541C32] cursor-pointer"
                    >
                      {t.portfolio.viewLabel}
                    </button>
                    <WhatsAppButton
                      topic={`${item.category} (${item.titleEn})`}
                      contextName={`portfolio_mobile_${item.id}`}
                      size="sm"
                      variant="subtle"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={
              language === 'ur'
                ? activeLightboxItem.titleUr
                : activeLightboxItem.titleEn
            }
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#28201E]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#FFFDF8] border border-[#C6A46A] overflow-hidden shadow-2xl"
            >
              {/* Top Controls */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#541C32] text-[#FFFDF8] border-b border-[#C6A46A]/45">
                <div className="text-xs tracking-[0.18em] uppercase text-[#E5D3A5] tabular-nums">
                  {t.portfolio.categories[activeLightboxItem.category] ||
                    activeLightboxItem.category}{' '}
                  · {lightboxIndex + 1} / {filteredItems.length}
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label={t.portfolio.closeLabel}
                  className="p-1.5 text-[#FFFDF8] hover:text-[#E5D3A5] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E5D3A5]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Media Frame with Prev/Next */}
              <div className="relative bg-[#28201E]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLightboxItem.id}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ResilientImage
                      src={activeLightboxItem.image}
                      alt={
                        language === 'ur'
                          ? activeLightboxItem.imageAltUr
                          : activeLightboxItem.imageAltEn
                      }
                      fallbackTitle={
                        language === 'ur'
                          ? activeLightboxItem.titleUr
                          : activeLightboxItem.titleEn
                      }
                      containerClassName="max-h-[65vh] w-full flex items-center justify-center"
                      className="max-h-[65vh] w-full object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  aria-label={t.portfolio.prevLabel}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#28201E]/75 border border-[#C6A46A]/70 text-[#FFFDF8] hover:bg-[#541C32] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  aria-label={t.portfolio.nextLabel}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#28201E]/75 border border-[#C6A46A]/70 text-[#FFFDF8] hover:bg-[#541C32] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Caption Footer */}
              <div
                className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isRTL ? 'text-right' : 'text-left'
                }`}
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#541C32]">
                    {language === 'ur'
                      ? activeLightboxItem.titleUr
                      : activeLightboxItem.titleEn}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#796D67]">
                    {language === 'ur'
                      ? activeLightboxItem.captionUr
                      : activeLightboxItem.captionEn}
                  </p>
                </div>

                <WhatsAppButton
                  topic={`${activeLightboxItem.category} (${activeLightboxItem.titleEn})`}
                  contextName={`portfolio_lightbox_${activeLightboxItem.id}`}
                  size="md"
                  variant="primary"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
