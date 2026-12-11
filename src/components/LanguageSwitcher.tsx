import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  compact?: boolean;
  darkSurface?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  compact = false,
  darkSurface = false,
}) => {
  const { language, setLanguage } = useLanguage();

  const containerCls = darkSurface
    ? 'border-[#C6A46A]/40 bg-[#541C32]/60 text-[#FFFDF8]'
    : 'border-[#C6A46A]/50 bg-[#FFFDF8] text-[#28201E]';

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center border ${containerCls} rounded-sm p-0.5 shrink-0`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`${
          compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1 text-xs'
        } font-medium tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A46A] ${
          language === 'en'
            ? 'bg-[#541C32] text-[#FFFDF8]'
            : darkSurface
            ? 'text-[#E5D3A5] hover:text-[#FFFDF8]'
            : 'text-[#796D67] hover:text-[#541C32]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('ur')}
        aria-pressed={language === 'ur'}
        className={`${
          compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1 text-xs'
        } font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A46A] ${
          language === 'ur'
            ? 'bg-[#541C32] text-[#FFFDF8]'
            : darkSurface
            ? 'text-[#E5D3A5] hover:text-[#FFFDF8]'
            : 'text-[#796D67] hover:text-[#541C32]'
        }`}
      >
        اردو
      </button>
    </div>
  );
};
