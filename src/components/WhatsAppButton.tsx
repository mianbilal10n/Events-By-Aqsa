import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  isWhatsAppConfigured,
  trackWhatsAppClick,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.46 15.8C17.23 16.45 16.12 17.04 15.6 17.12C15.12 17.19 14.52 17.22 13.86 17.01C13.46 16.88 12.94 16.71 12.28 16.42C9.5 15.22 7.68 12.42 7.54 12.23C7.4 12.04 6.41 10.73 6.41 9.37C6.41 8.01 7.12 7.34 7.38 7.06C7.64 6.78 7.94 6.71 8.13 6.71C8.32 6.71 8.51 6.71 8.67 6.72C8.84 6.73 9.07 6.65 9.3 7.21C9.54 7.79 10.11 9.18 10.18 9.32C10.25 9.46 10.3 9.62 10.21 9.81C10.12 10 10.07 10.12 9.93 10.28C9.79 10.44 9.64 10.64 9.52 10.76C9.38 10.9 9.24 11.05 9.4 11.33C9.56 11.61 10.11 12.5 10.93 13.23C11.98 14.17 12.87 14.46 13.15 14.6C13.43 14.74 13.59 14.72 13.75 14.53C13.91 14.34 14.45 13.71 14.64 13.43C14.83 13.15 15.02 13.2 15.28 13.29C15.54 13.38 16.93 14.07 17.21 14.21C17.49 14.35 17.68 14.42 17.75 14.54C17.82 14.66 17.82 15.24 17.46 15.8Z" />
  </svg>
);

export function buildContextualWhatsAppMessage(
  topic: string,
  language: 'en' | 'ur',
  extra?: string
): string {
  if (language === 'ur') {
    return `السلام علیکم Events by Aqsa! میں "${topic}" کے حوالے سے معلومات اور مشاورت حاصل کرنا چاہتا/چاہتی ہوں۔${
      extra ? `\n${extra}` : ''
    }`;
  }
  return `Assalam-o-Alaikum Events by Aqsa! I would like to inquire about ${topic}.${
    extra ? `\n${extra}` : ''
  }`;
}

interface WhatsAppButtonProps {
  topic: string;
  contextName: string;
  label?: string;
  customMessage?: string;
  variant?: 'primary' | 'outline' | 'champagne' | 'subtle' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  topic,
  contextName,
  label,
  customMessage,
  variant = 'outline',
  size = 'md',
  className = '',
}) => {
  const { language, t } = useLanguage();

  // Strictly hide WhatsApp actions if no WhatsApp number has been configured.
  if (!isWhatsAppConfigured()) {
    return null;
  }

  const finalMessage = customMessage || buildContextualWhatsAppMessage(topic, language);
  const href = buildWhatsAppUrl(finalMessage);
  if (!href) return null;

  const sizeStyles = {
    sm: 'px-3.5 py-2 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-xs sm:text-sm gap-2',
    lg: 'px-7 py-3.5 text-sm gap-2.5',
  }[size];

  const variantStyles = {
    primary:
      'bg-[#541C32] text-[#FFFDF8] border border-[#541C32] hover:bg-[#702A42] hover:border-[#702A42]',
    outline:
      'bg-transparent text-[#541C32] border border-[#C6A46A] hover:bg-[#541C32] hover:text-[#FFFDF8] hover:border-[#541C32]',
    champagne:
      'bg-[#C6A46A] text-[#28201E] border border-[#C6A46A] hover:bg-[#E5D3A5]',
    subtle:
      'bg-[#FAF7F0] text-[#541C32] border border-[#C6A46A]/60 hover:bg-[#541C32] hover:text-[#FFFDF8]',
    dark:
      'bg-transparent text-[#FFFDF8] border border-[#C6A46A]/80 hover:bg-[#C6A46A] hover:text-[#28201E]',
  }[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(contextName, finalMessage)}
      className={`inline-flex items-center justify-center font-medium tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A46A] ${sizeStyles} ${variantStyles} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>{label || t.services.whatsappBtn}</span>
    </a>
  );
};

export const FloatingWhatsAppWidget: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const configured = isWhatsAppConfigured();

  useEffect(() => {
    if (!configured || dismissed) return;
    const timer = window.setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [configured, dismissed]);

  if (!configured) {
    return null;
  }

  const href = buildWhatsAppUrl(t.floatingWhatsapp.defaultMessage);
  if (!href) return null;

  return (
    <div
      className={`fixed bottom-4 sm:bottom-6 ${
        isRTL ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
      } z-40 flex flex-col ${isRTL ? 'items-start' : 'items-end'} gap-3 pb-[env(safe-area-inset-bottom)]`}
    >
      {showBubble && !dismissed && (
        <div
          role="status"
          className="relative max-w-[270px] bg-[#FFFDF8] text-[#28201E] border border-[#C6A46A]/70 shadow-lg p-3.5 pr-8 text-xs sm:text-sm leading-relaxed"
        >
          <button
            type="button"
            onClick={() => {
              setDismissed(true);
              setShowBubble(false);
            }}
            aria-label={t.floatingWhatsapp.closeAria}
            className="absolute top-2 right-2 p-1 text-[#796D67] hover:text-[#541C32] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackWhatsAppClick('floating_greeting_bubble', t.floatingWhatsapp.defaultMessage)
            }
            className="block hover:text-[#541C32] transition-colors"
          >
            {t.floatingWhatsapp.bubbleText}
          </a>
        </div>
      )}

      <div className="relative animate-eba-bounce">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping"
        />
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floatingWhatsapp.openAria}
          onClick={() =>
            trackWhatsAppClick('floating_whatsapp_fab', t.floatingWhatsapp.defaultMessage)
          }
          className="relative flex items-center justify-center w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[#C6A46A]"
        >
          <WhatsAppIcon className="w-7 h-7" />
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-5 h-5 rounded-full bg-[#B91C1C] text-white text-[11px] font-semibold border-2 border-[#FAF7F0]"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
};
