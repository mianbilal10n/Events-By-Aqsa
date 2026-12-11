export type Language = 'en' | 'ur';

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    experiences: string;
    portfolio: string;
    planner: string;
    packages: string;
    contact: string;
    planYourEvent: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    labels: string;
    headlinePrefix: string;
    headlineHighlight: string;
    supporting: string;
    urduAccent: string;
    ctaPrimary: string;
    ctaWhatsapp: string;
    scrollLabel: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    leadParagraph: string;
    bodyParagraph: string;
    pillars: Array<{ title: string; text: string }>;
    founderLabel: string;
    captionLeft: string;
    captionRight: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    notice: string;
    exploreBtn: string;
    whatsappBtn: string;
    modalClose: string;
    modalPlanBtn: string;
    modalNote: string;
  };
  experiences: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    planStyleBtn: string;
    inquireWhatsappBtn: string;
  };
  planner: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: [string, string, string, string, string];
    step1Title: string;
    step1Sub: string;
    step2Title: string;
    step2Sub: string;
    step3Title: string;
    step3Sub: string;
    step4Title: string;
    step4Sub: string;
    step5Title: string;
    step5Sub: string;
    selectedDateLabel: string;
    noDateSelected: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    cityVenueLabel: string;
    cityVenuePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    prevBtn: string;
    nextBtn: string;
    sendWhatsappBtn: string;
    copySummaryBtn: string;
    saveDateBtn: string;
    validationOccasion: string;
    validationDate: string;
    validationGuests: string;
    validationStyle: string;
    validationName: string;
    validationPhone: string;
    summaryHeading: string;
    copiedToast: string;
    icsDownloadedToast: string;
    noPricesNotice: string;
    months: string[];
    weekdays: string[];
    occasions: Array<{ id: string; label: string }>;
    guestRanges: Array<{ id: string; label: string }>;
  };
  portfolio: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    disclaimer: string;
    viewLabel: string;
    inquireCategoryBtn: string;
    prevLabel: string;
    nextLabel: string;
    closeLabel: string;
    scrollLeft: string;
    scrollRight: string;
    categories: Record<string, string>;
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
  };
  whyUs: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    points: Array<{ title: string; desc: string }>;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: Array<{ number: string; title: string; desc: string }>;
  };
  packages: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    notice: string;
    requestQuoteWhatsapp: string;
    planWithPackage: string;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    prev: string;
    next: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  instagram: {
    eyebrow: string;
    heading: string;
    followBtn: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    phoneLabel: string;
    whatsappLabel: string;
    cityLabel: string;
    addressLabel: string;
    serviceAreasLabel: string;
    emailLabel: string;
    hoursLabel: string;
    chatWhatsappBtn: string;
    callNowBtn: string;
    copyNumberBtn: string;
    copyAddressBtn: string;
    getDirectionsBtn: string;
    qrTitle: string;
    qrSubtitle: string;
    mapPlaceholderTitle: string;
    mapPlaceholderText: string;
    socialLabel: string;
    copiedSuccess: string;
    confirmPendingNote: string;
  };
  footer: {
    blessing: string;
    quickNavTitle: string;
    servicesTitle: string;
    contactTitle: string;
    rights: string;
    plannerLabel: string;
  };
  floatingWhatsapp: {
    bubbleText: string;
    defaultMessage: string;
    closeAria: string;
    openAria: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      experiences: 'Experiences',
      portfolio: 'Portfolio',
      planner: 'Planner',
      packages: 'Packages',
      contact: 'Contact',
      planYourEvent: 'Plan Your Event',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      labels: 'COMPLETE EVENT PLANNING · EVENT DESIGN · CELEBRATIONS',
      headlinePrefix: 'Every Celebration Begins With a',
      headlineHighlight: 'Beautiful Vision',
      supporting:
        'From intimate gatherings to grand wedding celebrations, Events by Aqsa brings your ideas to life through thoughtful planning, creative event design and seamless coordination. Every detail is carefully considered to make your special moments unforgettable.',
      urduAccent: 'آپ کے خاص لمحات، ہماری خوبصورت منصوبہ بندی',
      ctaPrimary: 'Plan Your Event',
      ctaWhatsapp: 'Chat on WhatsApp',
      scrollLabel: 'Explore the Experience',
    },
    about: {
      eyebrow: 'About Events by Aqsa',
      heading: 'Thoughtfully Planned. Beautifully Celebrated.',
      leadParagraph:
        'Great celebrations feel effortless to your guests because every transition, atmosphere, and detail has been carefully orchestrated behind the scenes.',
      bodyParagraph:
        'Events by Aqsa is built around complete event planning and celebration management—not decoration alone. From initial concept curation and spatial styling to timeline discipline and warm guest flow, every element is guided with calm precision and creative care.',
      pillars: [
        {
          title: 'Thoughtful Planning',
          text: 'Structured timelines, clear communication, and purposeful sequencing tailored around your family and guests.',
        },
        {
          title: 'Creative Concepts',
          text: 'Distinct visual narratives crafted from palettes, florals, textures, and lighting that reflect your taste.',
        },
        {
          title: 'Seamless Coordination',
          text: 'Composed, organized oversight across every moving detail so you experience your celebration fully.',
        },
      ],
      founderLabel: 'Led by Aqsa · Complete Event Planning & Management',
      captionLeft: 'Serene ceremonial architecture',
      captionRight: 'Intentional tablescape curation',
    },
    services: {
      eyebrow: 'Complete Event Planning Services',
      heading: 'Curated Planning Across Every Chapter',
      subtitle:
        'An editorial collection of proposed planning and styling categories, tailored and confirmed with you during consultation.',
      notice: 'Proposed Service Categories · Scope Confirmed Per Celebration',
      exploreBtn: 'Explore',
      whatsappBtn: 'WhatsApp',
      modalClose: 'Close details',
      modalPlanBtn: 'Plan This Occasion',
      modalNote:
        'Service scope, timelines, and bespoke styling details are finalized during your personal consultation.',
    },
    experiences: {
      eyebrow: 'Signature Event Experiences',
      heading: 'Four Distinct Worlds of Celebration',
      subtitle:
        'Select an aesthetic direction to explore how space, lighting, florals, and atmosphere come together.',
      planStyleBtn: 'Select This Style in Planner',
      inquireWhatsappBtn: 'Inquire on WhatsApp',
    },
    planner: {
      eyebrow: 'Complete Event Planner',
      heading: 'Begin Designing Your Celebration',
      subtitle:
        'Share your occasion, preferred date, guest scale, and visual style to prepare a complete consultation brief or save your date.',
      steps: ['Occasion', 'Event Date', 'Guest Count', 'Event Style', 'Your Details'],
      step1Title: 'Which occasion are we planning?',
      step1Sub: 'Select the celebration you are envisioning.',
      step2Title: 'When is your celebration?',
      step2Sub: 'Choose your preferred event date from the calendar.',
      step3Title: 'Expected guest count',
      step3Sub: 'An approximate guest range helps shape spatial and planning recommendations.',
      step4Title: 'Choose your signature aesthetic',
      step4Sub: 'Select the visual direction that speaks closest to your celebration.',
      step5Title: 'Your contact & venue details',
      step5Sub: 'Review your selections, save your date, or send your inquiry.',
      selectedDateLabel: 'Selected Date',
      noDateSelected: 'Please select a date on the calendar',
      fullNameLabel: 'Full Name *',
      fullNamePlaceholder: 'Enter your full name',
      phoneLabel: 'Phone / WhatsApp Number *',
      phonePlaceholder: 'Your preferred contact number',
      cityVenueLabel: 'Event City / Venue',
      cityVenuePlaceholder: 'City or venue name (if decided)',
      notesLabel: 'Additional Requirements',
      notesPlaceholder: 'Share themes, multi-day functions, or special wishes...',
      prevBtn: 'Previous',
      nextBtn: 'Continue',
      sendWhatsappBtn: 'Send via WhatsApp',
      copySummaryBtn: 'Copy Inquiry Summary',
      saveDateBtn: 'Save the Date (.ICS)',
      validationOccasion: 'Please select an event occasion to continue.',
      validationDate: 'Please choose a preferred event date to continue.',
      validationGuests: 'Please select an expected guest count range.',
      validationStyle: 'Please choose an event style direction.',
      validationName: 'Please enter your full name.',
      validationPhone: 'Please enter a valid contact phone number.',
      summaryHeading: 'Your Celebration Brief',
      copiedToast: 'Celebration inquiry summary copied to clipboard.',
      icsDownloadedToast: 'Calendar reminder (.ics) downloaded.',
      noPricesNotice:
        'Custom quotations are shared thoughtfully after reviewing your confirmed celebration details.',
      months: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ],
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      occasions: [
        { id: 'Wedding', label: 'Wedding' },
        { id: 'Mehndi', label: 'Mehndi' },
        { id: 'Mayun', label: 'Mayun' },
        { id: 'Nikkah', label: 'Nikkah' },
        { id: 'Barat', label: 'Barat' },
        { id: 'Walima', label: 'Walima' },
        { id: 'Engagement', label: 'Engagement' },
        { id: 'Birthday', label: 'Birthday' },
        { id: 'Bridal Shower', label: 'Bridal Shower' },
        { id: 'Baby Shower', label: 'Baby Shower' },
        { id: 'Corporate Event', label: 'Corporate Event' },
        { id: 'Other', label: 'Other' },
      ],
      guestRanges: [
        { id: 'Under 50', label: 'Under 50' },
        { id: '50–100', label: '50–100' },
        { id: '100–200', label: '100–200' },
        { id: '200–400', label: '200–400' },
        { id: '400–600', label: '400–600' },
        { id: '600+', label: '600+' },
      ],
    },
    portfolio: {
      eyebrow: 'Event Portfolio & Inspiration',
      heading: 'A Curated Visual Anthology',
      subtitle:
        'Explore aesthetic mood directions across weddings, cultural ceremonies, intimate showers, and formal gatherings.',
      disclaimer:
        'Visual Mood Concepts · Photography showcases aesthetic styling directions until owner-completed project albums are uploaded.',
      viewLabel: 'View',
      inquireCategoryBtn: 'Inquire About',
      prevLabel: 'Previous image',
      nextLabel: 'Next image',
      closeLabel: 'Close lightbox',
      scrollLeft: 'Scroll portfolio backward',
      scrollRight: 'Scroll portfolio forward',
      categories: {
        All: 'All',
        Weddings: 'Weddings',
        Mehndi: 'Mehndi',
        Mayun: 'Mayun',
        Nikkah: 'Nikkah',
        Barat: 'Barat',
        Walima: 'Walima',
        Engagement: 'Engagement',
        Birthdays: 'Birthdays',
        'Bridal Showers': 'Bridal Showers',
        'Baby Showers': 'Baby Showers',
        'Corporate Events': 'Corporate Events',
      },
    },
    beforeAfter: {
      eyebrow: 'Event Transformation',
      heading: 'From Your Vision to a Beautiful Reality',
      subtitle:
        'Drag or use arrow keys across the architectural canvas to witness how an empty hall transforms into a candlelit celebration.',
      beforeLabel: 'Empty Venue',
      afterLabel: 'Styled Celebration',
      dragHint: 'Drag or use Left / Right keys',
    },
    whyUs: {
      eyebrow: 'Why Events by Aqsa',
      heading: 'The Discipline Behind the Beauty',
      subtitle:
        'Every celebration balances artistic expression with calm, dependable organization.',
      points: [
        {
          title: 'Personalized Event Planning',
          desc: 'Every schedule and design direction begins with listening closely to your priorities and traditions.',
        },
        {
          title: 'Creative Concepts',
          desc: 'Cohesive themes, palettes, and floral storytelling crafted to feel genuinely distinctive.',
        },
        {
          title: 'Attention to Every Detail',
          desc: 'From aisle symmetry to place-setting finishes, nothing is left to last-minute guesswork.',
        },
        {
          title: 'Thoughtful Event Coordination',
          desc: 'Structured timelines that keep ceremonies unhurried, welcoming, and gracefully paced.',
        },
        {
          title: 'Customized Celebrations',
          desc: 'Adapted smoothly whether hosting an intimate drawing-room gathering or a grand ballroom reception.',
        },
        {
          title: 'Organized Event Execution',
          desc: 'Clear checklists, calm supervision, and dependable readiness from setup through farewell.',
        },
        {
          title: 'Guest Experience Focus',
          desc: 'Thoughtful seating, lighting comfort, and welcoming flow designed around your guests’ joy.',
        },
        {
          title: 'Dedicated Planning Support',
          desc: 'A single, attentive point of coordination guiding your family calmly through each milestone.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'How Our Event Planning Works',
      heading: 'A Calm Four-Step Journey',
      subtitle:
        'Editable planning workflow tailored around how your confirmed arrangements come together.',
      steps: [
        {
          number: '01',
          title: 'Share Your Vision',
          desc: 'Tell us about your occasion, ideas and expectations.',
        },
        {
          number: '02',
          title: 'Plan Your Experience',
          desc: 'Discuss the event concept, style and requirements.',
        },
        {
          number: '03',
          title: 'Design & Coordinate',
          desc: 'Prepare the agreed event arrangements and styling.',
        },
        {
          number: '04',
          title: 'Celebrate Your Moment',
          desc: 'Enjoy your occasion while the confirmed team handles its responsibilities.',
        },
      ],
    },
    packages: {
      eyebrow: 'Event Planning Packages',
      heading: 'Thoughtfully Structured Tiers',
      subtitle:
        'Proposed package frameworks tailored to the scale of your occasion. Final inclusions and quotations are confirmed personally.',
      notice: 'Proposed Package Frameworks · Custom Quoted Upon Consultation',
      requestQuoteWhatsapp: 'Request Quotation on WhatsApp',
      planWithPackage: 'Select in Event Planner',
    },
    testimonials: {
      eyebrow: 'Client Reflections',
      heading: 'Words from Celebrated Families',
      prev: 'Previous testimonial',
      next: 'Next testimonial',
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      heading: 'Clarity Before You Begin',
      subtitle:
        'Helpful answers on timelines, multi-function planning, and how our consultation process works.',
    },
    instagram: {
      eyebrow: 'Follow the Journal',
      heading: 'Moments & Styling Inspiration',
      followBtn: 'Follow on Instagram',
    },
    contact: {
      eyebrow: 'Contact & Location',
      heading: "Let's Plan Something Unforgettable",
      subtitle:
        'Reach out with your celebration date and vision. Owner-confirmed contact channels appear below.',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      cityLabel: 'City',
      addressLabel: 'Address',
      serviceAreasLabel: 'Service Areas',
      emailLabel: 'Business Email',
      hoursLabel: 'Working Hours',
      chatWhatsappBtn: 'Chat on WhatsApp',
      callNowBtn: 'Call Now',
      copyNumberBtn: 'Copy Number',
      copyAddressBtn: 'Copy Address',
      getDirectionsBtn: 'Get Directions',
      qrTitle: 'Scan for WhatsApp',
      qrSubtitle: 'Open a direct conversation with Events by Aqsa on your phone.',
      mapPlaceholderTitle: 'Venue & Studio Location',
      mapPlaceholderText:
        'Verified map coordinates and directions will appear here once the business address is confirmed by the owner.',
      socialLabel: 'Social Channels',
      copiedSuccess: 'Copied to clipboard.',
      confirmPendingNote:
        'Direct WhatsApp, calling, and map actions automatically activate once the owner confirms these contact fields.',
    },
    footer: {
      blessing: 'اللہ آپ کی ہر خوشی کو خوبصورت یادوں سے بھر دے',
      quickNavTitle: 'Navigation',
      servicesTitle: 'Selected Services',
      contactTitle: 'Consultation Details',
      rights: 'All rights reserved.',
      plannerLabel: 'Complete Event Planner & Event Management',
    },
    floatingWhatsapp: {
      bubbleText: 'Assalam-o-Alaikum! Planning something special? Let’s make it memorable!',
      defaultMessage:
        'Assalam-o-Alaikum Events by Aqsa! I am planning an upcoming celebration and would love to discuss event planning details.',
      closeAria: 'Dismiss greeting message',
      openAria: 'Chat with Events by Aqsa on WhatsApp',
    },
  },

  ur: {
    nav: {
      home: 'ہوم',
      about: 'تعارف',
      services: 'خدمات',
      experiences: 'اندازِ تقریب',
      portfolio: 'پورٹ فولیو',
      planner: 'ایونٹ پلانر',
      packages: 'پیکجز',
      contact: 'رابطہ',
      planYourEvent: 'تقریب کی منصوبہ بندی',
      menuOpen: 'مینو کھولیں',
      menuClose: 'مینو بند کریں',
    },
    hero: {
      labels: 'مکمل ایونٹ پلاننگ · ایونٹ ڈیزائن · یادگار تقریبات',
      headlinePrefix: 'ہر تقریب کا آغاز ایک',
      headlineHighlight: 'خوبصورت تصور',
      supporting:
        'مختصر گھریلو اجتماعات سے لے کر شاندار شادی کی تقریبات تک، Events by Aqsa سوچ سمجھ کر کی گئی منصوبہ بندی، تخلیقی ڈیزائن اور مربوط انتظامات کے ذریعے آپ کے خیالات کو حقیقت بناتی ہے۔',
      urduAccent: 'آپ کے خاص لمحات، ہماری خوبصورت منصوبہ بندی',
      ctaPrimary: 'تقریب کی منصوبہ بندی کریں',
      ctaWhatsapp: 'واٹس ایپ پر گفتگو',
      scrollLabel: 'مزید دریافت کریں',
    },
    about: {
      eyebrow: 'Events by Aqsa کا تعارف',
      heading: 'سوچ سمجھ کر منصوبہ بندی۔ خوبصورتی سے جشن۔',
      leadParagraph:
        'شاندار تقریبات مہمانوں کو اس لیے پُرسکون اور بے ساختہ محسوس ہوتی ہیں کیونکہ پردے کے پیچھے ہر مرحلے اور ہر تفصیل کو نہایت توجہ سے ترتیب دیا گیا ہوتا ہے۔',
      bodyParagraph:
        'Events by Aqsa صرف سجاوٹ تک محدود نہیں بلکہ مکمل ایونٹ مینجمنٹ کی نمائندگی کرتی ہے۔ ابتدائی تصور اور جگہ کی آرائش سے لے کر وقت کی پابندی اور مہمان نوازی تک، ہر پہلو سلیقے اور پیشہ ورانہ مہارت کے ساتھ سنبھالا جاتا ہے۔',
      pillars: [
        {
          title: 'گہری منصوبہ بندی',
          text: 'آپ کے خاندان اور مہمانوں کی سہولت کے مطابق واضح ٹائم لائن اور منظم ترتیب۔',
        },
        {
          title: 'تخلیقی تصورات',
          text: 'رنگوں، پھولوں اور روشنیوں کے حسین امتزاج سے تیار کردہ منفرد بصری انداز۔',
        },
        {
          title: 'مربوط کوآرڈینیشن',
          text: 'تقریب کے ہر مرحلے کی پُرسکون نگرانی تاکہ آپ اپنے خاص لمحات سے بھرپور لطف اٹھا سکیں۔',
        },
      ],
      founderLabel: 'اقصیٰ کی زیرِ نگرانی · مکمل ایونٹ پلاننگ و مینجمنٹ',
      captionLeft: 'نکاح کی باوقار آرائش',
      captionRight: 'ضیافت کی دلکش ترتیب',
    },
    services: {
      eyebrow: 'مکمل ایونٹ پلاننگ خدمات',
      heading: 'ہر خوشی کے لیے جامع انتظامات',
      subtitle:
        'تجویز کردہ خدمات کی فہرست، جسے مشاورت کے دوران آپ کی تقریب کے مطابق حتمی شکل دی جاتی ہے۔',
      notice: 'تجویز کردہ خدمات · مشاورت کے مطابق حتمی دائرہ کار',
      exploreBtn: 'تفصیل دیکھیں',
      whatsappBtn: 'واٹس ایپ',
      modalClose: 'بند کریں',
      modalPlanBtn: 'اس تقریب کی منصوبہ بندی کریں',
      modalNote:
        'خدمات کا دائرہ کار اور آرائش کی تفصیلات آپ کے ساتھ ذاتی مشاورت میں طے کی جاتی ہیں۔',
    },
    experiences: {
      eyebrow: 'نمایاں اندازِ تقریب',
      heading: 'تقریبات کے چار منفرد جہان',
      subtitle:
        'یہ دیکھنے کے لیے کسی ایک انداز کا انتخاب کریں کہ جگہ، روشنی اور پھول مل کر کیسا ماحول تخلیق کرتے ہیں۔',
      planStyleBtn: 'پلانر میں یہ انداز منتخب کریں',
      inquireWhatsappBtn: 'واٹس ایپ پر معلومات',
    },
    planner: {
      eyebrow: 'مکمل ایونٹ پلانر',
      heading: 'اپنی تقریب کی منصوبہ بندی شروع کریں',
      subtitle:
        'اپنی تقریب، متوقع تاریخ، مہمانوں کی تعداد اور پسندیدہ انداز درج کر کے مشاورت کی تفصیلات تیار کریں۔',
      steps: ['تقریب', 'تاریخ', 'مہمان', 'انداز', 'رابطہ'],
      step1Title: 'آپ کس تقریب کی منصوبہ بندی کر رہے ہیں؟',
      step1Sub: 'اپنی تقریب کی نوعیت منتخب کریں۔',
      step2Title: 'تقریب کب منعقد ہوگی؟',
      step2Sub: 'کیلنڈر سے اپنی متوقع تاریخ منتخب کریں۔',
      step3Title: 'مہمانوں کی متوقع تعداد',
      step3Sub: 'اندازاً تعداد جگہ اور انتظامات کی بہتر تجویز میں مدد دیتی ہے۔',
      step4Title: 'اپنا پسندیدہ انداز منتخب کریں',
      step4Sub: 'وہ بصری انداز چنیں جو آپ کی تقریب کے مزاج سے میل کھاتا ہو۔',
      step5Title: 'آپ کا رابطہ اور تفصیلات',
      step5Sub: 'اپنے انتخاب کا جائزہ لیں، تاریخ محفوظ کریں یا پیغام بھیجیں۔',
      selectedDateLabel: 'منتخب تاریخ',
      noDateSelected: 'براہ کرم کیلنڈر سے تاریخ منتخب کریں',
      fullNameLabel: 'پورا نام *',
      fullNamePlaceholder: 'اپنا نام درج کریں',
      phoneLabel: 'فون / واٹس ایپ نمبر *',
      phonePlaceholder: 'رابطہ نمبر درج کریں',
      cityVenueLabel: 'شہر یا وینیو',
      cityVenuePlaceholder: 'شہر یا ہال کا نام (اگر طے ہو)',
      notesLabel: 'اضافی ضروریات',
      notesPlaceholder: 'تھیم، تقریبات کی تفصیل یا خاص خواہشات تحریر کریں...',
      prevBtn: 'واپس',
      nextBtn: 'آگے بڑھیں',
      sendWhatsappBtn: 'واٹس ایپ پر بھیجیں',
      copySummaryBtn: 'تفصیل کاپی کریں',
      saveDateBtn: 'تاریخ محفوظ کریں (.ICS)',
      validationOccasion: 'براہ کرم آگے بڑھنے کے لیے تقریب کی قسم منتخب کریں۔',
      validationDate: 'براہ کرم تقریب کی متوقع تاریخ منتخب کریں۔',
      validationGuests: 'براہ کرم مہمانوں کی تعداد منتخب کریں۔',
      validationStyle: 'براہ کرم ایک اندازِ تقریب منتخب کریں۔',
      validationName: 'براہ کرم اپنا نام درج کریں۔',
      validationPhone: 'براہ کرم درست رابطہ نمبر درج کریں۔',
      summaryHeading: 'آپ کی تقریب کا خلاصہ',
      copiedToast: 'تقریب کی تفصیل کاپی ہو گئی ہے۔',
      icsDownloadedToast: 'کیلنڈر یاد دہانی (.ics) ڈاؤن لوڈ ہو گئی ہے۔',
      noPricesNotice:
        'حتمی تخمینہ آپ کی تقریب کی مصدقہ تفصیلات کے جائزے کے بعد پیش کیا جاتا ہے۔',
      months: [
        'جنوری',
        'فروری',
        'مارچ',
        'اپریل',
        'مئی',
        'جون',
        'جولائی',
        'اگست',
        'ستمبر',
        'اکتوبر',
        'نومبر',
        'دسمبر',
      ],
      weekdays: ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'],
      occasions: [
        { id: 'Wedding', label: 'شادی' },
        { id: 'Mehndi', label: 'مہندی' },
        { id: 'Mayun', label: 'مایوں' },
        { id: 'Nikkah', label: 'نکاح' },
        { id: 'Barat', label: 'بارات' },
        { id: 'Walima', label: 'ولیمہ' },
        { id: 'Engagement', label: 'منگنی' },
        { id: 'Birthday', label: 'سالگرہ' },
        { id: 'Bridal Shower', label: 'برائیڈل شاور' },
        { id: 'Baby Shower', label: 'بیبی شاور' },
        { id: 'Corporate Event', label: 'کارپوریٹ تقریب' },
        { id: 'Other', label: 'دیگر' },
      ],
      guestRanges: [
        { id: 'Under 50', label: '50 سے کم' },
        { id: '50–100', label: '50–100' },
        { id: '100–200', label: '100–200' },
        { id: '200–400', label: '200–400' },
        { id: '400–600', label: '400–600' },
        { id: '600+', label: '600+' },
      ],
    },
    portfolio: {
      eyebrow: 'ایونٹ پورٹ فولیو و تصورات',
      heading: 'منتخب بصری گیلری',
      subtitle:
        'شادی، ثقافتی رسومات، نجی محفلوں اور رسمی تقریبات کے لیے خوبصورت تخلیقی تصورات دیکھیں۔',
      disclaimer:
        'بصری تخلیقی تصورات · حقیقی مکمل شدہ البمز مالک کی جانب سے اپ لوڈ ہونے تک یہ تصاویر اسٹائلنگ کا انداز دکھاتی ہیں۔',
      viewLabel: 'دیکھیں',
      inquireCategoryBtn: 'معلومات حاصل کریں:',
      prevLabel: 'پچھلی تصویر',
      nextLabel: 'اگلی تصویر',
      closeLabel: 'گیلری بند کریں',
      scrollLeft: 'پچھلی جانب اسکرول کریں',
      scrollRight: 'اگلی جانب اسکرول کریں',
      categories: {
        All: 'سب',
        Weddings: 'شادی بیاہ',
        Mehndi: 'مہندی',
        Mayun: 'مایوں',
        Nikkah: 'نکاح',
        Barat: 'بارات',
        Walima: 'ولیمہ',
        Engagement: 'منگنی',
        Birthdays: 'سالگرہ',
        'Bridal Showers': 'برائیڈل شاور',
        'Baby Showers': 'بیبی شاور',
        'Corporate Events': 'کارپوریٹ',
      },
    },
    beforeAfter: {
      eyebrow: 'تقریب کی تبدیلی',
      heading: 'آپ کے تصور سے ایک حسین حقیقت تک',
      subtitle:
        'سلائیڈر کو دائیں بائیں گھما کر دیکھیں کہ کس طرح ایک خالی ہال شمعوں اور پھولوں سے سجی تقریب میں تبدیل ہوتا ہے۔',
      beforeLabel: 'خالی وینیو',
      afterLabel: 'آراستہ تقریب',
      dragHint: 'تیر کے بٹن یا سلائیڈر استعمال کریں',
    },
    whyUs: {
      eyebrow: 'Events by Aqsa کیوں؟',
      heading: 'خوبصورتی کے پیچھے منظم نظم و ضبط',
      subtitle: 'ہر تقریب تخلیقی ذوق اور پُرسکون انتظام کا حسین امتزاج ہوتی ہے۔',
      points: [
        {
          title: 'ذاتی نوعیت کی منصوبہ بندی',
          desc: 'ہر شیڈول اور ڈیزائن آپ کی ترجیحات اور روایات کو غور سے سن کر تیار کیا جاتا ہے۔',
        },
        {
          title: 'تخلیقی تصورات',
          desc: 'منفرد تھیمز، رنگوں کی ہم آہنگی اور پھولوں کی دلکش ترتیب۔',
        },
        {
          title: 'ہر تفصیل پر توجہ',
          desc: 'راہداری کی ترتیب سے لے کر میزوں کی سجاوٹ تک ہر جزئیات کا خیال رکھا جاتا ہے۔',
        },
        {
          title: 'سوچ سمجھ کر کوآرڈینیشن',
          desc: 'ایسا متوازن شیڈول جو تقریب کو پُرسکون اور خوشگوار رکھے۔',
        },
        {
          title: 'حسبِ منشا تقریبات',
          desc: 'چاہے مختصر گھریلو محفل ہو یا بڑا ہال، ہر تقریب کے مطابق موزوں ترتیب۔',
        },
        {
          title: 'منظم عمل درآمد',
          desc: 'واضح چیک لسٹ اور ابتدا سے اختتام تک پُرسکون نگرانی۔',
        },
        {
          title: 'مہمانوں کے تجربے پر توجہ',
          desc: 'آرام دہ نشستیں، متوازن روشنی اور خوشگوار ماحول۔',
        },
        {
          title: 'وقف شدہ منصوبہ بندی تعاون',
          desc: 'ہر مرحلے پر آپ کے خاندان کی رہنمائی کے لیے ایک بااعتماد رابطہ۔',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'ہمارا طریقہ کار',
      heading: 'پُرسکون چار مراحل کا سفر',
      subtitle: 'آپ کی تقریب کے طے شدہ انتظامات کے مطابق قابلِ ترمیم مراحل۔',
      steps: [
        {
          number: '01',
          title: 'اپنا تصور بیان کریں',
          desc: 'اپنی تقریب، خیالات اور توقعات سے ہمیں آگاہ کریں۔',
        },
        {
          number: '02',
          title: 'تجربے کی منصوبہ بندی',
          desc: 'تقریب کے تصور، انداز اور ضروریات پر تفصیلی گفتگو کریں۔',
        },
        {
          number: '03',
          title: 'ڈیزائن اور کوآرڈینیشن',
          desc: 'طے شدہ انتظامات اور آرائش کی بھرپور تیاری کریں۔',
        },
        {
          number: '04',
          title: 'اپنے لمحے کا جشن منائیں',
          desc: 'اپنی تقریب سے لطف اندوز ہوں جبکہ مصدقہ ٹیم اپنی ذمہ داریاں سنبھالے۔',
        },
      ],
    },
    packages: {
      eyebrow: 'ایونٹ پلاننگ پیکجز',
      heading: 'متوازن اور وقار کے حامل درجات',
      subtitle:
        'تجویز کردہ پیکج خاکے جو تقریب کی وسعت کے مطابق ترتیب دیے گئے ہیں۔ حتمی تفصیلات مشاورت میں طے ہوتی ہیں۔',
      notice: 'تجویز کردہ پیکجز · مشاورت پر حسبِ ضرورت تخمینہ',
      requestQuoteWhatsapp: 'واٹس ایپ پر تخمینہ طلب کریں',
      planWithPackage: 'ایونٹ پلانر میں منتخب کریں',
    },
    testimonials: {
      eyebrow: 'خاندانوں کے تاثرات',
      heading: 'میزبانوں کے قیمتی الفاظ',
      prev: 'پچھلا تاثر',
      next: 'اگلا تاثر',
    },
    faq: {
      eyebrow: 'اکثر پوچھے گئے سوالات',
      heading: 'آغاز سے پہلے واضح رہنمائی',
      subtitle: 'وقت، متعدد تقریبات اور مشاورت کے طریقہ کار سے متعلق اہم معلومات۔',
    },
    instagram: {
      eyebrow: 'انسٹاگرام جرنل',
      heading: 'لمحات اور آرائش کے تصورات',
      followBtn: 'انسٹاگرام پر فالو کریں',
    },
    contact: {
      eyebrow: 'رابطہ اور مقام',
      heading: 'آئیے کچھ ناقابلِ فراموش منصوبہ بندی کریں',
      subtitle:
        'اپنی تقریب کی تاریخ اور تصور کے ساتھ رابطہ کریں۔ مالک کی جانب سے مصدقہ رابطے کی تفصیلات ذیل میں درج ہیں۔',
      phoneLabel: 'فون',
      whatsappLabel: 'واٹس ایپ',
      cityLabel: 'شہر',
      addressLabel: 'پتہ',
      serviceAreasLabel: 'سروس کے علاقے',
      emailLabel: 'بزنس ای میل',
      hoursLabel: 'اوقاتِ کار',
      chatWhatsappBtn: 'واٹس ایپ پر گفتگو',
      callNowBtn: 'ابھی کال کریں',
      copyNumberBtn: 'نمبر کاپی کریں',
      copyAddressBtn: 'پتہ کاپی کریں',
      getDirectionsBtn: 'راستہ دیکھیں',
      qrTitle: 'واٹس ایپ کے لیے اسکین کریں',
      qrSubtitle: 'اپنے فون سے Events by Aqsa کے ساتھ براہِ راست گفتگو شروع کریں۔',
      mapPlaceholderTitle: 'اسٹوڈیو اور دفتر کا مقام',
      mapPlaceholderText:
        'کاروباری پتہ کی تصدیق کے بعد یہاں نقشہ اور راستے کی سہولت خودکار طور پر ظاہر ہو جائے گی۔',
      socialLabel: 'سوشل میڈیا',
      copiedSuccess: 'کلپ بورڈ پر کاپی ہو گیا۔',
      confirmPendingNote:
        'مالک کی جانب سے نمبر اور پتہ درج ہونے کے بعد واٹس ایپ، کال اور نقشے کے بٹن خودکار طور پر فعال ہو جائیں گے۔',
    },
    footer: {
      blessing: 'اللہ آپ کی ہر خوشی کو خوبصورت یادوں سے بھر دے',
      quickNavTitle: 'فوری رہنمائی',
      servicesTitle: 'منتخب خدمات',
      contactTitle: 'مشاورت کی تفصیلات',
      rights: 'جملہ حقوق محفوظ ہیں۔',
      plannerLabel: 'مکمل ایونٹ پلانر و ایونٹ مینجمنٹ',
    },
    floatingWhatsapp: {
      bubbleText: 'السلام علیکم! کوئی خاص تقریب ترتیب دے رہے ہیں؟ آئیے اسے یادگار بنائیں!',
      defaultMessage:
        'السلام علیکم Events by Aqsa! میں اپنی آنے والی تقریب کی منصوبہ بندی کے سلسلے میں بات کرنا چاہتا/چاہتی ہوں۔',
      closeAria: 'پیغام بند کریں',
      openAria: 'Events by Aqsa سے واٹس ایپ پر بات کریں',
    },
  },
};
