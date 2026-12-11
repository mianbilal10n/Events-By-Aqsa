import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const BeforeAfterSlider: React.FC = () => {
  const { language, t } = useLanguage();
  const [sliderPos, setSliderPos] = useState<number>(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<boolean>(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(96, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPos(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPos(96);
    }
  };

  return (
    <section
      id="transformation"
      className="w-full bg-[#FAF7F0] py-20 sm:py-28 border-b border-[#E9DFD0]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
            {t.beforeAfter.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#541C32]">
            {t.beforeAfter.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#796D67] leading-relaxed">
            {t.beforeAfter.subtitle}
          </p>
        </div>

        {/* Comparison Canvas (forced LTR internal geometry for accurate left/right visual clipping) */}
        <div className="mt-12 p-2.5 sm:p-3.5 border border-[#C6A46A]/70 bg-[#FFFDF8] shadow-sm">
          <div
            ref={containerRef}
            dir="ltr"
            role="slider"
            tabIndex={0}
            aria-label={t.beforeAfter.heading}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPos)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-[#541C32]"
          >
            {/* RIGHT / BASE LAYER: Styled Celebration */}
            <img
              src={MEDIA_ASSETS.venueAfterStyled}
              alt={
                language === 'ur'
                  ? 'برگنڈی اور شیمپین پھولوں سے سجا تقریب کا ہال'
                  : 'Transformed heritage ballroom with burgundy and gold floral ceiling and candlelight banquet'
              }
              referrerPolicy="no-referrer"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* LEFT / CLIPPED OVERLAY: Empty Venue */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={MEDIA_ASSETS.venueBeforeEmpty}
                alt={
                  language === 'ur'
                    ? 'سجاوٹ سے پہلے خالی تقریب کا ہال'
                    : 'Empty undecorated heritage ballroom before event styling'
                }
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Corner Labels */}
            <div className="pointer-events-none absolute top-4 left-4 bg-[#28201E]/80 text-[#FFFDF8] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] border border-[#C6A46A]/45">
              {t.beforeAfter.beforeLabel}
            </div>
            <div className="pointer-events-none absolute top-4 right-4 bg-[#541C32]/90 text-[#FFFDF8] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] border border-[#C6A46A]/60">
              {t.beforeAfter.afterLabel}
            </div>

            {/* Divider Hairline & Handle */}
            <div
              aria-hidden="true"
              style={{ left: `${sliderPos}%` }}
              className="pointer-events-none absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#E5D3A5] shadow-md flex items-center justify-center"
            >
              <div className="w-11 h-11 rounded-full bg-[#541C32] border-2 border-[#E5D3A5] text-[#FFFDF8] shadow-xl flex items-center justify-center">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-[#796D67] px-1">
            <span>{t.beforeAfter.beforeLabel}</span>
            <span className="tracking-[0.12em] uppercase text-[11px] text-[#702A42]">
              {t.beforeAfter.dragHint}
            </span>
            <span>{t.beforeAfter.afterLabel}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
