import React from 'react';

interface EventsByAqsaLogoProps {
  variant?: 'navbar' | 'full' | 'footer';
  theme?: 'dark-ink' | 'gold-on-burgundy';
  className?: string;
}

export const EventsByAqsaLogo: React.FC<EventsByAqsaLogoProps> = ({
  variant = 'full',
  theme = 'dark-ink',
  className = '',
}) => {
  const isLightOnDark = theme === 'gold-on-burgundy';
  const primaryText = isLightOnDark ? 'text-[#FFFDF8]' : 'text-[#541C32]';
  const accentGold = '#C6A46A';
  const softGold = isLightOnDark ? '#E5D3A5' : '#796D67';

  if (variant === 'navbar') {
    return (
      <span className={`inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0 ${className}`}>
        <svg
          width="34"
          height="34"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="32" cy="32" r="29" stroke={accentGold} strokeWidth="1.2" />
          <circle cx="32" cy="32" r="24.5" stroke={accentGold} strokeWidth="0.6" strokeDasharray="2 2" />
          {/* Delicate floral leaf ornament top & bottom */}
          <path
            d="M32 4C33.8 7 35 8.5 32 10.5C29 8.5 30.2 7 32 4Z"
            fill={accentGold}
            opacity="0.85"
          />
          <path
            d="M25.5 7.5C28 8 29.5 9.2 30.5 11C28 11 26.5 9.6 25.5 7.5Z"
            stroke={accentGold}
            strokeWidth="0.9"
          />
          <path
            d="M38.5 7.5C36 8 34.5 9.2 33.5 11C36 11 37.5 9.6 38.5 7.5Z"
            stroke={accentGold}
            strokeWidth="0.9"
          />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="18"
            fontWeight="600"
            letterSpacing="1.5"
            fill={isLightOnDark ? '#E5D3A5' : '#541C32'}
          >
            EBA
          </text>
        </svg>
        <span
          className={`font-display text-lg sm:text-xl font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 ${primaryText}`}
        >
          EVENTS BY AQSA
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
      <svg
        width={variant === 'footer' ? '82' : '72'}
        height={variant === 'footer' ? '82' : '72'}
        viewBox="0 0 96 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="mb-3"
      >
        <circle cx="48" cy="48" r="44" stroke={accentGold} strokeWidth="1.2" />
        <circle cx="48" cy="48" r="38" stroke={accentGold} strokeWidth="0.7" strokeDasharray="3 3" />
        {/* Champagne-gold floral crest */}
        <path
          d="M48 6C51 11 52.5 14 48 17C43.5 14 45 11 48 6Z"
          stroke={accentGold}
          strokeWidth="1.1"
          fill={accentGold}
          fillOpacity="0.2"
        />
        <path
          d="M35 12C39 12.5 42 14.8 44 18C39.5 17.8 36.8 15.6 35 12Z"
          stroke={accentGold}
          strokeWidth="1"
        />
        <path
          d="M61 12C57 12.5 54 14.8 52 18C56.5 17.8 59.2 15.6 61 12Z"
          stroke={accentGold}
          strokeWidth="1"
        />
        <path
          d="M48 90C51 85 52.5 82 48 79C43.5 82 45 85 48 90Z"
          stroke={accentGold}
          strokeWidth="1.1"
          fill={accentGold}
          fillOpacity="0.2"
        />
        <path
          d="M36 83C40 82.5 42.5 80.5 44.5 78C40 78.2 37.5 80 36 83Z"
          stroke={accentGold}
          strokeWidth="1"
        />
        <path
          d="M60 83C56 82.5 53.5 80.5 51.5 78C56 78.2 58.5 80 60 83Z"
          stroke={accentGold}
          strokeWidth="1"
        />
        <text
          x="48"
          y="56"
          textAnchor="middle"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="26"
          fontWeight="600"
          letterSpacing="3"
          fill={isLightOnDark ? '#E5D3A5' : '#541C32'}
        >
          EBA
        </text>
      </svg>

      <div
        className={`font-display ${
          variant === 'footer' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
        } font-semibold tracking-[0.24em] uppercase ${primaryText}`}
      >
        EVENTS BY AQSA
      </div>
      <div
        className={`mt-1.5 text-[11px] tracking-[0.3em] uppercase font-medium`}
        style={{ color: isLightOnDark ? '#E5D3A5' : softGold }}
      >
        PLAN · DESIGN · CELEBRATE
      </div>
    </div>
  );
};
