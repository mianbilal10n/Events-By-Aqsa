import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { buildWhatsAppUrl, isWhatsAppConfigured } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

interface WhatsAppQRCodeProps {
  message?: string;
}

export const WhatsAppQRCode: React.FC<WhatsAppQRCodeProps> = ({ message }) => {
  const { t } = useLanguage();
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  const configured = isWhatsAppConfigured();
  const targetUrl = buildWhatsAppUrl(
    message || t.floatingWhatsapp.defaultMessage
  );

  useEffect(() => {
    let active = true;
    if (!configured || !targetUrl) {
      setSvgMarkup('');
      return;
    }

    QRCode.toString(targetUrl, {
      type: 'svg',
      margin: 1,
      width: 148,
      color: {
        dark: '#541C32',
        light: '#FFFDF8',
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });

    return () => {
      active = false;
    };
  }, [configured, targetUrl]);

  if (!configured || !targetUrl || !svgMarkup) {
    return null;
  }

  return (
    <div className="hidden md:flex items-center gap-4 border border-[#C6A46A]/50 bg-[#FFFDF8] p-4 mt-5">
      <div
        className="w-[120px] h-[120px] shrink-0 border border-[#E9DFD0] p-1 bg-[#FFFDF8]"
        aria-label={t.contact.qrTitle}
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
      <div>
        <div className="font-display text-lg font-semibold text-[#541C32]">
          {t.contact.qrTitle}
        </div>
        <p className="mt-1 text-xs text-[#796D67] leading-relaxed max-w-[220px]">
          {t.contact.qrSubtitle}
        </p>
      </div>
    </div>
  );
};
