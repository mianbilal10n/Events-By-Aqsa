import React from 'react';
import { OCCASIONS_MARQUEE_ITEMS } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const MarqueeSection: React.FC = () => {
  const { language } = useLanguage();
  const items = OCCASIONS_MARQUEE_ITEMS[language];
  const repeated = [...items, ...items];

  return (
    <section
      id="marquee"
      aria-label="Celebration occasions"
      className="marquee-wrapper w-full overflow-hidden bg-[#541C32] border-y border-[#C6A46A]/45 py-6 sm:py-8 select-none"
    >
      <div className="flex w-max animate-eba-marquee items-center">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center shrink-0">
            <span
              className={`px-5 sm:px-8 font-display italic text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[0.06em] whitespace-nowrap ${
                idx % 2 === 0 ? 'text-outline-champagne' : 'text-[#E5D3A5]/85'
              }`}
            >
              {label}
            </span>
            <span
              aria-hidden="true"
              className="text-[#C6A46A] text-lg sm:text-2xl opacity-75"
            >
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
