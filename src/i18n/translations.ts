export type Language = 'ar' | 'en';
export type B2BCategoryKey = 'syrups' | 'iced_tea' | 'il_doge' | 'chai_matcha';

export interface B2BCategoryContent {
  key: B2BCategoryKey;
  label: string;
  headline: string;
  originTag: string;
  description: string;
  highlights: string[];
  recommendedBrands: string[];
}

export interface AcademyTrack {
  id: string;
  title: string;
  audience: string;
  duration: string;
  summary: string;
  outcomes: string[];
}

export interface TranslationContent {
  dir: 'rtl' | 'ltr';
  intro: {
    greeting: string;
    skip: string;
    replay: string;
  };
  nav: {
    story: string;
    brands: string;
    b2b: string;
    app: string;
    academy: string;
    contact: string;
    orderAppCta: string;
    switchLang: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: Array<{ value: string; label: string }>;
    visualCaptionTitle: string;
    visualCaptionSubtitle: string;
  };
  story: {
    kicker: string;
    headline: string;
    body: string[];
    pillars: Array<{ number: string; title: string; text: string }>;
    visualCaption: string;
  };
  partners: {
    kicker: string;
    headline: string;
    subheadline: string;
    items: Array<{ name: string; origin: string; specialty: string }>;
  };
  b2b: {
    kicker: string;
    headline: string;
    subheadline: string;
    noPriceNotice: string;
    categories: B2BCategoryContent[];
    highlightsLabel: string;
    brandsLabel: string;
    requestCatalogBtn: string;
    primaryCatalogCta: string;
    sheetBrowser: {
      title: string;
      subtitle: string;
      sourceGoogle: string;
      sourceDefault: string;
      syncNowBtn: string;
      syncingBtn: string;
      configureBtn: string;
      searchPlaceholder: string;
      statusAll: string;
      statusAvailable: string;
      statusUnavailable: string;
      availableBadge: string;
      unavailableBadge: string;
      totalLabel: string;
      availableCountLabel: string;
      unavailableCountLabel: string;
      packLabel: string;
      emptyState: string;
      orderNotice: string;
    };
  };
  appShowcase: {
    kicker: string;
    headline: string;
    subheadline: string;
    benefits: string[];
    iosBtn: string;
    androidBtn: string;
    webBtn: string;
    requestAccountBtn: string;
    comingSoonBadge: string;
    mockup: {
      headerTitle: string;
      headerCity: string;
      tabs: { catalog: string; reorder: string; delivery: string };
      catalogItems: Array<{ name: string; brand: string; unit: string }>;
      reorderTitle: string;
      reorderItems: string[];
      reorderAction: string;
      reorderConfirmed: string;
      deliveryTitle: string;
      deliverySteps: Array<{ place: string; window: string }>;
    };
  };
  academy: {
    kicker: string;
    headline: string;
    subheadline: string;
    tracks: AcademyTrack[];
    formTitle: string;
    formSubtitle: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      city: string;
      cities: string[];
      track: string;
      attendeeType: string;
      attendeeIndividual: string;
      attendeeTeam: string;
      notes: string;
      notesPlaceholder: string;
    };
    submitBtn: string;
    errors: {
      nameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
    };
    successTitle: string;
    successBody: string;
    reopenWhatsapp: string;
    resetBtn: string;
  };
  locations: {
    kicker: string;
    headline: string;
    subheadline: string;
    hqCard: {
      label: string;
      title: string;
      address: string;
      services: string[];
    };
    coverageCard: {
      label: string;
      title: string;
      description: string;
      governorates: string[];
    };
    directContact: {
      label: string;
      baghdadTitle: string;
      erbilTitle: string;
      callAction: string;
      whatsappAction: string;
    };
    form: {
      title: string;
      subtitle: string;
      cafeName: string;
      cafeNamePlaceholder: string;
      contactName: string;
      contactNamePlaceholder: string;
      governorate: string;
      governorates: string[];
      phone: string;
      phonePlaceholder: string;
      inquiryType: string;
      inquiryTypes: string[];
      message: string;
      messagePlaceholder: string;
      submitBtn: string;
      errors: {
        nameRequired: string;
        phoneRequired: string;
        phoneInvalid: string;
      };
      successTitle: string;
      successBody: string;
      reopenWhatsapp: string;
      resetBtn: string;
    };
  };
  footer: {
    tagline: string;
    navHeading: string;
    contactHeading: string;
    baghdadLabel: string;
    erbilLabel: string;
    callLabel: string;
    whatsappLabel: string;
    appCta: string;
    instagramLabel: string;
    facebookLabel: string;
    locationLabel: string;
    digitalCard: string;
    copyright: string;
  };
  orderModal: {
    title: string;
    subtitle: string;
    cafeName: string;
    cafeNamePlaceholder: string;
    city: string;
    cities: string[];
    phone: string;
    phonePlaceholder: string;
    notes: string;
    notesPlaceholder: string;
    submitBtn: string;
    closeLabel: string;
    errors: {
      cafeRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
    };
    successTitle: string;
    successBody: string;
    reopenWhatsapp: string;
  };
  sheetModal: {
    title: string;
    subtitle: string;
    urlLabel: string;
    urlPlaceholder: string;
    helpTitle: string;
    helpSteps: string[];
    saveSyncBtn: string;
    syncingBtn: string;
    downloadCsvBtn: string;
    resetDefaultBtn: string;
    closeLabel: string;
    errors: {
      emptyUrl: string;
      notPublic: string;
      fetchFailed: string;
      noProducts: string;
    };
    successMessage: string;
    currentSourceGoogle: string;
    currentSourceDefault: string;
  };
  catalogModal: {
    allBrandsLabel: string;
    title: string;
    subtitle: string;
    baghdadTitle: string;
    baghdadCity: string;
    erbilTitle: string;
    erbilCity: string;
    closeLabel: string;
    note: string;
  };
  catalogViewer: {
    searchPlaceholder: string;
    emptyState: string;
    sugarFreeTag: string;
    openOrderingApp: string;
    whatsappLabel: string;
    baghdadShort: string;
    erbilShort: string;
    closeLabel: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  ar: {
    dir: 'rtl',
    intro: {
      greeting: 'أهلاً بك في أوروك',
      skip: 'تخطي',
      replay: 'إعادة المقدمة',
    },
    nav: {
      story: 'قصتنا',
      brands: 'العلامات',
      b2b: 'الحلول',
      app: 'التطبيق',
      academy: 'الأكاديمية',
      contact: 'تواصل',
      orderAppCta: 'اطلب الآن',
      switchLang: 'EN',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    hero: {
      kicker: 'بغداد · أربيل · العراق',
      headline: 'سيروبات ومشروبات بمعيار عالمي',
      subheadline: 'Sweetbird · IL DOGE · ZUMA للمقاهي والفنادق.',
      primaryCta: 'تفعيل التطبيق',
      secondaryCta: 'استكشف العلامات',
      metrics: [
        { value: '+45', label: 'سيروب Sweetbird' },
        { value: '29', label: 'نكهة IL DOGE' },
        { value: '19', label: 'محافظة عراقية' },
      ],
      visualCaptionTitle: 'Sweetbird · IL DOGE · ZUMA',
      visualCaptionSubtitle: 'سيروبات · آيس تي · تشاي · ماتشا',
    },
    story: {
      kicker: 'قصتنا',
      headline: 'ثبات النكهة. أناقة التوريد.',
      body: [
        'نورّد للمقاهي في العراق أبرز السيروبات، الآيس تي، التشاي والماتشا مباشرة من مصانع بريطانيا وإيطاليا.',
      ],
      pillars: [
        {
          number: '01.',
          title: 'توريد أصلي',
          text: 'نكهات طبيعية موثوقة للبار الحديث.',
        },
        {
          number: '02.',
          title: 'كتالوجات فورية',
          text: 'تصفح جميع النكهات مباشرة بالموقع.',
        },
        {
          number: '03.',
          title: 'تدريب عملي',
          text: 'تأهيل الباريستا ومعايرة الوصفات.',
        },
      ],
      visualCaption: 'مكونات نباتية ومستخلصات شاي طبيعية',
    },
    partners: {
      kicker: 'الشركاء',
      headline: 'علامات معتمدة للبار',
      subheadline: 'توريد مباشر دون وسطاء.',
      items: [
        {
          name: 'SWEETBIRD',
          origin: 'Bristol, UK',
          specialty: 'سيروبات وآيس تي طبيعي',
        },
        {
          name: 'IL DOGE',
          origin: 'Veneto, Italy',
          specialty: '29 نكهة بار إيطالية',
        },
        {
          name: 'ZUMA',
          origin: 'United Kingdom',
          specialty: 'تشاي وماتشا نقي 100%',
        },
        {
          name: 'MORENO',
          origin: 'Naples, Italy',
          specialty: 'Italian Espresso & Turkish Coffee',
        },
      ],
    },
    b2b: {
      kicker: 'الحلول',
      headline: 'خطوط توريد متخصصة',
      subheadline: 'بدون أسعار عامة — حالة التوفر فقط.',
      noPriceNotice: 'تُعرض الأصناف بدون أسعار — اطلب عبر تطبيق أوروك أو واتساب.',
      highlightsLabel: 'المزايا',
      brandsLabel: 'العلامات',
      requestCatalogBtn: 'تصفح الكتالوج',
      primaryCatalogCta: 'فتح الكتالوجات',
      categories: [
        {
          key: 'syrups',
          label: 'Sweetbird',
          originTag: 'بريطانيا · 1L',
          headline: '+45 نكهة كلاسيكية وخالية من السكر',
          description: 'تركيز متوازن للمشروبات الساخنة والباردة بمعدل ~41 كوباً للعبوة.',
          highlights: [
            'Vegan Society · خالٍ من الألوان الصناعية',
            'تشكيلة Sugar-Free للأصناف الأساسية',
          ],
          recommendedBrands: ['Sweetbird Classic', 'Sugar-Free'],
        },
        {
          key: 'iced_tea',
          label: 'آيس تي',
          originTag: 'مستخلص شاي حقيقي',
          headline: 'تحضير فوري بلا هدر',
          description: 'مركزات الخوخ والليمون والتوت والمانجو للخدمة السريعة.',
          highlights: [
            'طعم ثابت طوال الصيف',
            'مثالي للمشروبات الغازية والموكاتيلات',
          ],
          recommendedBrands: ['Sweetbird Iced Tea'],
        },
        {
          key: 'il_doge',
          label: 'IL DOGE',
          originTag: 'إيطاليا · 700ml',
          headline: '29 نكهة بمياه جبال الدولوميت',
          description: 'زجاجات بار إيطالية معتمدة HACCP وISO 22000 وHalal.',
          highlights: [
            'نكهات استوائية وزهور وحمضيات',
            'مصممة للمقاهي والفنادق',
          ],
          recommendedBrands: ['IL DOGE 700ml'],
        },
        {
          key: 'chai_matcha',
          label: 'تشاي وماتشا',
          originTag: 'ZUMA · بريطانيا',
          headline: 'Spiced Chai · ماتشا نقي',
          description: 'ذوبان سريع وقوام متجانس للاتيه الساخن والبارد.',
          highlights: [
            'ماتشا نقي 100%',
            'معايرة دقيقة لتكلفة الكوب',
          ],
          recommendedBrands: ['ZUMA Chai', 'ZUMA Matcha'],
        },
      ],
      sheetBrowser: {
        title: 'حالة المخزون المباشرة',
        subtitle: 'متزامن مع Google Sheet — بدون أسعار.',
        sourceGoogle: 'متصل بالجدول',
        sourceDefault: 'البيانات المدمجة',
        syncNowBtn: 'تحديث',
        syncingBtn: 'جاري...',
        configureBtn: 'الرابط',
        searchPlaceholder: 'ابحث عن نكهة أو علامة...',
        statusAll: 'الكل',
        statusAvailable: 'متوفر',
        statusUnavailable: 'غير متوفر',
        availableBadge: 'متوفر',
        unavailableBadge: 'غير متوفر',
        totalLabel: 'الكل',
        availableCountLabel: 'متوفر',
        unavailableCountLabel: 'نفد',
        packLabel: 'التعبئة',
        emptyState: 'لا توجد نتائج مطابقة.',
        orderNotice: 'للطلب والتسعير: عبر التطبيق أو واتساب.',
      },
    },
    appShowcase: {
      kicker: 'التطبيق',
      headline: 'اطلب لمقهاك بضغطة زر',
      subheadline: 'إعادة طلب أسبوعية وتسعير تعاقدي خاص.',
      benefits: [
        'إعادة طلب سريعة للفروع',
        'أسعار الجملة لحسابك فقط',
        'توصيل بغداد وأربيل والمحافظات',
      ],
      iosBtn: 'App Store',
      androidBtn: 'Google Play',
      webBtn: 'بوابة الويب',
      requestAccountBtn: 'تفعيل حساب',
      comingSoonBadge: 'قريباً',
      mockup: {
        headerTitle: 'حساب الشريك',
        headerCity: 'بغداد · أربيل',
        tabs: {
          catalog: 'الكتالوج',
          reorder: 'إعادة طلب',
          delivery: 'التوصيل',
        },
        catalogItems: [
          { name: 'Sweetbird Caramel', brand: 'UK', unit: '1L' },
          { name: 'Sweetbird Peach Tea', brand: 'UK', unit: '1L' },
          { name: 'ZUMA Pure Matcha', brand: 'UK', unit: '1KG' },
        ],
        reorderTitle: 'الطلب الأسبوعي',
        reorderItems: [
          'Sweetbird Vanilla × 6',
          'IL DOGE Tropical × 6',
          'ZUMA Spiced Chai × 4',
        ],
        reorderAction: 'تأكيد الطلب',
        reorderConfirmed: 'تم إرسال المسودة',
        deliveryTitle: 'مسارات التوزيع',
        deliverySteps: [
          { place: 'بغداد', window: 'توصيل يومي' },
          { place: 'أربيل وكوردستان', window: 'توزيع مستمر' },
          { place: 'باقي المحافظات', window: 'شحن مباشر' },
        ],
      },
    },
    academy: {
      kicker: 'الأكاديمية',
      headline: 'تدريب الباريستا بمعيار موحد',
      subheadline: 'برامج عملية للأفراد وفرق المقاهي.',
      tracks: [
        {
          id: 'team_calibration',
          title: 'معايرة فرق المقاهي',
          audience: 'فرق العمل',
          duration: 'أسبوعان',
          summary: 'توحيد الجرعات وثبات الطعم وتقليل الهدر.',
          outcomes: [
            'بطاقات وصفات قياسية',
            'أداء أسرع وقت الذروة',
          ],
        },
        {
          id: 'signature_menu',
          title: 'منيو المشروبات الباردة',
          audience: 'المشاريع الجديدة',
          duration: '3 أسابيع',
          summary: 'ابتكار وصفات آيس تي وتشاي وماتشا وموكاتيل.',
          outcomes: [
            'موازنة النكهة والتكلفة',
            'تطبيقات Sweetbird وIL DOGE',
          ],
        },
        {
          id: 'individual_barista',
          title: 'مسار الباريستا للأفراد',
          audience: 'أفراد',
          duration: 'أسبوعان',
          summary: 'أساسيات البار الاحترافي والمشروبات التجارية.',
          outcomes: [
            'إتقان التحضير الساخن والبارد',
            'تقييم عملي نهائي',
          ],
        },
      ],
      formTitle: 'حجز مقعد',
      formSubtitle: 'توجيه مباشر لواتساب بغداد أو أربيل.',
      fields: {
        fullName: 'الاسم',
        fullNamePlaceholder: 'مصطفى كريم',
        phone: 'رقم الهاتف',
        phonePlaceholder: '+964 77X XXX XXXX',
        city: 'المدينة',
        cities: ['بغداد', 'أربيل', 'السليمانية', 'البصرة', 'النجف', 'كربلاء', 'الموصل', 'أخرى'],
        track: 'المسار',
        attendeeType: 'النوع',
        attendeeIndividual: 'فردي',
        attendeeTeam: 'فريق',
        notes: 'ملاحظات',
        notesPlaceholder: 'العدد أو الموعد...',
      },
      submitBtn: 'حجز عبر واتساب',
      errors: {
        nameRequired: 'أدخل الاسم الكامل.',
        phoneRequired: 'أدخل رقم الهاتف.',
        phoneInvalid: 'رقم الهاتف غير مكتمل.',
      },
      successTitle: 'جاهز للإرسال',
      successBody: 'تم فتح واتساب.',
      reopenWhatsapp: 'فتح واتساب',
      resetBtn: 'طلب جديد',
    },
    locations: {
      kicker: 'تواصل معنا',
      headline: 'بغداد وأربيل',
      subheadline: 'اتصال مباشر أو واتساب لطلبات الجملة.',
      hqCard: {
        label: 'المركز الرئيسي',
        title: 'بغداد',
        address: 'الكرخ والرصافة · الوسط والجنوب',
        services: [
          'توزيع السيروبات والماتشا',
          'تفعيل حسابات التطبيق',
        ],
      },
      coverageCard: {
        label: 'التغطية',
        title: 'أربيل وكافة المحافظات',
        description: 'شحن مباشر لـ 19 محافظة عراقية.',
        governorates: [
          'بغداد', 'أربيل', 'السليمانية', 'دهوك', 'الموصل', 'البصرة',
          'النجف', 'كربلاء', 'كركوك', 'بابل', 'الأنبار', 'واسط',
          'ميسان', 'ذي قار', 'القادسية', 'المثنى', 'ديالى', 'صلاح الدين',
        ],
      },
      directContact: {
        label: 'أرقام المباشر',
        baghdadTitle: 'بغداد',
        erbilTitle: 'أربيل',
        callAction: 'اتصال',
        whatsappAction: 'واتساب',
      },
      form: {
        title: 'طلب توريد سريع',
        subtitle: 'يُوجَّه تلقائياً لفرع مدينتك.',
        cafeName: 'اسم المقهى',
        cafeNamePlaceholder: 'كافيه دجلة',
        contactName: 'الاسم',
        contactNamePlaceholder: 'حيدر عباس',
        governorate: 'المحافظة',
        governorates: [
          'بغداد', 'أربيل', 'السليمانية', 'دهوك', 'الموصل',
          'البصرة', 'النجف', 'كربلاء', 'كركوك', 'أخرى',
        ],
        phone: 'واتساب',
        phonePlaceholder: '+964 77X XXX XXXX',
        inquiryType: 'نوع الطلب',
        inquiryTypes: [
          'توريد سيروبات ومواد بار',
          'تفعيل التطبيق',
          'توفر أصناف محددة',
          'تدريب باريستا',
        ],
        message: 'الأصناف المطلوبة',
        messagePlaceholder: 'اختياري...',
        submitBtn: 'إرسال عبر واتساب',
        errors: {
          nameRequired: 'أدخل اسم المقهى أو الاسم.',
          phoneRequired: 'أدخل رقم واتساب.',
          phoneInvalid: 'الرقم غير صحيح.',
        },
        successTitle: 'جاهز للإرسال',
        successBody: 'تم فتح واتساب.',
        reopenWhatsapp: 'فتح واتساب',
        resetBtn: 'استفسار جديد',
      },
    },
    footer: {
      tagline: 'السيروبات · الآيس تي · التشاي · الماتشا في العراق.',
      navHeading: 'الأقسام',
      contactHeading: 'المباشر',
      baghdadLabel: 'بغداد',
      erbilLabel: 'أربيل',
      callLabel: 'اتصال',
      whatsappLabel: 'واتساب',
      appCta: 'تفعيل التطبيق',
      instagramLabel: 'إنستغرام',
      facebookLabel: 'فيسبوك',
      locationLabel: 'الموقع',
      digitalCard: 'البطاقة الرقمية',
      copyright: 'URUK — Born in Mesopotamia.',
    },
    orderModal: {
      title: 'تفعيل حساب التطبيق',
      subtitle: 'أرسل بيانات مقهاك لتفعيل حساب الجملة.',
      cafeName: 'اسم المقهى',
      cafeNamePlaceholder: 'كافيه المنصور',
      city: 'المدينة',
      cities: ['بغداد', 'أربيل', 'السليمانية', 'البصرة', 'النجف', 'كربلاء', 'الموصل', 'أخرى'],
      phone: 'واتساب',
      phonePlaceholder: '+964 77X XXX XXXX',
      notes: 'ملاحظات (اختياري)',
      notesPlaceholder: 'Sweetbird, IL DOGE, ZUMA...',
      submitBtn: 'إرسال عبر واتساب',
      closeLabel: 'إغلاق',
      errors: {
        cafeRequired: 'أدخل اسم المقهى.',
        phoneRequired: 'أدخل رقم واتساب.',
        phoneInvalid: 'الرقم غير صالح.',
      },
      successTitle: 'جاهز للإرسال',
      successBody: 'تم فتح واتساب.',
      reopenWhatsapp: 'فتح واتساب',
    },
    sheetModal: {
      title: 'ربط Google Sheet',
      subtitle: 'عرض حالة التوفر فقط بدون أسعار.',
      urlLabel: 'رابط الجدول أو التطبيق',
      urlPlaceholder: 'https://script.google.com/macros/s/.../exec',
      helpTitle: 'الصيغ المدعومة',
      helpSteps: [
        'رابط Google Apps Script يعيد JSON.',
        'أو رابط Google Sheet CSV عام.',
        'لا تُعرض أي أسعار في الموقع.',
      ],
      saveSyncBtn: 'حفظ ومزامنة',
      syncingBtn: 'جاري...',
      downloadCsvBtn: 'تحميل CSV',
      resetDefaultBtn: 'استعادة الافتراضي',
      closeLabel: 'إغلاق',
      errors: {
        emptyUrl: 'الصق الرابط أولاً.',
        notPublic: 'الرابط غير عام.',
        fetchFailed: 'تعذر جلب البيانات.',
        noProducts: 'لا توجد أصناف صالحة.',
      },
      successMessage: 'تمت المزامنة',
      currentSourceGoogle: 'متصل بـ Google Sheet',
      currentSourceDefault: 'البيانات المدمجة',
    },
    catalogModal: {
      allBrandsLabel: 'SWEETBIRD · IL DOGE · ZUMA',
      title: 'اطلب الكتالوج عبر واتساب',
      subtitle: 'اختر الفرع الأقرب إليك لفتح محادثة مباشرة.',
      baghdadTitle: 'واتساب بغداد',
      baghdadCity: 'بغداد',
      erbilTitle: 'واتساب أربيل',
      erbilCity: 'أربيل',
      closeLabel: 'إغلاق',
      note: 'لا تُعرض أسعار عامة — نرسل قائمة الجملة الخاصة بمقهاك مباشرة.',
    },
    catalogViewer: {
      searchPlaceholder: 'ابحث عن نكهة...',
      emptyState: 'لا توجد نكهات مطابقة.',
      sugarFreeTag: 'خالٍ من السكر',
      openOrderingApp: 'فتح تطبيق الطلب',
      whatsappLabel: 'استفسار',
      baghdadShort: 'بغداد',
      erbilShort: 'أربيل',
      closeLabel: 'إغلاق',
    },
  },
  en: {
    dir: 'ltr',
    intro: {
      greeting: 'Welcome to URUK',
      skip: 'Skip',
      replay: 'Replay Intro',
    },
    nav: {
      story: 'Story',
      brands: 'Brands',
      b2b: 'Solutions',
      app: 'App',
      academy: 'Academy',
      contact: 'Contact',
      orderAppCta: 'Order Now',
      switchLang: 'عربي',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      kicker: 'Baghdad · Erbil · Iraq',
      headline: 'Syrups & Beverage Supply',
      subheadline: 'Sweetbird · IL DOGE · ZUMA for cafés & hotels.',
      primaryCta: 'Request Access',
      secondaryCta: 'Explore Brands',
      metrics: [
        { value: '45+', label: 'Sweetbird Syrups' },
        { value: '29', label: 'IL DOGE Flavors' },
        { value: '19', label: 'Governorates' },
      ],
      visualCaptionTitle: 'Sweetbird · IL DOGE · ZUMA',
      visualCaptionSubtitle: 'Syrups · Iced Tea · Chai · Matcha',
    },
    story: {
      kicker: 'Our Story',
      headline: 'Consistent Flavor. Direct Supply.',
      body: [
        'We supply Iraq’s cafés with UK and Italian syrups, iced teas, chai, and pure matcha.',
      ],
      pillars: [
        {
          number: '01.',
          title: 'Direct Imports',
          text: 'Authentic bases crafted for modern bars.',
        },
        {
          number: '02.',
          title: 'Instant Catalogs',
          text: 'Browse every flavor directly on site.',
        },
        {
          number: '03.',
          title: 'Barista Training',
          text: 'Recipe calibration for consistent shifts.',
        },
      ],
      visualCaption: 'Vegan botanicals & real tea extracts',
    },
    partners: {
      kicker: 'Partners',
      headline: 'Curated Bar Brands',
      subheadline: 'Direct wholesale sourcing.',
      items: [
        {
          name: 'SWEETBIRD',
          origin: 'Bristol, UK',
          specialty: 'Syrups & Real Iced Teas',
        },
        {
          name: 'IL DOGE',
          origin: 'Veneto, Italy',
          specialty: '29 Italian Bar Flavors',
        },
        {
          name: 'ZUMA',
          origin: 'United Kingdom',
          specialty: 'Chai & 100% Pure Matcha',
        },
        {
          name: 'MORENO',
          origin: 'Naples, Italy',
          specialty: 'Italian Espresso & Turkish Coffee',
        },
      ],
    },
    b2b: {
      kicker: 'Solutions',
      headline: 'Focused Supply Lines',
      subheadline: 'No public prices — live stock only.',
      noPriceNotice: 'Items shown without prices — order via the URUK App or WhatsApp.',
      highlightsLabel: 'Key Specs',
      brandsLabel: 'Lines',
      requestCatalogBtn: 'Browse Catalog',
      primaryCatalogCta: 'Open Catalogs',
      categories: [
        {
          key: 'syrups',
          label: 'Sweetbird',
          originTag: 'UK · 1L',
          headline: '45+ Classic & Sugar-Free Flavors',
          description: 'Balanced sweetness yielding ~41 drinks per bottle.',
          highlights: [
            'Vegan Society · No artificial colors',
            'Dedicated Sugar-Free staples',
          ],
          recommendedBrands: ['Sweetbird Classic', 'Sugar-Free'],
        },
        {
          key: 'iced_tea',
          label: 'Iced Tea',
          originTag: 'Real Tea Extract',
          headline: 'Instant Pour. Zero Waste.',
          description: 'Peach, Lemon, Raspberry & Mango concentrates.',
          highlights: [
            'Consistent summer rush flavor',
            'Built for spritzers & mocktails',
          ],
          recommendedBrands: ['Sweetbird Iced Tea'],
        },
        {
          key: 'il_doge',
          label: 'IL DOGE',
          originTag: 'Italy · 700ml',
          headline: '29 Flavors with Dolomite Water',
          description: 'Italian bar bottles certified HACCP, ISO 22000 & Halal.',
          highlights: [
            'Tropical, floral & citrus range',
            'Tailored for cafés & lounges',
          ],
          recommendedBrands: ['IL DOGE 700ml'],
        },
        {
          key: 'chai_matcha',
          label: 'Chai & Matcha',
          originTag: 'ZUMA · UK',
          headline: 'Spiced Chai · Pure Matcha',
          description: 'Fast-dissolving blends for hot and iced lattes.',
          highlights: [
            '100% pure culinary matcha',
            'Disciplined scoop dosing',
          ],
          recommendedBrands: ['ZUMA Chai', 'ZUMA Matcha'],
        },
      ],
      sheetBrowser: {
        title: 'Live Stock Sheet',
        subtitle: 'Synced with Google Sheet — zero prices.',
        sourceGoogle: 'Live Sheet',
        sourceDefault: 'Built-in List',
        syncNowBtn: 'Refresh',
        syncingBtn: 'Syncing...',
        configureBtn: 'Link',
        searchPlaceholder: 'Search flavor or brand...',
        statusAll: 'All',
        statusAvailable: 'Available',
        statusUnavailable: 'Out',
        availableBadge: 'Available',
        unavailableBadge: 'Out of stock',
        totalLabel: 'Total',
        availableCountLabel: 'In stock',
        unavailableCountLabel: 'Out',
        packLabel: 'Pack',
        emptyState: 'No matching items.',
        orderNotice: 'Ordering & pricing via App or WhatsApp.',
      },
    },
    appShowcase: {
      kicker: 'The App',
      headline: 'Reorder in Seconds',
      subheadline: 'Weekly branch orders & private pricing.',
      benefits: [
        'One-tap weekly reordering',
        'Private account pricing',
        'Baghdad, Erbil & Iraq delivery',
      ],
      iosBtn: 'App Store',
      androidBtn: 'Google Play',
      webBtn: 'Web Portal',
      requestAccountBtn: 'Request Access',
      comingSoonBadge: 'Soon',
      mockup: {
        headerTitle: 'Partner Account',
        headerCity: 'Baghdad · Erbil',
        tabs: {
          catalog: 'Catalog',
          reorder: 'Reorder',
          delivery: 'Delivery',
        },
        catalogItems: [
          { name: 'Sweetbird Caramel', brand: 'UK', unit: '1L' },
          { name: 'Sweetbird Peach Tea', brand: 'UK', unit: '1L' },
          { name: 'ZUMA Pure Matcha', brand: 'UK', unit: '1KG' },
        ],
        reorderTitle: 'Weekly Order',
        reorderItems: [
          'Sweetbird Vanilla × 6',
          'IL DOGE Tropical × 6',
          'ZUMA Spiced Chai × 4',
        ],
        reorderAction: 'Confirm Order',
        reorderConfirmed: 'Draft sent',
        deliveryTitle: 'Dispatch Routes',
        deliverySteps: [
          { place: 'Baghdad', window: 'Daily delivery' },
          { place: 'Erbil & KRG', window: 'Direct dispatch' },
          { place: 'All Iraq', window: 'Nationwide freight' },
        ],
      },
    },
    academy: {
      kicker: 'Academy',
      headline: 'Barista Training, Standardized',
      subheadline: 'Hands-on tracks for cafés & individuals.',
      tracks: [
        {
          id: 'team_calibration',
          title: 'Team Calibration',
          audience: 'Café Teams',
          duration: '2 Weeks',
          summary: 'Consistent dosing and reduced waste.',
          outcomes: [
            'Station-ready recipe cards',
            'Faster peak-hour workflow',
          ],
        },
        {
          id: 'signature_menu',
          title: 'Cold Bar Menus',
          audience: 'New Ventures',
          duration: '3 Weeks',
          summary: 'Iced tea, chai, matcha & mocktail menus.',
          outcomes: [
            'Balanced flavor & margin',
            'Sweetbird & IL DOGE specs',
          ],
        },
        {
          id: 'individual_barista',
          title: 'Individual Barista',
          audience: 'Individuals',
          duration: '2 Weeks',
          summary: 'Core commercial bar & beverage craft.',
          outcomes: [
            'Hot & cold drink mastery',
            'Practical final check',
          ],
        },
      ],
      formTitle: 'Book Training',
      formSubtitle: 'Routes to Baghdad or Erbil WhatsApp.',
      fields: {
        fullName: 'Name',
        fullNamePlaceholder: 'Mustafa Kareem',
        phone: 'Phone',
        phonePlaceholder: '+964 77X XXX XXXX',
        city: 'City',
        cities: ['Baghdad', 'Erbil', 'Sulaymaniyah', 'Basra', 'Najaf', 'Karbala', 'Mosul', 'Other'],
        track: 'Track',
        attendeeType: 'Type',
        attendeeIndividual: 'Individual',
        attendeeTeam: 'Team',
        notes: 'Notes',
        notesPlaceholder: 'Team size or dates...',
      },
      submitBtn: 'Book via WhatsApp',
      errors: {
        nameRequired: 'Enter your full name.',
        phoneRequired: 'Enter your phone number.',
        phoneInvalid: 'Invalid phone number.',
      },
      successTitle: 'Ready to Send',
      successBody: 'WhatsApp opened.',
      reopenWhatsapp: 'Open WhatsApp',
      resetBtn: 'New Request',
    },
    locations: {
      kicker: 'Contact',
      headline: 'Baghdad & Erbil',
      subheadline: 'Direct call or WhatsApp wholesale desks.',
      hqCard: {
        label: 'Headquarters',
        title: 'Baghdad',
        address: 'Karkh, Rusafa, Central & South',
        services: [
          'Syrup & matcha distribution',
          'App account activation',
        ],
      },
      coverageCard: {
        label: 'Coverage',
        title: 'Erbil & Nationwide',
        description: 'Direct freight to 19 governorates.',
        governorates: [
          'Baghdad', 'Erbil', 'Sulaymaniyah', 'Duhok', 'Mosul', 'Basra',
          'Najaf', 'Karbala', 'Kirkuk', 'Babil', 'Anbar', 'Wasit',
          'Maysan', 'Dhi Qar', 'Qadisiyah', 'Muthanna', 'Diyala', 'Saladin',
        ],
      },
      directContact: {
        label: 'Direct Lines',
        baghdadTitle: 'Baghdad',
        erbilTitle: 'Erbil',
        callAction: 'Call',
        whatsappAction: 'WhatsApp',
      },
      form: {
        title: 'Quick Supply Inquiry',
        subtitle: 'Auto-routed to your city desk.',
        cafeName: 'Café Name',
        cafeNamePlaceholder: 'Tigris Café',
        contactName: 'Name',
        contactNamePlaceholder: 'Haider Abbas',
        governorate: 'Governorate',
        governorates: [
          'Baghdad', 'Erbil', 'Sulaymaniyah', 'Duhok', 'Mosul',
          'Basra', 'Najaf', 'Karbala', 'Kirkuk', 'Other',
        ],
        phone: 'WhatsApp',
        phonePlaceholder: '+964 77X XXX XXXX',
        inquiryType: 'Inquiry',
        inquiryTypes: [
          'Syrups & Bar Supply',
          'App Access',
          'Stock Availability',
          'Barista Training',
        ],
        message: 'Requested Items',
        messagePlaceholder: 'Optional...',
        submitBtn: 'Send via WhatsApp',
        errors: {
          nameRequired: 'Enter café or contact name.',
          phoneRequired: 'Enter WhatsApp number.',
          phoneInvalid: 'Invalid phone number.',
        },
        successTitle: 'Ready to Send',
        successBody: 'WhatsApp opened.',
        reopenWhatsapp: 'Open WhatsApp',
        resetBtn: 'New Inquiry',
      },
    },
    footer: {
      tagline: 'Syrups · Iced Tea · Chai · Matcha across Iraq.',
      navHeading: 'Links',
      contactHeading: 'Direct',
      baghdadLabel: 'Baghdad',
      erbilLabel: 'Erbil',
      callLabel: 'Call',
      whatsappLabel: 'WhatsApp',
      appCta: 'Request Access',
      instagramLabel: 'Instagram',
      facebookLabel: 'Facebook',
      locationLabel: 'Location',
      digitalCard: 'Digital Card',
      copyright: 'URUK — Born in Mesopotamia.',
    },
    orderModal: {
      title: 'Request App Access',
      subtitle: 'Activate your wholesale account.',
      cafeName: 'Café Name',
      cafeNamePlaceholder: 'Mansour Coffee Bar',
      city: 'City',
      cities: ['Baghdad', 'Erbil', 'Sulaymaniyah', 'Basra', 'Najaf', 'Karbala', 'Mosul', 'Other'],
      phone: 'WhatsApp',
      phonePlaceholder: '+964 77X XXX XXXX',
      notes: 'Notes (Optional)',
      notesPlaceholder: 'Sweetbird, IL DOGE, ZUMA...',
      submitBtn: 'Send via WhatsApp',
      closeLabel: 'Close',
      errors: {
        cafeRequired: 'Enter café name.',
        phoneRequired: 'Enter WhatsApp number.',
        phoneInvalid: 'Invalid phone number.',
      },
      successTitle: 'Ready to Send',
      successBody: 'WhatsApp opened.',
      reopenWhatsapp: 'Open WhatsApp',
    },
    sheetModal: {
      title: 'Google Sheet Link',
      subtitle: 'Live stock status only — zero prices.',
      urlLabel: 'Sheet or Script URL',
      urlPlaceholder: 'https://script.google.com/macros/s/.../exec',
      helpTitle: 'Supported Formats',
      helpSteps: [
        'Apps Script Web App JSON URL.',
        'Or public Google Sheet CSV link.',
        'No prices are ever displayed.',
      ],
      saveSyncBtn: 'Save & Sync',
      syncingBtn: 'Syncing...',
      downloadCsvBtn: 'Download CSV',
      resetDefaultBtn: 'Reset Default',
      closeLabel: 'Close',
      errors: {
        emptyUrl: 'Paste a URL first.',
        notPublic: 'URL is not public.',
        fetchFailed: 'Fetch failed.',
        noProducts: 'No valid products found.',
      },
      successMessage: 'Synced',
      currentSourceGoogle: 'Live Google Sheet',
      currentSourceDefault: 'Built-in catalog',
    },
    catalogModal: {
      allBrandsLabel: 'SWEETBIRD · IL DOGE · ZUMA',
      title: 'Request Catalog via WhatsApp',
      subtitle: 'Choose your nearest branch to start a direct chat.',
      baghdadTitle: 'Baghdad WhatsApp',
      baghdadCity: 'Baghdad',
      erbilTitle: 'Erbil WhatsApp',
      erbilCity: 'Erbil',
      closeLabel: 'Close',
      note: 'No public prices — we share your tailored wholesale catalog directly.',
    },
    catalogViewer: {
      searchPlaceholder: 'Search flavors...',
      emptyState: 'No matching flavors.',
      sugarFreeTag: 'Sugar-Free',
      openOrderingApp: 'Open Ordering App',
      whatsappLabel: 'Inquiry',
      baghdadShort: 'Baghdad',
      erbilShort: 'Erbil',
      closeLabel: 'Close',
    },
  },
};
