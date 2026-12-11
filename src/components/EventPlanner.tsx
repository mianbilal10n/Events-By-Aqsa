import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Check, ChevronLeft, ChevronRight, Copy, Download, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ExperienceStyle,
  isWhatsAppConfigured,
  SIGNATURE_EXPERIENCES,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface EventPlannerProps {
  preselectedOccasion?: string | null;
  preselectedStyle?: ExperienceStyle['id'] | null;
  preselectedPackage?: string | null;
  onNotify?: (msg: string) => void;
}

function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function generateICSContent(params: {
  occasion: string;
  dateISO: string;
  guestCount: string;
  styleName: string;
  cityVenue: string;
  notes: string;
}): string {
  const cleanDate = params.dateISO.replace(/-/g, '');
  const nextDateObj = new Date(params.dateISO + 'T00:00:00');
  nextDateObj.setDate(nextDateObj.getDate() + 1);
  const nextDateClean = formatDateISO(nextDateObj).replace(/-/g, '');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const summary = `Events by Aqsa — ${params.occasion || 'Celebration'} Save the Date`;
  const description = [
    `Occasion: ${params.occasion || 'To be confirmed'}`,
    `Style Direction: ${params.styleName || 'To be confirmed'}`,
    `Guest Range: ${params.guestCount || 'To be confirmed'}`,
    params.cityVenue ? `City / Venue: ${params.cityVenue}` : '',
    params.notes ? `Notes: ${params.notes}` : '',
    'Planned with Events by Aqsa — Plan · Design · Celebrate',
  ]
    .filter(Boolean)
    .join('\\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Events by Aqsa//Event Planner//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:eba-${cleanDate}-${Date.now()}@eventsbyaqsa`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${nextDateClean}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    params.cityVenue ? `LOCATION:${params.cityVenue}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
    .filter(Boolean)
    .join('\r\n');
}

export const EventPlanner: React.FC<EventPlannerProps> = ({
  preselectedOccasion,
  preselectedStyle,
  preselectedPackage,
  onNotify,
}) => {
  const { language, t, isRTL } = useLanguage();
  const [step, setStep] = useState<number>(1);
  const [occasion, setOccasion] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [guestCount, setGuestCount] = useState<string>('');
  const [styleId, setStyleId] = useState<ExperienceStyle['id'] | ''>('');
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [cityVenue, setCityVenue] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submittedPreview, setSubmittedPreview] = useState<boolean>(false);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewYear, setViewYear] = useState<number>(today.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(today.getMonth());

  useEffect(() => {
    if (preselectedOccasion) {
      setOccasion(preselectedOccasion);
      setErrorMsg('');
    }
  }, [preselectedOccasion]);

  useEffect(() => {
    if (preselectedStyle) {
      setStyleId(preselectedStyle);
      setErrorMsg('');
    }
  }, [preselectedStyle]);

  useEffect(() => {
    if (preselectedPackage) {
      setNotes((prev) => {
        const tag = `Interested Package Tier: ${preselectedPackage}`;
        return prev.includes(tag) ? prev : prev ? `${tag}\n${prev}` : tag;
      });
    }
  }, [preselectedPackage]);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; iso: string; disabled: boolean }> = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push({ day: null, iso: `empty-${i}`, disabled: true });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(viewYear, viewMonth, d);
      const iso = formatDateISO(dateObj);
      cells.push({
        day: d,
        iso,
        disabled: dateObj < today,
      });
    }
    return cells;
  }, [viewYear, viewMonth, today]);

  const selectedStyleObj = SIGNATURE_EXPERIENCES.find((s) => s.id === styleId);
  const selectedOccasionLabel =
    t.planner.occasions.find((o) => o.id === occasion)?.label || occasion;
  const selectedGuestLabel =
    t.planner.guestRanges.find((g) => g.id === guestCount)?.label || guestCount;

  const formattedMessage = useMemo(() => {
    const styleTitle = selectedStyleObj
      ? language === 'ur'
        ? selectedStyleObj.titleUr
        : selectedStyleObj.titleEn
      : '';

    if (language === 'ur') {
      return [
        'السلام علیکم Events by Aqsa! میں اپنی تقریب کی منصوبہ بندی کے لیے مشاورت چاہتا/چاہتی ہوں:',
        `• تقریب: ${selectedOccasionLabel || 'طے کرنا باقی'}`,
        `• متوقع تاریخ: ${selectedDate || 'طے کرنا باقی'}`,
        `• مہمانوں کی تعداد: ${selectedGuestLabel || 'طے کرنا باقی'}`,
        `• پسندیدہ انداز: ${styleTitle || 'طے کرنا باقی'}`,
        `• نام: ${fullName || '—'}`,
        `• رابطہ نمبر: ${phone || '—'}`,
        cityVenue ? `• شہر / وینیو: ${cityVenue}` : '',
        notes ? `• اضافی تفصیلات: ${notes}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'Assalam-o-Alaikum Events by Aqsa! I would like to inquire about planning a celebration:',
      `• Occasion: ${selectedOccasionLabel || 'To be discussed'}`,
      `• Preferred Date: ${selectedDate || 'To be discussed'}`,
      `• Expected Guests: ${selectedGuestLabel || 'To be discussed'}`,
      `• Aesthetic Style: ${styleTitle || 'To be discussed'}`,
      `• Name: ${fullName || '—'}`,
      `• Phone: ${phone || '—'}`,
      cityVenue ? `• City / Venue: ${cityVenue}` : '',
      notes ? `• Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }, [
    language,
    selectedOccasionLabel,
    selectedDate,
    selectedGuestLabel,
    selectedStyleObj,
    fullName,
    phone,
    cityVenue,
    notes,
  ]);

  const validateCurrentStep = (): boolean => {
    setErrorMsg('');
    if (step === 1 && !occasion) {
      setErrorMsg(t.planner.validationOccasion);
      return false;
    }
    if (step === 2 && !selectedDate) {
      setErrorMsg(t.planner.validationDate);
      return false;
    }
    if (step === 3 && !guestCount) {
      setErrorMsg(t.planner.validationGuests);
      return false;
    }
    if (step === 4 && !styleId) {
      setErrorMsg(t.planner.validationStyle);
      return false;
    }
    if (step === 5) {
      if (fullName.trim().length < 2) {
        setErrorMsg(t.planner.validationName);
        return false;
      }
      if (phone.replace(/[^0-9+]/g, '').length < 7) {
        setErrorMsg(t.planner.validationPhone);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(5, s + 1));
  };

  const handlePrev = () => {
    setErrorMsg('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleCopySummary = async () => {
    if (!validateCurrentStep()) return;
    setSubmittedPreview(true);
    try {
      await navigator.clipboard.writeText(formattedMessage);
      onNotify?.(t.planner.copiedToast);
    } catch {
      onNotify?.(t.planner.copiedToast);
    }
  };

  const handleDownloadICS = () => {
    if (!selectedDate) {
      setErrorMsg(t.planner.validationDate);
      return;
    }
    const styleName = selectedStyleObj ? selectedStyleObj.titleEn : '';
    const ics = generateICSContent({
      occasion: occasion || 'Celebration',
      dateISO: selectedDate,
      guestCount,
      styleName,
      cityVenue,
      notes,
    });
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Events-by-Aqsa-${(occasion || 'Event').replace(/\s+/g, '-')}-${selectedDate}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify?.(t.planner.icsDownloadedToast);
  };

  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const whatsappEnabled = isWhatsAppConfigured();
  const isStep5Valid =
    fullName.trim().length >= 2 && phone.replace(/[^0-9+]/g, '').length >= 7;

  return (
    <section
      id="planner"
      className="w-full bg-[#FAF7F0] py-20 sm:py-28 border-b border-[#E9DFD0]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#702A42]">
            {t.planner.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#541C32]">
            {t.planner.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#796D67] leading-relaxed">
            {t.planner.subtitle}
          </p>
        </div>

        {/* Inline 5-Step Wizard Frame */}
        <div className="mt-12 bg-[#FFFDF8] border border-[#C6A46A]/65 p-5 sm:p-8 lg:p-10 shadow-sm">
          {/* Progress Indicator */}
          <div aria-label="Event planner progress">
            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
              {t.planner.steps.map((label, idx) => {
                const stepNum = idx + 1;
                const active = step === stepNum;
                const completed = step > stepNum;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      if (stepNum < step) {
                        setErrorMsg('');
                        setStep(stepNum);
                      }
                    }}
                    disabled={stepNum > step}
                    className={`flex items-center gap-2 text-left shrink-0 py-1 px-1.5 transition-colors ${
                      stepNum < step ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 flex items-center justify-center text-xs font-medium border tabular-nums transition-colors ${
                        active
                          ? 'bg-[#541C32] border-[#541C32] text-[#FFFDF8]'
                          : completed
                          ? 'bg-[#C6A46A] border-[#C6A46A] text-[#28201E]'
                          : 'bg-[#FAF7F0] border-[#C6A46A]/45 text-[#796D67]'
                      }`}
                    >
                      {completed ? <Check className="w-3.5 h-3.5" /> : stepNum}
                    </span>
                    <span
                      className={`text-xs uppercase tracking-[0.1em] whitespace-nowrap ${
                        active
                          ? 'text-[#541C32] font-semibold'
                          : completed
                          ? 'text-[#28201E]'
                          : 'text-[#796D67]'
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-2 h-[2px] w-full bg-[#E9DFD0] overflow-hidden">
              <motion.div
                className="h-full bg-[#541C32]"
                animate={{ width: `${(step / 5) * 100}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Step Body */}
          <div className="mt-8 min-h-[340px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={isRTL ? 'text-right' : 'text-left'}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#541C32]">
                    {t.planner.step1Title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#796D67]">{t.planner.step1Sub}</p>

                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {t.planner.occasions.map((item) => {
                      const selected = occasion === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setOccasion(item.id);
                            setErrorMsg('');
                          }}
                          className={`px-4 py-3.5 text-sm font-medium border text-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A46A] ${
                            selected
                              ? 'bg-[#541C32] text-[#FFFDF8] border-[#541C32]'
                              : 'bg-[#FAF7F0] text-[#28201E] border-[#C6A46A]/45 hover:border-[#541C32]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={isRTL ? 'text-right' : 'text-left'}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#541C32]">
                    {t.planner.step2Title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#796D67]">{t.planner.step2Sub}</p>

                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Interactive Month Calendar */}
                    <div className="lg:col-span-7 border border-[#C6A46A]/55 bg-[#FAF7F0] p-4 sm:p-5">
                      <div className="flex items-center justify-between mb-4">
                        <button
                          type="button"
                          onClick={goToPrevMonth}
                          aria-label="Previous month"
                          className="w-9 h-9 flex items-center justify-center border border-[#C6A46A]/50 text-[#541C32] hover:bg-[#541C32] hover:text-[#FFFDF8] transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="font-display text-xl font-semibold text-[#541C32]">
                          {t.planner.months[viewMonth]} {viewYear}
                        </div>
                        <button
                          type="button"
                          onClick={goToNextMonth}
                          aria-label="Next month"
                          className="w-9 h-9 flex items-center justify-center border border-[#C6A46A]/50 text-[#541C32] hover:bg-[#541C32] hover:text-[#FFFDF8] transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center mb-2">
                        {t.planner.weekdays.map((wd) => (
                          <div
                            key={wd}
                            className="py-1 text-[11px] font-medium uppercase tracking-wider text-[#796D67]"
                          >
                            {wd}
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1">
                        {calendarCells.map((cell) => {
                          if (!cell.day) {
                            return <div key={cell.iso} className="h-10" />;
                          }
                          const isSelected = selectedDate === cell.iso;
                          return (
                            <button
                              key={cell.iso}
                              type="button"
                              disabled={cell.disabled}
                              onClick={() => {
                                setSelectedDate(cell.iso);
                                setErrorMsg('');
                              }}
                              className={`h-10 text-sm tabular-nums transition-colors ${
                                cell.disabled
                                  ? 'text-[#796D67]/35 cursor-not-allowed'
                                  : isSelected
                                  ? 'bg-[#541C32] text-[#FFFDF8] font-semibold cursor-pointer'
                                  : 'bg-[#FFFDF8] text-[#28201E] hover:bg-[#E5D3A5]/45 border border-transparent hover:border-[#C6A46A] cursor-pointer'
                              }`}
                            >
                              {cell.day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Direct Native Date Input & Selected Preview */}
                    <div className="lg:col-span-5 border border-[#E9DFD0] bg-[#FAF7F0] p-5 space-y-4">
                      <div className="flex items-center gap-2.5 text-[#541C32]">
                        <Calendar className="w-4 h-4 text-[#C6A46A]" />
                        <span className="text-xs font-medium uppercase tracking-[0.14em]">
                          {t.planner.selectedDateLabel}
                        </span>
                      </div>

                      <div className="font-display text-2xl font-semibold text-[#28201E] tabular-nums">
                        {selectedDate || t.planner.noDateSelected}
                      </div>

                      <div>
                        <label
                          htmlFor="planner-native-date"
                          className="block text-xs text-[#796D67] mb-1.5"
                        >
                          {t.planner.selectedDateLabel}
                        </label>
                        <input
                          id="planner-native-date"
                          type="date"
                          min={formatDateISO(today)}
                          value={selectedDate}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSelectedDate(val);
                            setErrorMsg('');
                            if (val) {
                              const parsed = new Date(val + 'T00:00:00');
                              if (!Number.isNaN(parsed.getTime())) {
                                setViewYear(parsed.getFullYear());
                                setViewMonth(parsed.getMonth());
                              }
                            }
                          }}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#C6A46A]/60 text-[#28201E] focus:outline-none focus:border-[#541C32]"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={isRTL ? 'text-right' : 'text-left'}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#541C32]">
                    {t.planner.step3Title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#796D67]">{t.planner.step3Sub}</p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {t.planner.guestRanges.map((range) => {
                      const selected = guestCount === range.id;
                      return (
                        <button
                          key={range.id}
                          type="button"
                          onClick={() => {
                            setGuestCount(range.id);
                            setErrorMsg('');
                          }}
                          className={`flex items-center justify-between px-5 py-5 border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#541C32] text-[#FFFDF8] border-[#541C32]'
                              : 'bg-[#FAF7F0] text-[#28201E] border-[#C6A46A]/45 hover:border-[#541C32]'
                          }`}
                        >
                          <span className="font-display text-2xl font-medium tabular-nums">
                            {range.label}
                          </span>
                          <Users
                            className={`w-5 h-5 ${
                              selected ? 'text-[#E5D3A5]' : 'text-[#C6A46A]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={isRTL ? 'text-right' : 'text-left'}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#541C32]">
                    {t.planner.step4Title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#796D67]">{t.planner.step4Sub}</p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {SIGNATURE_EXPERIENCES.map((exp) => {
                      const selected = styleId === exp.id;
                      const title = language === 'ur' ? exp.titleUr : exp.titleEn;
                      const sub = language === 'ur' ? exp.subtitleUr : exp.subtitleEn;
                      return (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => {
                            setStyleId(exp.id);
                            setErrorMsg('');
                          }}
                          className={`group text-left border transition-all cursor-pointer overflow-hidden ${
                            selected
                              ? 'border-[#541C32] ring-2 ring-[#541C32] bg-[#541C32] text-[#FFFDF8]'
                              : 'border-[#C6A46A]/55 bg-[#FAF7F0] text-[#28201E] hover:border-[#541C32]'
                          }`}
                        >
                          <ResilientImage
                            src={exp.image}
                            alt={language === 'ur' ? exp.imageAltUr : exp.imageAltEn}
                            fallbackTitle={title}
                            containerClassName="aspect-[4/3] w-full"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className={`p-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                            <div className="font-display text-xl font-semibold">{title}</div>
                            <div
                              className={`mt-1 text-xs ${
                                selected ? 'text-[#E5D3A5]' : 'text-[#796D67]'
                              }`}
                            >
                              {sub}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step-5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={isRTL ? 'text-right' : 'text-left'}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#541C32]">
                    {t.planner.step5Title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#796D67]">{t.planner.step5Sub}</p>

                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Inputs */}
                    <div className="lg:col-span-7 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="planner-name"
                            className="block text-xs font-medium uppercase tracking-[0.12em] text-[#541C32] mb-1.5"
                          >
                            {t.planner.fullNameLabel}
                          </label>
                          <input
                            id="planner-name"
                            type="text"
                            value={fullName}
                            onChange={(e) => {
                              setFullName(e.target.value);
                              setErrorMsg('');
                            }}
                            placeholder={t.planner.fullNamePlaceholder}
                            className="w-full px-4 py-3 text-sm bg-[#FAF7F0] border border-[#C6A46A]/60 text-[#28201E] focus:outline-none focus:border-[#541C32]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="planner-phone"
                            className="block text-xs font-medium uppercase tracking-[0.12em] text-[#541C32] mb-1.5"
                          >
                            {t.planner.phoneLabel}
                          </label>
                          <input
                            id="planner-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              setErrorMsg('');
                            }}
                            placeholder={t.planner.phonePlaceholder}
                            className="w-full px-4 py-3 text-sm bg-[#FAF7F0] border border-[#C6A46A]/60 text-[#28201E] focus:outline-none focus:border-[#541C32]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="planner-city"
                          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#541C32] mb-1.5"
                        >
                          {t.planner.cityVenueLabel}
                        </label>
                        <input
                          id="planner-city"
                          type="text"
                          value={cityVenue}
                          onChange={(e) => setCityVenue(e.target.value)}
                          placeholder={t.planner.cityVenuePlaceholder}
                          className="w-full px-4 py-3 text-sm bg-[#FAF7F0] border border-[#C6A46A]/60 text-[#28201E] focus:outline-none focus:border-[#541C32]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="planner-notes"
                          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#541C32] mb-1.5"
                        >
                          {t.planner.notesLabel}
                        </label>
                        <textarea
                          id="planner-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={t.planner.notesPlaceholder}
                          className="w-full px-4 py-3 text-sm bg-[#FAF7F0] border border-[#C6A46A]/60 text-[#28201E] focus:outline-none focus:border-[#541C32]"
                        />
                      </div>
                    </div>

                    {/* Live Brief Summary & Actions */}
                    <div className="lg:col-span-5 bg-[#FAF7F0] border border-[#C6A46A]/60 p-5 flex flex-col justify-between">
                      <div>
                        <h4 className="font-display text-xl font-semibold text-[#541C32]">
                          {t.planner.summaryHeading}
                        </h4>
                        <pre className="mt-3 whitespace-pre-wrap font-sans-luxury text-xs sm:text-sm text-[#28201E] leading-relaxed bg-[#FFFDF8] border border-[#E9DFD0] p-4">
                          {formattedMessage}
                        </pre>
                        <p className="mt-3 text-xs text-[#796D67] leading-relaxed">
                          {t.planner.noPricesNotice}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-col gap-2.5">
                        {whatsappEnabled && isStep5Valid && (
                          <WhatsAppButton
                            topic={selectedOccasionLabel || 'Event Planning'}
                            contextName="planner_submission"
                            customMessage={formattedMessage}
                            label={t.planner.sendWhatsappBtn}
                            variant="primary"
                            size="lg"
                            className="w-full"
                          />
                        )}

                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] bg-[#541C32] text-[#FFFDF8] hover:bg-[#702A42] transition-colors cursor-pointer"
                        >
                          <Copy className="w-4 h-4" />
                          <span>{t.planner.copySummaryBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleDownloadICS}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] bg-[#FFFDF8] text-[#541C32] border border-[#C6A46A] hover:bg-[#E5D3A5]/35 transition-colors cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          <span>{t.planner.saveDateBtn}</span>
                        </button>

                        {submittedPreview && (
                          <p role="status" className="text-xs text-[#541C32] font-medium pt-1">
                            {t.planner.copiedToast}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Inline Error Alert */}
          {errorMsg && (
            <div
              role="alert"
              className="mt-5 px-4 py-2.5 bg-[#541C32]/10 border border-[#541C32]/40 text-sm text-[#541C32] font-medium"
            >
              {errorMsg}
            </div>
          )}

          {/* Wizard Navigation Footer */}
          <div className="mt-8 pt-6 border-t border-[#E9DFD0] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className={`px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] border transition-colors ${
                step === 1
                  ? 'border-[#E9DFD0] text-[#796D67]/40 cursor-not-allowed'
                  : 'border-[#C6A46A] text-[#541C32] hover:bg-[#FAF7F0] cursor-pointer'
              }`}
            >
              {t.planner.prevBtn}
            </button>

            <div className="text-xs text-[#796D67] tabular-nums">
              {step} / 5
            </div>

            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-7 py-2.5 text-xs font-medium uppercase tracking-[0.12em] bg-[#541C32] text-[#FFFDF8] hover:bg-[#702A42] transition-colors cursor-pointer"
              >
                {t.planner.nextBtn}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDownloadICS}
                className="px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] border border-[#C6A46A] text-[#541C32] hover:bg-[#E5D3A5]/35 transition-colors cursor-pointer"
              >
                {t.planner.saveDateBtn}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
