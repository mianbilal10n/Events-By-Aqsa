import React from 'react';
import { ExternalLink } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  isConfiguredValue,
  SERVICES_LIST,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { EventsByAqsaLogo } from './EventsByAqsaLogo';
import { WhatsAppButton } from './WhatsAppButton';

export const Footer: React.FC = () => {
  const { language, t, isRTL } = useLanguage();

  const quickLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#experiences', label: t.nav.experiences },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#planner', label: t.nav.planner },
    { href: '#packages', label: t.nav.packages },
    { href: '#contact', label: t.nav.contact },
  ];

  const featuredServices = SERVICES_LIST.filter((s) => s.published).slice(0, 6);

  const socialLinks = [
    {
      name: 'Instagram',
      handle: BUSINESS_CONFIG.instagram,
      url:
        BUSINESS_CONFIG.instagramUrl ||
        (isConfiguredValue(BUSINESS_CONFIG.instagram)
          ? `https://www.instagram.com/${BUSINESS_CONFIG.instagram.replace(/^@/, '')}/`
          : ''),
    },
    {
      name: 'Facebook',
      handle: BUSINESS_CONFIG.facebook,
      url: BUSINESS_CONFIG.facebookUrl,
    },
    {
      name: 'TikTok',
      handle: BUSINESS_CONFIG.tiktok,
      url: BUSINESS_CONFIG.tiktokUrl,
    },
  ].filter((item) => isConfiguredValue(item.handle) && isConfiguredValue(item.url));

  return (
    <footer className="w-full bg-[#541C32] text-[#FFFDF8] border-t border-[#C6A46A]/60 pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Crest & Wordmark */}
        <div className="flex flex-col items-center text-center pb-12 border-b border-[#C6A46A]/30">
          <EventsByAqsaLogo variant="footer" theme="gold-on-burgundy" />
          <p className="mt-3 text-xs tracking-[0.2em] uppercase text-[#E5D3A5]/85">
            {t.footer.plannerLabel}
          </p>
          <div className="mt-6">
            <WhatsAppButton
              topic="Event Planning Inquiry"
              contextName="footer_cta"
              label={t.hero.ctaWhatsapp}
              variant="champagne"
              size="md"
            />
          </div>
        </div>

        {/* Columns */}
        <div
          className={`py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[#C6A46A]/30 ${
            isRTL ? 'text-right' : 'text-left'
          }`}
        >
          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#E5D3A5]">
              {t.footer.quickNavTitle}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#FAF7F0]/85">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#E5D3A5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#E5D3A5]">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F0]/85">
              {featuredServices.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    className="hover:text-[#E5D3A5] transition-colors"
                  >
                    {language === 'ur' ? srv.titleUr : srv.titleEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Consultation & Contact Details */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#E5D3A5]">
              {t.footer.contactTitle}
            </h3>
            <dl className="mt-4 space-y-2.5 text-sm text-[#FAF7F0]/85">
              <div className="flex flex-wrap gap-2">
                <dt className="text-[#E5D3A5]/90">{t.contact.phoneLabel}:</dt>
                <dd className="tabular-nums">{BUSINESS_CONFIG.displayPhone}</dd>
              </div>
              <div className="flex flex-wrap gap-2">
                <dt className="text-[#E5D3A5]/90">{t.contact.whatsappLabel}:</dt>
                <dd className="tabular-nums">{BUSINESS_CONFIG.whatsappNumber}</dd>
              </div>
              <div className="flex flex-wrap gap-2">
                <dt className="text-[#E5D3A5]/90">{t.contact.cityLabel}:</dt>
                <dd>{BUSINESS_CONFIG.city}</dd>
              </div>
              <div className="flex flex-wrap gap-2">
                <dt className="text-[#E5D3A5]/90">{t.contact.emailLabel}:</dt>
                <dd>{BUSINESS_CONFIG.businessEmail}</dd>
              </div>
              <div className="flex flex-wrap gap-2">
                <dt className="text-[#E5D3A5]/90">{t.contact.hoursLabel}:</dt>
                <dd>{BUSINESS_CONFIG.workingHours}</dd>
              </div>
            </dl>

            {socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#E5D3A5] hover:text-[#FFFDF8] transition-colors"
                  >
                    <span>{social.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Closing Urdu Blessing & Copyright */}
        <div className="pt-8 text-center">
          <p
            dir="rtl"
            lang="ur"
            className="font-urdu text-xl sm:text-2xl text-[#E5D3A5]"
          >
            {t.footer.blessing}
          </p>
          <p className="mt-5 text-xs tracking-[0.16em] uppercase text-[#FAF7F0]/65">
            © {new Date().getFullYear()} EVENTS BY AQSA · {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};
