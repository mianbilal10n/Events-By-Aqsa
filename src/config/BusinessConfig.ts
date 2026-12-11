/**
 * CENTRALIZED BUSINESS CONFIGURATION — EVENTS BY AQSA
 * Edit values below when owner-confirmed details are ready.
 * Fields left as "[OWNER TO CONFIRM]" or "[OPTIONAL]" automatically remain
 * concealed or non-actionable so no fabricated data is ever displayed.
 */

export const PLACEHOLDER_CONFIRM = '[OWNER TO CONFIRM]';
export const PLACEHOLDER_OPTIONAL = '[OPTIONAL]';

export interface TestimonialItem {
  id: string;
  quoteEn: string;
  quoteUr: string;
  clientName: string;
  occasionEn: string;
  occasionUr: string;
  location?: string;
}

export interface ServiceItem {
  id: string;
  titleEn: string;
  titleUr: string;
  descEn: string;
  descUr: string;
  detailsEn: string;
  detailsUr: string;
  image: string;
  imageAltEn: string;
  imageAltUr: string;
  spanClass: string;
  whatsappTopic: string;
  published: boolean;
}

export interface ExperienceStyle {
  id: 'royal-elegance' | 'floral-romance' | 'modern-minimal' | 'traditional-pakistani';
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  descEn: string;
  descUr: string;
  paletteLabels: string[];
  accentColor: string;
  image: string;
  imageAltEn: string;
  imageAltUr: string;
}

export interface PortfolioItem {
  id: string;
  category:
    | 'Weddings'
    | 'Mehndi'
    | 'Mayun'
    | 'Nikkah'
    | 'Barat'
    | 'Walima'
    | 'Engagement'
    | 'Birthdays'
    | 'Bridal Showers'
    | 'Baby Showers'
    | 'Corporate Events';
  titleEn: string;
  titleUr: string;
  captionEn: string;
  captionUr: string;
  image: string;
  imageAltEn: string;
  imageAltUr: string;
  aspectClass: string;
  isEditorialConcept: boolean;
}

export interface PackageTier {
  id: 'essential' | 'signature' | 'royal';
  nameEn: string;
  nameUr: string;
  subtitleEn: string;
  subtitleUr: string;
  badgeEn?: string;
  badgeUr?: string;
  highlighted: boolean;
  priceLabel?: string;
  featuresEn: string[];
  featuresUr: string[];
  whatsappTopic: string;
}

export interface FAQItem {
  id: string;
  questionEn: string;
  questionUr: string;
  answerEn: string;
  answerUr: string;
}

export interface BusinessConfiguration {
  businessName: string;
  businessCategory: string;
  ownerName: string;
  tagline: string;
  displayPhone: string;
  whatsappNumber: string;
  city: string;
  completeAddress: string;
  serviceAreas: string;
  instagram: string;
  instagramUrl: string;
  facebook: string;
  facebookUrl: string;
  tiktok: string;
  tiktokUrl: string;
  businessEmail: string;
  workingHours: string;
  yearsOfExperience: string;
  eventsCompleted: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  instagramShowcaseImages: Array<{
    id: string;
    image: string;
    altEn: string;
    altUr: string;
  }>;
  testimonials: TestimonialItem[];
}

export const MEDIA_ASSETS = {
  heroGrandReception: '/src/assets/images/hero_grand_reception_1796982808393.jpg',
  heroMehndiCelebration: '/src/assets/images/hero_mehndi_celebration_1796982811491.jpg',
  heroFloralTablescape: '/src/assets/images/hero_floral_tablescape_1796982811934.jpg',
  aboutNikkahArch: '/src/assets/images/about_nikkah_arch_1796982809924.jpg',
  venueBeforeEmpty: '/src/assets/images/venue_before_empty_1796982810899.jpg',
  venueAfterStyled: '/src/assets/images/venue_after_styled_1796982813381.jpg',
};

export const BUSINESS_CONFIG: BusinessConfiguration = {
  businessName: 'Events by Aqsa',
  businessCategory: 'Complete Event Planner & Event Management',
  ownerName: 'Aqsa',
  tagline: 'Plan · Design · Celebrate',
  displayPhone: PLACEHOLDER_CONFIRM,
  whatsappNumber: PLACEHOLDER_CONFIRM,
  city: PLACEHOLDER_CONFIRM,
  completeAddress: PLACEHOLDER_CONFIRM,
  serviceAreas: PLACEHOLDER_CONFIRM,
  instagram: PLACEHOLDER_CONFIRM,
  instagramUrl: '',
  facebook: PLACEHOLDER_CONFIRM,
  facebookUrl: '',
  tiktok: PLACEHOLDER_CONFIRM,
  tiktokUrl: '',
  businessEmail: PLACEHOLDER_CONFIRM,
  workingHours: PLACEHOLDER_CONFIRM,
  yearsOfExperience: PLACEHOLDER_OPTIONAL,
  eventsCompleted: PLACEHOLDER_OPTIONAL,
  googleMapsEmbedUrl: '',
  googleMapsDirectionsUrl: '',
  instagramShowcaseImages: [
    {
      id: 'ig-1',
      image: MEDIA_ASSETS.heroGrandReception,
      altEn: 'Grand candlelit wedding reception concept',
      altUr: 'شمعوں سے سجی شاہانہ شادی کی تقریب کا تصور',
    },
    {
      id: 'ig-2',
      image: MEDIA_ASSETS.heroMehndiCelebration,
      altEn: 'Twilight courtyard Mehndi garlands and brass lanterns',
      altUr: 'شام کے وقت مہندی کے صحن کی آرائش',
    },
    {
      id: 'ig-3',
      image: MEDIA_ASSETS.aboutNikkahArch,
      altEn: 'Ivory floral Nikkah arch pavilion',
      altUr: 'سفید پھولوں سے آراستہ نکاح کا محراب',
    },
    {
      id: 'ig-4',
      image: MEDIA_ASSETS.heroFloralTablescape,
      altEn: 'Golden hour floral banquet tablescape',
      altUr: 'گلدستوں اور موم بتیوں سے سجی ضیافت کی میز',
    },
  ],
  // Keep empty until genuine client reviews are supplied by the owner.
  testimonials: [],
};

export function isConfiguredValue(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return (
    trimmed.length > 0 &&
    trimmed !== PLACEHOLDER_CONFIRM &&
    trimmed !== PLACEHOLDER_OPTIONAL
  );
}

export function sanitizePhoneDigits(value: string): string {
  return value.replace(/[^0-9]/g, '');
}

export function isWhatsAppConfigured(): boolean {
  return (
    isConfiguredValue(BUSINESS_CONFIG.whatsappNumber) &&
    sanitizePhoneDigits(BUSINESS_CONFIG.whatsappNumber).length >= 7
  );
}

export function isPhoneConfigured(): boolean {
  return (
    isConfiguredValue(BUSINESS_CONFIG.displayPhone) &&
    sanitizePhoneDigits(BUSINESS_CONFIG.displayPhone).length >= 7
  );
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!isWhatsAppConfigured()) return null;
  const digits = sanitizePhoneDigits(BUSINESS_CONFIG.whatsappNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(): string | null {
  if (!isPhoneConfigured()) return null;
  const cleaned = BUSINESS_CONFIG.displayPhone.replace(/[^0-9+]/g, '');
  return `tel:${cleaned}`;
}

export function trackWhatsAppClick(context: string, message: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('eba:whatsapp_click', {
      detail: {
        context,
        messageLength: message.length,
        timestamp: new Date().toISOString(),
      },
    })
  );
}

export const HERO_SLIDES = [
  {
    id: 'grand-reception',
    image: MEDIA_ASSETS.heroGrandReception,
    altEn: 'Grand Pakistani luxury wedding reception ballroom with burgundy drapes and champagne chandeliers',
    altUr: 'برگنڈی پردوں اور شیمپین فانوس کے ساتھ شاہانہ پاکستانی ولیمہ و استقبالیہ ہال',
  },
  {
    id: 'mehndi-courtyard',
    image: MEDIA_ASSETS.heroMehndiCelebration,
    altEn: 'Festive twilight Mehndi courtyard adorned with marigold garlands and brass lanterns',
    altUr: 'گیندے کے پھولوں اور پیتل کے فانوس سے آراستہ مہندی کا خوبصورت صحن',
  },
  {
    id: 'floral-tablescape',
    image: MEDIA_ASSETS.heroFloralTablescape,
    altEn: 'Luxury floral event tablescape with ivory garden roses and champagne candelabras',
    altUr: 'سفید گلابوں اور سنہری شمعدانوں سے سجی پرتعیش تقریب کی میز',
  },
];

export const OCCASIONS_MARQUEE_ITEMS = {
  en: [
    'WEDDINGS',
    'MEHNDI',
    'MAYUN',
    'NIKKAH',
    'BARAT',
    'WALIMA',
    'ENGAGEMENT',
    'BIRTHDAYS',
    'BABY SHOWERS',
    'CORPORATE EVENTS',
  ],
  ur: [
    'شادی بیاہ',
    'مہندی',
    'مایوں',
    'نکاح',
    'بارات',
    'ولیمہ',
    'منگنی',
    'سالگرہ',
    'بیبی شاور',
    'کارپوریٹ تقریبات',
  ],
};

// Proposed service categories — owner can toggle `published: false` for any unconfirmed items.
export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'complete-wedding-planning',
    titleEn: 'Complete Wedding Planning',
    titleUr: 'مکمل ویڈنگ پلاننگ',
    descEn:
      'End-to-end orchestration across all wedding chapters, uniting concept direction, timeline architecture, and seamless family hospitality.',
    descUr:
      'ابتدائی تصور سے لے کر الوداعی تقریب تک شادی کی تمام تقریبات کی جامع منصوبہ بندی اور مربوط انتظام۔',
    detailsEn:
      'Designed for families seeking a single trusted partner to shape the overall vision, sequence multi-day schedules, align aesthetic concepts, and oversee every milestone calmly.',
    detailsUr:
      'ان خاندانوں کے لیے جو ایک بااعتماد ٹیم چاہتے ہیں جو پورے شادی کے شیڈول، تھیم اور مہمان نوازی کو وقار کے ساتھ سنبھالے۔',
    image: MEDIA_ASSETS.heroGrandReception,
    imageAltEn: 'Grand wedding reception planning concept',
    imageAltUr: 'مکمل شادی کی منصوبہ بندی کا منظر',
    spanClass: 'md:col-span-2 lg:col-span-2 lg:row-span-2',
    whatsappTopic: 'Complete Wedding Planning',
    published: true,
  },
  {
    id: 'wedding-event-management',
    titleEn: 'Wedding Event Management',
    titleUr: 'ویڈنگ ایونٹ مینجمنٹ',
    descEn:
      'Structured on-ground execution, schedule discipline, and calm coordination so hosts remain present in every moment.',
    descUr:
      'تقریب کے دن منظم نگرانی، وقت کی پابندی اور پرسکون انتظام تاکہ میزبان ہر لمحے سے لطف اندوز ہو سکیں۔',
    detailsEn:
      'Focused on execution flow, entry timing, seating readiness, and real-time coordination on the day of your celebration.',
    detailsUr:
      'تقریب کے دوران آمد و رفت، نشستوں کی ترتیب اور تمام انتظامات کی بروقت نگرانی۔',
    image: MEDIA_ASSETS.venueAfterStyled,
    imageAltEn: 'Organized wedding hall management layout',
    imageAltUr: 'منظم شادی ہال کا انتظام',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Wedding Event Management',
    published: true,
  },
  {
    id: 'mehndi-mayun-planning',
    titleEn: 'Mehndi & Mayun Planning',
    titleUr: 'مہندی اور مایوں کی منصوبہ بندی',
    descEn:
      'Joyful, heritage-inspired courtyard gatherings layered with warm lighting, vibrant florals, and lively celebration flow.',
    descUr:
      'روایتی رنگوں، گیندے کے پھولوں، روشن فانوسوں اور خوشگوار ماحول کے ساتھ مہندی اور مایوں کا اہتمام۔',
    detailsEn:
      'From intimate yellow-toned Mayun afternoons to lantern-lit Mehndi evenings curated for music, family rituals, and memorable photographs.',
    detailsUr:
      'گھریلو مایوں کی سادگی سے لے کر روشن مہندی کی راتوں تک روایتی انداز کی خوبصورت ترتیب۔',
    image: MEDIA_ASSETS.heroMehndiCelebration,
    imageAltEn: 'Courtyard Mehndi setup with marigold garlands',
    imageAltUr: 'مہندی کے صحن کی روایتی آرائش',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Mehndi & Mayun Planning',
    published: true,
  },
  {
    id: 'nikkah-ceremony-planning',
    titleEn: 'Nikkah Ceremony Planning',
    titleUr: 'نکاح کی تقریب کی منصوبہ بندی',
    descEn:
      'Serene, dignified ceremony environments featuring ivory florals, graceful seating, and unhurried ritual pacing.',
    descUr:
      'سفید پھولوں، باوقار نشستوں اور پرسکون ماحول کے ساتھ نکاح کی بابرکت تقریب کا خوبصورت انعقاد۔',
    detailsEn:
      'Crafted around reverence and intimacy—soft drapery, curated floral arches, and thoughtful guest seating arrangements.',
    detailsUr:
      'نکاح کی پاکیزہ روح کے مطابق نفیس آرائش اور مہمانوں کے لیے باسہولت انتظامات۔',
    image: MEDIA_ASSETS.aboutNikkahArch,
    imageAltEn: 'Ivory floral Nikkah arch setting',
    imageAltUr: 'نکاح کے لیے سفید پھولوں کی محراب',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Nikkah Ceremony Planning',
    published: true,
  },
  {
    id: 'barat-walima-management',
    titleEn: 'Barat & Walima Management',
    titleUr: 'بارات اور ولیمہ مینجمنٹ',
    descEn:
      'Grand-scale reception orchestration balancing regal stage presence, dining choreography, and welcoming hospitality.',
    descUr:
      'بارات اور ولیمہ کی بڑی تقریبات میں شاہانہ اسٹیج، ضیافت کی ترتیب اور مہمان نوازی کا بہترین توازن۔',
    detailsEn:
      'Structured coordination for welcome rituals, stage design, banquet seating flow, and grand entrance moments.',
    detailsUr:
      'استقبال، اسٹیج کی دلکشی اور ضیافت کے مکمل نظام کی پیشہ ورانہ دیکھ بھال۔',
    image: MEDIA_ASSETS.heroGrandReception,
    imageAltEn: 'Grand Barat and Walima reception hall',
    imageAltUr: 'بارات اور ولیمہ ہال کی آرائش',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Barat & Walima Management',
    published: true,
  },
  {
    id: 'engagement-celebrations',
    titleEn: 'Engagement Celebrations',
    titleUr: 'منگنی کی تقریبات',
    descEn:
      'Refined ring ceremonies and intimate family dinners styled with understated romance and warm candlelit detail.',
    descUr:
      'منگنی اور بات پکی کی تقریبات کے لیے رومانوی ماحول، شمعوں کی روشنی اور نفیس آرائش۔',
    detailsEn:
      'Tailored for drawing-room gatherings, private lounges, or garden terraces celebrating a couple’s first milestone.',
    detailsUr:
      'نئے سفر کے آغاز کی خوشی کے لیے گھریلو یا باغیچے کی تقریب کا دلکش تصور۔',
    image: MEDIA_ASSETS.heroFloralTablescape,
    imageAltEn: 'Candlelit engagement dinner tablescape',
    imageAltUr: 'منگنی کی ضیافت کی آرائش',
    spanClass: 'md:col-span-2 lg:col-span-2',
    whatsappTopic: 'Engagement Celebrations',
    published: true,
  },
  {
    id: 'birthday-party-planning',
    titleEn: 'Birthday Party Planning',
    titleUr: 'سالگرہ کی تقریب کی منصوبہ بندی',
    descEn:
      'Milestone birthdays and bespoke thematic gatherings planned with cohesive tablescapes, flow, and delightful guest moments.',
    descUr:
      'بچوں اور بڑوں کی سالگرہ کی تقریبات کے لیے منفرد تھیمز، میزوں کی سجاوٹ اور خوشگوار انتظامات۔',
    detailsEn:
      'Thoughtfully tailored themes for children’s milestones, intimate milestone dinners, and family celebrations.',
    detailsUr:
      'ہر عمر کی سالگرہ کے لیے حسبِ منشا موضوع اور پرمسرت ماحول کی تیاری۔',
    image: MEDIA_ASSETS.heroFloralTablescape,
    imageAltEn: 'Styled birthday celebration table setup',
    imageAltUr: 'سالگرہ کی میز کی سجاوٹ',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Birthday Party Planning',
    published: true,
  },
  {
    id: 'bridal-shower-planning',
    titleEn: 'Bridal Shower Planning',
    titleUr: 'برائیڈل شاور پلاننگ',
    descEn:
      'Soft dusty-rose afternoons, curated tea tables, and photogenic backdrops celebrating the bride-to-be.',
    descUr:
      'دلہن کے اعزاز میں گلابی اور شیمپین رنگوں سے سجی پرمسرت محفل اور خوبصورت فوٹو بیک ڈراپ۔',
    detailsEn:
      'Delicate floral styling, personalized place settings, and relaxed scheduling for close friends and family.',
    detailsUr:
      'قریبی دوستوں اور خاندان کے لیے دلکش چائے کی میز اور یادگار سجاوٹ۔',
    image: MEDIA_ASSETS.heroFloralTablescape,
    imageAltEn: 'Dusty rose and ivory bridal shower table',
    imageAltUr: 'برائیڈل شاور کی خوبصورت میز',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Bridal Shower Planning',
    published: true,
  },
  {
    id: 'baby-shower-planning',
    titleEn: 'Baby Shower Planning',
    titleUr: 'بیبی شاور پلاننگ',
    descEn:
      'Gentle, warm-toned family gatherings designed around welcoming comfort, soft florals, and keepsake moments.',
    descUr:
      'ننھے مہمان کی آمد کی خوشی میں نرم رنگوں، پھولوں اور پُرسکون خاندانی ماحول کی منصوبہ بندی۔',
    detailsEn:
      'Calm, inviting spaces styled in cream, sage, or blush with thoughtful seating and celebration touches.',
    detailsUr:
      'خاندان کی خوشیوں کے لیے ملائم رنگوں اور آرام دہ نشستوں کا اہتمام۔',
    image: MEDIA_ASSETS.aboutNikkahArch,
    imageAltEn: 'Soft ivory floral baby shower backdrop',
    imageAltUr: 'بیبی شاور کے لیے سفید پھولوں کی آرائش',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Baby Shower Planning',
    published: true,
  },
  {
    id: 'corporate-event-management',
    titleEn: 'Corporate Event Management',
    titleUr: 'کارپوریٹ ایونٹ مینجمنٹ',
    descEn:
      'Polished galas, executive dinners, and brand gatherings delivered with punctual precision and refined presentation.',
    descUr:
      'کارپوریٹ ڈنر، لانچز اور رسمی تقریبات کا باوقار، منظم اور پیشہ ورانہ انعقاد۔',
    detailsEn:
      'Structured scheduling, stage presentation, and cohesive hospitality aligned with professional brand standards.',
    detailsUr:
      'ادارے کے معیار کے مطابق پروقار ماحول اور وقت کی مکمل پابندی۔',
    image: MEDIA_ASSETS.venueAfterStyled,
    imageAltEn: 'Formal corporate gala ballroom layout',
    imageAltUr: 'کارپوریٹ گالا تقریب کا منظر',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Corporate Event Management',
    published: true,
  },
  {
    id: 'event-decoration-styling',
    titleEn: 'Event Decoration & Styling',
    titleUr: 'ایونٹ ڈیکوریشن اور اسٹائلنگ',
    descEn:
      'Cohesive visual storytelling through bespoke color palettes, textile draping, ambient lighting, and sculptural staging.',
    descUr:
      'رنگوں کے حسین امتزاج، مخملی پردوں، مدھم روشنیوں اور اسٹیج کی منفرد تخلیق۔',
    detailsEn:
      'Custom concept boards translated into balanced spatial styling that photographs naturally from every angle.',
    detailsUr:
      'ہر تقریب کے مزاج کے مطابق دلکش اسٹیج اور فضا کی مکمل آرائش۔',
    image: MEDIA_ASSETS.heroGrandReception,
    imageAltEn: 'Luxury event decoration with velvet drapes and floral arch',
    imageAltUr: 'ایونٹ ڈیکوریشن اور اسٹیج کی سجاوٹ',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Event Decoration & Styling',
    published: true,
  },
  {
    id: 'venue-styling-coordination',
    titleEn: 'Venue Styling & Coordination',
    titleUr: 'وینیو اسٹائلنگ اور کوآرڈینیشن',
    descEn:
      'Transforming blank architectural halls, lawns, and heritage courtyards into cohesive, welcoming celebration spaces.',
    descUr:
      'خالی ہالز، لانز اور تاریخی صحنوں کو تقریب کی روح کے مطابق ایک دلکش منظر میں ڈھالنا۔',
    detailsEn:
      'Floor-plan flow, lighting direction, focal zones, and seamless transformation from empty hall to celebration.',
    detailsUr:
      'جگہ کی ساخت کے مطابق نشستوں، روشنیوں اور راستوں کی بہترین ترتیب۔',
    image: MEDIA_ASSETS.venueBeforeEmpty,
    imageAltEn: 'Heritage architectural ballroom prepared for transformation',
    imageAltUr: 'تقریب کے لیے تیار کردہ وینیو ہال',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Venue Styling & Coordination',
    published: true,
  },
  {
    id: 'floral-event-design',
    titleEn: 'Floral Event Design',
    titleUr: 'فلورل ایونٹ ڈیزائن',
    descEn:
      'Lush botanical installations, suspended canopies, aisle meadows, and organic table arrangements tailored to season.',
    descUr:
      'تازہ پھولوں کی محرابیں، میزوں کے گلدستے اور قدرتی حسن سے بھرپور نباتاتی آرائش۔',
    detailsEn:
      'Thoughtfully layered florals combining texture, height variation, and subtle fragrance across ceremony and dining tables.',
    detailsUr:
      'موسمی پھولوں اور خوشبودار کلیوں سے سجی دلکش محرابیں اور گلدستے۔',
    image: MEDIA_ASSETS.heroFloralTablescape,
    imageAltEn: 'Luxury floral table centerpiece design',
    imageAltUr: 'تازہ پھولوں سے آراستہ میز',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Floral Event Design',
    published: true,
  },
  {
    id: 'private-celebrations',
    titleEn: 'Private Celebrations',
    titleUr: 'نجی اور خاندانی تقریبات',
    descEn:
      'Intimate anniversaries, housewarmings, and family milestones planned with warmth, discretion, and refined detail.',
    descUr:
      'سالگرہ، دعوتوں اور نجی خاندانی خوشیوں کے لیے باوقار اور پرسکون انتظامات۔',
    detailsEn:
      'Bespoke support for private residences and boutique venues where personal attention makes every guest feel cherished.',
    detailsUr:
      'گھریلو اور محدود تقریبات کے لیے خاص توجہ اور نفیس مہمان نوازی۔',
    image: MEDIA_ASSETS.heroMehndiCelebration,
    imageAltEn: 'Intimate courtyard private celebration ambiance',
    imageAltUr: 'نجی خاندانی تقریب کا گرم جوش ماحول',
    spanClass: 'md:col-span-1 lg:col-span-1',
    whatsappTopic: 'Private Celebrations',
    published: true,
  },
];

export const SIGNATURE_EXPERIENCES: ExperienceStyle[] = [
  {
    id: 'royal-elegance',
    titleEn: 'Royal Elegance',
    titleUr: 'شاہانہ وقار',
    subtitleEn: 'Deep Burgundy · Champagne Gold · Crystal Candlelight',
    subtitleUr: 'گہرا برگنڈی · شیمپین گولڈ · کرسٹل روشنی',
    descEn:
      'Grand architectural symmetry, velvet drapery, towering crystal chandeliers, and candlelit banquet tables crafted for Barat, Walima, and black-tie galas.',
    descUr:
      'مخملی پردوں، جھلملاتے فانوسوں اور شمعوں کی روشنی کے ساتھ بارات اور ولیمہ کے لیے شاہانہ ماحول۔',
    paletteLabels: ['Deep Burgundy', 'Champagne Gold', 'Warm Ivory'],
    accentColor: '#541C32',
    image: MEDIA_ASSETS.heroGrandReception,
    imageAltEn: 'Royal Elegance wedding reception in burgundy and champagne gold',
    imageAltUr: 'شاہانہ وقار تھیم پر مبنی استقبالیہ ہال',
  },
  {
    id: 'floral-romance',
    titleEn: 'Floral Romance',
    titleUr: 'پھولوں کی رومانویت',
    subtitleEn: 'Dusty Rose · Garden Ivory · Golden Hour Glow',
    subtitleUr: 'ڈسٹی روز · ہاتھی دانت · سنہری روشنی',
    descEn:
      'Abundant garden roses, organic tablescapes, brass candelabras, and sun-dappled linens suited to Nikkah mornings, engagements, and bridal showers.',
    descUr:
      'تازہ گلابوں، ملائم رنگوں اور قدرتی روشنی کے ساتھ نکاح، منگنی اور برائیڈل شاور کے لیے دلکش انداز۔',
    paletteLabels: ['Dusty Rose', 'Garden Ivory', 'Soft Gold'],
    accentColor: '#D8B2B5',
    image: MEDIA_ASSETS.heroFloralTablescape,
    imageAltEn: 'Floral Romance luxury banquet table with garden roses',
    imageAltUr: 'پھولوں کی رومانویت تھیم پر سجی میز',
  },
  {
    id: 'modern-minimal',
    titleEn: 'Modern Minimal',
    titleUr: 'جدید سادگی',
    subtitleEn: 'Sculptural Cream · Warm Limestone · Architectural Lines',
    subtitleUr: 'سفید سنگِ مرمر · صاف لکیریں · پُرسکون فضا',
    descEn:
      'Clean architectural silhouettes, monochrome ivory florals, sheer silk draping, and restrained gold geometry for contemporary Nikkah ceremonies and private soirées.',
    descUr:
      'جدید طرزِ تعمیر، سفید آرکڈز اور نفیس سادگی کے ساتھ باوقار نکاح اور نجی تقریبات کا خوبصورت امتزاج۔',
    paletteLabels: ['Warm Ivory', 'Soft Beige', 'Brushed Brass'],
    accentColor: '#C6A46A',
    image: MEDIA_ASSETS.aboutNikkahArch,
    imageAltEn: 'Modern Minimal ivory Nikkah pavilion with clean arch',
    imageAltUr: 'جدید سادگی تھیم پر مبنی نکاح پویلین',
  },
  {
    id: 'traditional-pakistani',
    titleEn: 'Traditional Pakistani',
    titleUr: 'پاکستانی روایتی انداز',
    subtitleEn: 'Marigold Garlands · Hammered Brass · Heritage Courtyard',
    subtitleUr: 'گیندے کے ہار · پیتل کے فانوس · روایتی صحن',
    descEn:
      'Celebratory warmth rooted in South Asian heritage—suspended marigold and rose strands, brass lanterns, woven carpets, and vibrant twilight hospitality.',
    descUr:
      'برصغیر کی خوبصورت روایات، گیندے کے ہاروں، قالینوں اور روشن فانوسوں کے ساتھ یادگار مہندی اور مایوں۔',
    paletteLabels: ['Marigold Amber', 'Wine Red', 'Antique Brass'],
    accentColor: '#702A42',
    image: MEDIA_ASSETS.heroMehndiCelebration,
    imageAltEn: 'Traditional Pakistani Mehndi courtyard celebration',
    imageAltUr: 'پاکستانی روایتی مہندی کا منظر',
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Weddings',
  'Mehndi',
  'Mayun',
  'Nikkah',
  'Barat',
  'Walima',
  'Engagement',
  'Birthdays',
  'Bridal Showers',
  'Baby Showers',
  'Corporate Events',
] as const;

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port-weddings-1',
    category: 'Weddings',
    titleEn: 'Crimson & Champagne Reception',
    titleUr: 'شامِ استقبالیہ — برگنڈی اور شیمپین',
    captionEn: 'Editorial concept · Multi-tier floral arch & candlelit banquet',
    captionUr: 'تخلیقی تصور · پھولوں کی محراب اور شمعوں سے سجی ضیافت',
    image: MEDIA_ASSETS.heroGrandReception,
    imageAltEn: 'Editorial wedding reception concept in burgundy and champagne gold',
    imageAltUr: 'شادی کی استقبالیہ تقریب کا تخلیقی منظر',
    aspectClass: 'aspect-[16/10]',
    isEditorialConcept: true,
  },
  {
    id: 'port-mehndi-1',
    category: 'Mehndi',
    titleEn: 'Twilight Marigold Courtyard',
    titleUr: 'مہندی کی روشن شام',
    captionEn: 'Editorial concept · Suspended garlands & hammered brass lanterns',
    captionUr: 'تخلیقی تصور · گیندے کے ہار اور پیتل کے فانوس',
    image: MEDIA_ASSETS.heroMehndiCelebration,
    imageAltEn: 'Editorial Mehndi courtyard celebration concept',
    imageAltUr: 'مہندی کے صحن کا تخلیقی منظر',
    aspectClass: 'aspect-[4/3]',
    isEditorialConcept: true,
  },
  {
    id: 'port-nikkah-1',
    category: 'Nikkah',
    titleEn: 'Ivory Orchid Pavilion',
    titleUr: 'سفید پھولوں میں نکاح',
    captionEn: 'Editorial concept · Sculptural floral arch & marble aisle',
    captionUr: 'تخلیقی تصور · سفید آرکڈز اور سنگِ مرمر کی راہداری',
    image: MEDIA_ASSETS.aboutNikkahArch,
    imageAltEn: 'Editorial Nikkah ceremony pavilion concept',
    imageAltUr: 'نکاح کی تقریب کا تخلیقی منظر',
    aspectClass: 'aspect-[3/4]',
    isEditorialConcept: true,
  },
  {
    id: 'port-walima-1',
    category: 'Walima',
    titleEn: 'Golden Hour Garden Banquet',
    titleUr: 'سنہری روشنی میں ولیمہ',
    captionEn: 'Editorial concept · Garden roses, candelabras & textured linens',
    captionUr: 'تخلیقی تصور · باغیچے کے گلاب اور شمعدان',
    image: MEDIA_ASSETS.heroFloralTablescape,
    imageAltEn: 'Editorial Walima floral tablescape concept',
    imageAltUr: 'ولیمہ کی ضیافت کا تخلیقی منظر',
    aspectClass: 'aspect-[4/3]',
    isEditorialConcept: true,
  },
  {
    id: 'port-barat-1',
    category: 'Barat',
    titleEn: 'Heritage Ballroom Gala',
    titleUr: 'شاہانہ بارات ہال',
    captionEn: 'Editorial concept · Dramatic floral ceiling & chandelier lighting',
    captionUr: 'تخلیقی تصور · چھت پر پھولوں کی سجاوٹ اور فانوس',
    image: MEDIA_ASSETS.venueAfterStyled,
    imageAltEn: 'Editorial Barat ballroom floral installation concept',
    imageAltUr: 'بارات ہال کی سجاوٹ کا تخلیقی منظر',
    aspectClass: 'aspect-[16/10]',
    isEditorialConcept: true,
  },
  {
    id: 'port-mayun-1',
    category: 'Mayun',
    titleEn: 'Warm Marigold & Silk Seating',
    titleUr: 'مایوں کی روایتی نشست',
    captionEn: 'Editorial concept · Festive floor cushions & brass accents',
    captionUr: 'تخلیقی تصور · ریشمی گاؤ تکیے اور پیتل کے برتن',
    image: MEDIA_ASSETS.heroMehndiCelebration,
    imageAltEn: 'Editorial Mayun courtyard seating concept',
    imageAltUr: 'مایوں کی تقریب کا تخلیقی منظر',
    aspectClass: 'aspect-[4/3]',
    isEditorialConcept: true,
  },
  {
    id: 'port-engagement-1',
    category: 'Engagement',
    titleEn: 'Candlelit Ring Ceremony Table',
    titleUr: 'منگنی کی پُروقار میز',
    captionEn: 'Editorial concept · Taper candles & blush ranunculus',
    captionUr: 'تخلیقی تصور · لمبی شمعیں اور گلابی پھول',
    image: MEDIA_ASSETS.heroFloralTablescape,
    imageAltEn: 'Editorial engagement tablescape concept',
    imageAltUr: 'منگنی کی ضیافت کا تخلیقی منظر',
    aspectClass: 'aspect-[4/3]',
    isEditorialConcept: true,
  },
  {
    id: 'port-bridal-1',
    category: 'Bridal Showers',
    titleEn: 'Dusty Rose Afternoon Soirée',
    titleUr: 'برائیڈل شاور کی محفل',
    captionEn: 'Editorial concept · Soft rose florals & porcelain place settings',
    captionUr: 'تخلیقی تصور · گلابی گلدستے اور نفیس برتن',
    image: MEDIA_ASSETS.heroFloralTablescape,
    imageAltEn: 'Editorial bridal shower table setting concept',
    imageAltUr: 'برائیڈل شاور کا تخلیقی منظر',
    aspectClass: 'aspect-[4/3]',
    isEditorialConcept: true,
  },
  {
    id: 'port-baby-1',
    category: 'Baby Showers',
    titleEn: 'Serene Cream Canopy',
    titleUr: 'بیبی شاور کی نرم فضا',
    captionEn: 'Editorial concept · Soft ivory drapery & gentle floral arch',
    captionUr: 'تخلیقی تصور · ہاتھی دانت کے رنگ کے پردے اور پھول',
    image: MEDIA_ASSETS.aboutNikkahArch,
    imageAltEn: 'Editorial baby shower ivory arch concept',
    imageAltUr: 'بیبی شاور کا تخلیقی منظر',
    aspectClass: 'aspect-[3/4]',
    isEditorialConcept: true,
  },
  {
    id: 'port-birthday-1',
    category: 'Birthdays',
    titleEn: 'Milestone Dinner Setting',
    titleUr: 'سالگرہ کی خاص ضیافت',
    captionEn: 'Editorial concept · Intimate banquet & personalized place cards',
    captionUr: 'تخلیقی تصور · ذاتی کارڈز اور شمعوں کی روشنی',
    image: MEDIA_ASSETS.heroFloralTablescape,
    imageAltEn: 'Editorial milestone birthday dinner setting',
    imageAltUr: 'سالگرہ کی ضیافت کا تخلیقی منظر',
    aspectClass: 'aspect-[16/10]',
    isEditorialConcept: true,
  },
  {
    id: 'port-corporate-1',
    category: 'Corporate Events',
    titleEn: 'Executive Ballroom Banquet',
    titleUr: 'کارپوریٹ گالا ڈنر',
    captionEn: 'Editorial concept · Architectural staging & formal dining layout',
    captionUr: 'تخلیقی تصور · باوقار اسٹیج اور ضیافت کی ترتیب',
    image: MEDIA_ASSETS.venueAfterStyled,
    imageAltEn: 'Editorial corporate gala ballroom setup',
    imageAltUr: 'کارپوریٹ تقریب کا تخلیقی منظر',
    aspectClass: 'aspect-[16/10]',
    isEditorialConcept: true,
  },
];

// Proposed package tiers — no invented prices; tailored upon owner consultation.
export const EVENT_PACKAGES: PackageTier[] = [
  {
    id: 'essential',
    nameEn: 'Essential',
    nameUr: 'ایسینشل',
    subtitleEn: 'For smaller and intimate celebrations',
    subtitleUr: 'محدود اور گھریلو تقریبات کے لیے',
    highlighted: false,
    featuresEn: [
      'Initial concept and theme consultation',
      'Curated color palette and styling direction',
      'Core event timeline structuring',
      'Coordinated focal backdrop or tablescape styling',
      'On-day coordination essentials as agreed',
    ],
    featuresUr: [
      'ابتدائی مشاورت اور تقریب کے موضوع کا انتخاب',
      'مخصوص رنگوں اور آرائش کی سمت کا تعین',
      'تقریب کے بنیادی ٹائم لائن کی تیاری',
      'اسٹیج یا میزوں کی منتخب آرائش',
      'طے شدہ دائرہ کار کے مطابق تقریب کے دن کی نگرانی',
    ],
    whatsappTopic: 'Essential Event Planning Package',
  },
  {
    id: 'signature',
    nameEn: 'Signature',
    nameUr: 'سگنیچر',
    subtitleEn: 'For beautifully coordinated special occasions',
    subtitleUr: 'خوبصورتی سے مربوط خاص تقریبات کے لیے',
    badgeEn: 'Signature Choice',
    badgeUr: 'نمایاں انتخاب',
    highlighted: true,
    featuresEn: [
      'Comprehensive celebration concept and moodboarding',
      'Bespoke floral and venue styling architecture',
      'Structured guest flow and floor-plan layout',
      'Dedicated coordination across agreed event elements',
      'Full event-day management from setup through closing',
    ],
    featuresUr: [
      'مکمل تخلیقی تصور اور موڈ بورڈ کی تیاری',
      'پھولوں اور وینیو کی منفرد اسٹائلنگ',
      'مہمانوں کی آمد اور نشستوں کی منظم منصوبہ بندی',
      'طے شدہ تمام انتظامات کے درمیان مکمل ہم آہنگی',
      'تیاری سے اختتام تک تقریب کی مکمل دیکھ بھال',
    ],
    whatsappTopic: 'Signature Event Planning Package',
  },
  {
    id: 'royal',
    nameEn: 'Royal',
    nameUr: 'رائل',
    subtitleEn: 'For grand and elaborate celebrations',
    subtitleUr: 'شاندار اور وسیع پیمانے کی تقریبات کے لیے',
    highlighted: false,
    featuresEn: [
      'Full-scale wedding or multi-function planning direction',
      'Layered custom installations, florals, and ambient lighting',
      'Detailed schedule choreography across multiple events',
      'Guest hospitality flow and welcome experience curation',
      'Dedicated senior coordination presence throughout celebrations',
    ],
    featuresUr: [
      'مکمل شادی یا متعدد تقریبات کی جامع منصوبہ بندی',
      'شاندار فلورا، روشنیوں اور اسٹیج کی خصوصی تنصیبات',
      'مختلف تقریبات کے درمیان مربوط شیڈولنگ',
      'مہمان نوازی اور استقبال کے تجربے کی خاص ترتیب',
      'ہر تقریب میں مرکزی منصوبہ بندی ٹیم کی مکمل موجودگی',
    ],
    whatsappTopic: 'Royal Event Planning Package',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    questionEn: 'How early should I book an event planner?',
    questionUr: 'تقریب کی منصوبہ بندی کے لیے کتنی پہلے رابطہ کرنا بہتر ہے؟',
    answerEn:
      'Reaching out as soon as your occasion window or preferred venue is in mind gives the most room for thoughtful concept development and structured coordination. Both advance wedding bookings and shorter celebration timelines can be discussed during your initial inquiry.',
    answerUr:
      'تقریب کی متوقع تاریخ یا وینیو طے ہوتے ہی رابطہ کرنا تخلیقی تصور اور منظم تیاری کے لیے بہترین رہتا ہے، تاہم کم وقت میں ہونے والی تقریبات کے لیے بھی مشاورت کی جا سکتی ہے۔',
  },
  {
    id: 'faq-2',
    questionEn: 'Can I plan multiple wedding functions together?',
    questionUr: 'کیا شادی کی تمام تقریبات کی منصوبہ بندی ایک ساتھ کروائی جا سکتی ہے؟',
    answerEn:
      'Yes. Multi-function celebrations—such as Mayun, Mehndi, Nikkah, Barat, and Walima—can be planned under one cohesive schedule so every event retains its own distinct character while staying seamlessly organized.',
    answerUr:
      'جی ہاں، مایوں، مہندی، نکاح، بارات اور ولیمہ سمیت تمام تقریبات کی منصوبہ بندی ایک مربوط نظام کے تحت کی جا سکتی ہے تاکہ ہر فنکشن منفرد اور منظم رہے۔',
  },
  {
    id: 'faq-3',
    questionEn: 'Do you offer customized event concepts?',
    questionUr: 'کیا ہر تقریب کے لیے حسبِ منشا منفرد تھیم تیار کی جاتی ہے؟',
    answerEn:
      'Yes. Every concept is tailored around your occasion, cultural traditions, color preferences, venue architecture, and guest comfort rather than relying on repetitive templates.',
    answerUr:
      'جی ہاں، ہر تقریب کا تصور آپ کے ذوق، روایات، رنگوں کے انتخاب اور وینیو کی ساخت کے مطابق خاص طور پر تیار کیا جاتا ہے۔',
  },
  {
    id: 'faq-4',
    questionEn: 'Can I share my own inspiration photographs?',
    questionUr: 'کیا میں اپنی پسند کی تصاویر یا آئیڈیاز شیئر کر سکتا/سکتی ہوں؟',
    answerEn:
      'Certainly. Sharing inspiration boards, floral styles, color swatches, or personal references is warmly welcomed and helps align the creative direction with your exact vision.',
    answerUr:
      'یقیناً! آپ کی شیئر کردہ تصاویر، رنگ اور حوالہ جات آپ کے ذوق کو سمجھنے اور اسے حقیقت کا روپ دینے میں بہت مددگار ثابت ہوتے ہیں۔',
  },
  {
    id: 'faq-5',
    questionEn: 'Can you help coordinate different event arrangements?',
    questionUr: 'کیا آپ تقریب کے مختلف انتظامات کے درمیان کوآرڈینیشن میں مدد کرتی ہیں؟',
    answerEn:
      'Yes. Based on your confirmed planning scope, coordination covers design alignment, timeline sequencing, and structured oversight across the agreed event arrangements.',
    answerUr:
      'جی ہاں، طے شدہ دائرہ کار کے مطابق آرائش، ٹائم لائن اور مختلف انتظامات کے درمیان مکمل ہم آہنگی فراہم کی جاتی ہے۔',
  },
  {
    id: 'faq-6',
    questionEn: 'How can I request a quotation?',
    questionUr: 'تقریب کا تخمینہ یا کوٹیشن کیسے حاصل کی جا سکتی ہے؟',
    answerEn:
      'Quotations are prepared after understanding your occasion, date, guest count, venue, and preferred styling tier. Complete the five-step Event Planner above or reach out via the Contact section once consultation channels are confirmed.',
    answerUr:
      'تقریب کی نوعیت، تاریخ، مہمانوں کی تعداد اور پسندیدہ انداز جاننے کے بعد تفصیلی مشاورت کی جاتی ہے۔ اوپر موجود فائیو اسٹیپ ایونٹ پلانر مکمل کر کے اپنی تفصیلات تیار کریں۔',
  },
  {
    id: 'faq-7',
    questionEn: 'Do you manage both small and large celebrations?',
    questionUr: 'کیا چھوٹی گھریلو اور بڑی شاہانہ دونوں طرح کی تقریبات کا انتظام کیا جاتا ہے؟',
    answerEn:
      'Yes. Whether you are hosting an intimate Nikkah, bridal shower, or family milestone, or organizing a grand wedding reception or corporate gathering, planning support scales to fit your celebration.',
    answerUr:
      'جی ہاں، چاہے مختصر گھریلو نکاح و سالگرہ ہو یا بڑے پیمانے پر بارات، ولیمہ یا کارپوریٹ تقریب، ہر سطح پر مکمل توجہ دی جاتی ہے۔',
  },
];
