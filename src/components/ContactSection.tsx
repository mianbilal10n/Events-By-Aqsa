import React from 'react';
import {
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  buildTelUrl,
  BUSINESS_CONFIG,
  isConfiguredValue,
  isPhoneConfigured,
  isWhatsAppConfigured,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

interface ContactSectionProps {
  onNotify?: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNotify }) => {
  const { t, isRTL } = useLanguage();

  const phoneReady = isPhoneConfigured();
  const whatsappReady = isWhatsAppConfigured();
  const addressReady = isConfiguredValue(BUSINESS_CONFIG.completeAddress);
  const mapReady = isConfiguredValue(BUSINESS_CONFIG.googleMapsEmbedUrl);
  const directionsReady = isConfiguredValue(BUSINESS_CONFIG.googleMapsDirectionsUrl);
  const telHref = buildTelUrl();

  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify?.(t.contact.copiedSuccess);
    } catch {
      onNotify?.(t.contact.copiedSuccess);
    }
  };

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

  const showOptionalExperience = isConfiguredValue(BUSINESS_CONFIG.yearsOfExperience);
  const showOptionalEventsCount = isConfiguredValue(BUSINESS_CONFIG.eventsCompleted);

  return (
    <section
      id="contact"
      className="w-full bg-[#FAF7F0] py-20 sm:py-28 border-b border-[#E9DFD0]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#541C32]">
            {t.contact.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#796D67] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: Verified Business Info & Actions */}
          <div
            className={`lg:col-span-6 bg-[#FFFDF8] border border-[#C6A46A]/65 p-6 sm:p-8 flex flex-col justify-between ${
              isRTL ? 'text-right' : 'text-left'
            }`}
          >
            <div>
              <div className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.14em] uppercase text-[#541C32]">
                EVENTS BY AQSA
              </div>
              <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[#C6A46A]">
                {BUSINESS_CONFIG.businessCategory}
              </p>

              {(showOptionalExperience || showOptionalEventsCount) && (
                <div className="mt-4 flex flex-wrap gap-6 pt-4 border-t border-[#E9DFD0]">
                  {showOptionalExperience && (
                    <div>
                      <div className="font-display text-2xl font-semibold text-[#541C32] tabular-nums">
                        {BUSINESS_CONFIG.yearsOfExperience}
                      </div>
                    </div>
                  )}
                  {showOptionalEventsCount && (
                    <div>
                      <div className="font-display text-2xl font-semibold text-[#541C32] tabular-nums">
                        {BUSINESS_CONFIG.eventsCompleted}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <dl className="mt-6 space-y-4 border-t border-[#E9DFD0] pt-6 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[#796D67] shrink-0">
                    <Phone className="w-4 h-4 text-[#C6A46A]" />
                    <span>{t.contact.phoneLabel}</span>
                  </dt>
                  <dd className="font-medium text-[#28201E] tabular-nums">
                    {BUSINESS_CONFIG.displayPhone}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[#796D67] shrink-0">
                    <Phone className="w-4 h-4 text-[#C6A46A]" />
                    <span>{t.contact.whatsappLabel}</span>
                  </dt>
                  <dd className="font-medium text-[#28201E] tabular-nums">
                    {BUSINESS_CONFIG.whatsappNumber}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[#796D67] shrink-0">
                    <MapPin className="w-4 h-4 text-[#C6A46A]" />
                    <span>{t.contact.cityLabel}</span>
                  </dt>
                  <dd className="font-medium text-[#28201E]">{BUSINESS_CONFIG.city}</dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[#796D67] shrink-0">
                    <MapPin className="w-4 h-4 text-[#C6A46A]" />
                    <span>{t.contact.addressLabel}</span>
                  </dt>
                  <dd className="font-medium text-[#28201E]">
                    {BUSINESS_CONFIG.completeAddress}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[#796D67] shrink-0">
                    <Navigation className="w-4 h-4 text-[#C6A46A]" />
                    <span>{t.contact.serviceAreasLabel}</span>
                  </dt>
                  <dd className="font-medium text-[#28201E]">
                    {BUSINESS_CONFIG.serviceAreas}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[#796D67] shrink-0">
                    <Mail className="w-4 h-4 text-[#C6A46A]" />
                    <span>{t.contact.emailLabel}</span>
                  </dt>
                  <dd className="font-medium text-[#28201E]">
                    {BUSINESS_CONFIG.businessEmail}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-[#796D67] shrink-0">
                    <Clock className="w-4 h-4 text-[#C6A46A]" />
                    <span>{t.contact.hoursLabel}</span>
                  </dt>
                  <dd className="font-medium text-[#28201E]">
                    {BUSINESS_CONFIG.workingHours}
                  </dd>
                </div>
              </dl>

              {/* Action Buttons (Only active links when owner has configured them) */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  topic="Event Planning Consultation"
                  contextName="contact_section"
                  label={t.contact.chatWhatsappBtn}
                  variant="primary"
                  size="md"
                />

                {phoneReady && telHref && (
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.1em] border border-[#541C32] text-[#541C32] hover:bg-[#541C32] hover:text-[#FFFDF8] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{t.contact.callNowBtn}</span>
                  </a>
                )}

                {(phoneReady || whatsappReady) && (
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        phoneReady
                          ? BUSINESS_CONFIG.displayPhone
                          : BUSINESS_CONFIG.whatsappNumber
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] border border-[#C6A46A] text-[#28201E] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#541C32]" />
                    <span>{t.contact.copyNumberBtn}</span>
                  </button>
                )}

                {addressReady && (
                  <button
                    type="button"
                    onClick={() => copyText(BUSINESS_CONFIG.completeAddress)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] border border-[#C6A46A] text-[#28201E] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#541C32]" />
                    <span>{t.contact.copyAddressBtn}</span>
                  </button>
                )}

                {directionsReady && (
                  <a
                    href={BUSINESS_CONFIG.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] border border-[#C6A46A] text-[#541C32] hover:bg-[#FAF7F0] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{t.contact.getDirectionsBtn}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              {(!phoneReady || !whatsappReady || !addressReady) && (
                <p className="mt-4 text-xs text-[#796D67] leading-relaxed">
                  {t.contact.confirmPendingNote}
                </p>
              )}

              {/* Configured Social Links */}
              {socialLinks.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#E9DFD0]">
                  <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#796D67]">
                    {t.contact.socialLabel}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-[#541C32] hover:text-[#702A42] border-b border-[#C6A46A] pb-0.5"
                      >
                        <span>{social.name}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Dynamic Desktop-Only WhatsApp QR Code */}
            <WhatsAppQRCode />
          </div>

          {/* Right Panel: Embedded Map (when configured) or Editorial Placeholder */}
          <div className="lg:col-span-6 bg-[#FFFDF8] border border-[#C6A46A]/65 p-3 flex flex-col">
            {mapReady ? (
              <iframe
                title="Events by Aqsa Location Map"
                src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[380px] border-0"
                allowFullScreen
              />
            ) : (
              <div className="flex-1 min-h-[380px] bg-gradient-to-br from-[#541C32] via-[#702A42] to-[#28201E] text-[#FFFDF8] p-8 sm:p-12 flex flex-col items-center justify-center text-center border border-[#C6A46A]/45">
                <div className="w-14 h-14 rounded-full border border-[#C6A46A] flex items-center justify-center mb-5 text-[#E5D3A5]">
                  <MapPin className="w-6 h-6" />
                </div>
                <p className="text-[11px] tracking-[0.24em] uppercase text-[#E5D3A5]">
                  EVENTS BY AQSA
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium text-[#FFFDF8]">
                  {t.contact.mapPlaceholderTitle}
                </h3>
                <p className="mt-3 max-w-md text-sm text-[#FAF7F0]/80 leading-relaxed">
                  {t.contact.mapPlaceholderText}
                </p>
                <a
                  href="#planner"
                  className="mt-7 inline-flex items-center justify-center px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] bg-[#C6A46A] text-[#28201E] hover:bg-[#E5D3A5] transition-colors"
                >
                  {t.nav.planYourEvent}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
