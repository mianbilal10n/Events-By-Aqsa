import React from 'react';
import { Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EVENT_PACKAGES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  onSelectPackage,
}) => {
  const { language, t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const handlePlanPackage = (pkgName: string) => {
    onSelectPackage(pkgName);
    const el = document.querySelector('#planner');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="packages"
      className="w-full bg-[#FAF7F0] py-20 sm:py-28 border-b border-[#E9DFD0]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
            {t.packages.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#541C32]">
            {t.packages.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#796D67] leading-relaxed">
            {t.packages.subtitle}
          </p>
          <p className="mt-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C6A46A]">
            {t.packages.notice}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {EVENT_PACKAGES.map((pkg, idx) => {
            const name = language === 'ur' ? pkg.nameUr : pkg.nameEn;
            const sub = language === 'ur' ? pkg.subtitleUr : pkg.subtitleEn;
            const badge = language === 'ur' ? pkg.badgeUr : pkg.badgeEn;
            const features = language === 'ur' ? pkg.featuresUr : pkg.featuresEn;

            return (
              <motion.article
                key={pkg.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`flex flex-col justify-between p-7 sm:p-8 border transition-colors ${
                  pkg.highlighted
                    ? 'bg-[#541C32] text-[#FFFDF8] border-[#C6A46A] shadow-xl lg:-translate-y-2'
                    : 'bg-[#FFFDF8] text-[#28201E] border-[#C6A46A]/55'
                } ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-[22px]">
                    <span
                      className={`text-[11px] font-medium tracking-[0.2em] uppercase ${
                        pkg.highlighted ? 'text-[#E5D3A5]' : 'text-[#C6A46A]'
                      }`}
                    >
                      0{idx + 1} · {pkg.nameEn}
                    </span>
                    {badge && (
                      <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#E5D3A5]">
                        {badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-3 font-display text-3xl sm:text-4xl font-semibold ${
                      pkg.highlighted ? 'text-[#FFFDF8]' : 'text-[#541C32]'
                    }`}
                  >
                    {name}
                  </h3>

                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      pkg.highlighted ? 'text-[#FAF7F0]/85' : 'text-[#796D67]'
                    }`}
                  >
                    {sub}
                  </p>

                  {pkg.priceLabel && (
                    <div
                      className={`mt-4 font-display text-2xl font-medium ${
                        pkg.highlighted ? 'text-[#E5D3A5]' : 'text-[#541C32]'
                      }`}
                    >
                      {pkg.priceLabel}
                    </div>
                  )}

                  <div
                    className={`my-6 h-[1px] ${
                      pkg.highlighted ? 'bg-[#C6A46A]/45' : 'bg-[#E9DFD0]'
                    }`}
                  />

                  <ul className="space-y-3.5">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm leading-relaxed">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            pkg.highlighted ? 'text-[#E5D3A5]' : 'text-[#C6A46A]'
                          }`}
                        />
                        <span
                          className={
                            pkg.highlighted ? 'text-[#FAF7F0]/90' : 'text-[#28201E]'
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#C6A46A]/30 flex flex-col gap-3">
                  <WhatsAppButton
                    topic={pkg.whatsappTopic}
                    contextName={`package_${pkg.id}`}
                    label={t.packages.requestQuoteWhatsapp}
                    variant={pkg.highlighted ? 'champagne' : 'primary'}
                    size="md"
                    className="w-full"
                  />

                  <button
                    type="button"
                    onClick={() => handlePlanPackage(pkg.nameEn)}
                    className={`w-full px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                      pkg.highlighted
                        ? 'border-[#E5D3A5]/70 text-[#FFFDF8] hover:bg-[#702A42]'
                        : 'border-[#C6A46A] text-[#541C32] hover:bg-[#541C32] hover:text-[#FFFDF8]'
                    }`}
                  >
                    {t.packages.planWithPackage}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
