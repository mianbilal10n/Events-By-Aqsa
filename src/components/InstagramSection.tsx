import React from 'react';
import { ExternalLink, Instagram } from 'lucide-react';
import { BUSINESS_CONFIG, isConfiguredValue } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

export const InstagramSection: React.FC = () => {
  const { language, t } = useLanguage();

  // Hide this section completely when no Instagram handle is configured.
  if (!isConfiguredValue(BUSINESS_CONFIG.instagram)) {
    return null;
  }

  const handle = BUSINESS_CONFIG.instagram.startsWith('@')
    ? BUSINESS_CONFIG.instagram
    : `@${BUSINESS_CONFIG.instagram}`;
  const cleanHandle = handle.replace(/^@/, '');
  const profileUrl =
    BUSINESS_CONFIG.instagramUrl || `https://www.instagram.com/${cleanHandle}/`;

  return (
    <section
      id="instagram"
      className="w-full bg-[#FAF7F0] py-20 sm:py-24 border-b border-[#E9DFD0]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
              {t.instagram.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#541C32]">
              {t.instagram.heading}
            </h2>
            <p className="mt-1 text-sm text-[#796D67]">{handle}</p>
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] bg-[#541C32] text-[#FFFDF8] hover:bg-[#702A42] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>{t.instagram.followBtn}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {BUSINESS_CONFIG.instagramShowcaseImages.map((tile) => (
            <a
              key={tile.id}
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden border border-[#C6A46A]/45 bg-[#FFFDF8]"
            >
              <ResilientImage
                src={tile.image}
                alt={language === 'ur' ? tile.altUr : tile.altEn}
                fallbackTitle={handle}
                containerClassName="aspect-square w-full"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
