export type Language = 'ar' | 'en';

export type B2BCategoryKey = 'syrups' | 'iced_tea' | 'il_doge' | 'chai_matcha';

export interface B2BFeaturedItem {
  name: string;
  brand: string;
  detail: string;
  packHint: string;
}

export interface B2BPillarData {
  key: B2BCategoryKey;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  featuredItems: B2BFeaturedItem[];
}

export interface AcademyTrack {
  number: string;
  title: string;
  audience: string;
  description: string;
  modules: string[];
}

export interface TranslationContent {
  dir: 'rtl' | 'ltr';
  brandTagline: string;
  nav: {
    home: string;
    story: string;
    solutions: string;
    app: string;
    academy: string;
    contact: string;
    orderViaApp: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    trustItems: string[];
  };
  story: {
    kicker: string;
    headline: string;
    paragraphs: string[];
    craftLabel: string;
    craftCaption: string;
  };
  b2b: {
    kicker: string;
    headline: string;
    subheadline: string;
    noPriceNote: string;
    reliabilityItems: { title: string; detail: string }[];
    pillars: B2BPillarData[];
    featuredHeading: string;
    appExclusiveLabel: string;
    partnersHeading: string;
    partnersList: { name: string; origin: string }[];
    bottomBannerText: string;
    bottomBannerCta: string;
    catalog: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allCategories: string;
      availabilityAll: string;
      availabilityInStock: string;
      availabilityOutOfStock: string;
      availableBadge: string;
      unavailableBadge: string;
      unitPiece: string;
      unitCarton: string;
      packLabel: string;
      totalLabel: string;
      inStockCountLabel: string;
      outOfStockCountLabel: string;
      emptySearch: string;
      showMoreBtn: string;
      showLessBtn: string;
      connectSheetBtn: string;
      syncNowBtn: string;
      syncingLabel: string;
      sheetPromptText: string;
      sheetConnectedText: string;
      orderInAppShort: string;
    };
    sheetModal: {
      title: string;
      subtitle: string;
      steps: string[];
      urlLabel: string;
      urlPlaceholder: string;
      saveSyncBtn: string;
      downloadCsvBtn: string;
      resetDefaultBtn: string;
      closeBtn: string;
      savedSuccess: string;
      sourceDefault: string;
      sourceGoogle: string;
      errors: {
        emptyUrl: string;
        notPublic: string;
        noProducts: string;
        fetchFailed: string;
      };
    };
  };
  appShowcase: {
    kicker: string;
    headline: string;
    subheadline: string;
    benefits: string[];
    comingSoonBadge: string;
    iosBtn: string;
    androidBtn: string;
    webBtn: string;
    requestAccountBtn: string;
    mockup: {
      headerTitle: string;
      headerCity: string;
      tabs: {
        catalog: string;
        reorder: string;
        delivery: string;
      };
      catalogItems: { name: string; brand: string; unit: string }[];
      reorderTitle: string;
      reorderItems: string[];
      reorderAction: string;
      reorderConfirmed: string;
      deliveryTitle: string;
      deliverySteps: { place: string; window: string }[];
    };
  };
  academy: {
    kicker: string;
    headline: string;
    subheadline: string;
    audiences: { title: string; detail: string }[];
    tracks: AcademyTrack[];
    form: {
      title: string;
      subtitle: string;
      fullName: string;
      fullNamePlaceholder: string;
      city: string;
      cityOptions: string[];
      applicantType: string;
      applicantTypes: { value: 'individual' | 'cafe_team'; label: string }[];
      preferredTrack: string;
      phone: string;
      phonePlaceholder: string;
      submitBtn: string;
      successTitle: string;
      successBody: string;
      reopenWhatsapp: string;
      resetBtn: string;
      errors: {
        nameRequired: string;
        phoneRequired: string;
        phoneInvalid: string;
      };
    };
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
      successTitle: string;
      successBody: string;
      reopenWhatsapp: string;
      resetBtn: string;
      errors: {
        nameRequired: string;
        phoneRequired: string;
        phoneInvalid: string;
      };
    };
  };
  modal: {
    title: string;
    subtitle: string;
    comingSoonNotice: string;
    cafeName: string;
    cafeNamePlaceholder: string;
    governorate: string;
    governorates: string[];
    phone: string;
    phonePlaceholder: string;
    monthlyVolume: string;
    volumeOptions: string[];
    submitBtn: string;
    cancelBtn: string;
    successTitle: string;
    successBody: string;
    reopenWhatsapp: string;
    closeBtn: string;
    errors: {
      cafeRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
    };
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    coverageTitle: string;
    coverageText: string;
    baghdadLabel: string;
    erbilLabel: string;
    appTitle: string;
    digitalCardLabel: string;
    copyright: string;
  };
  floatingWhatsappLabel: string;
}

export const translations: Record<Language, TranslationContent> = {
  ar: {
    dir: 'rtl',
    brandTagline: 'مهد الحضارة · حلول متكاملة للسيروبات والمشروبات الحديثة',
    nav: {
      home: 'الرئيسية',
      story: 'قصتنا',
      solutions: 'حلول الكوفي شوب',
      app: 'تطبيق الطلب',
      academy: 'تدريب الباريستا',
      contact: 'تواصل معنا',
      orderViaApp: 'اطلب عبر التطبيق',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      kicker: 'بغداد · أربيل · توصيل مباشر لجميع محافظات العراق',
      headline: 'أوروك — شريكك المتكامل للسيروبات وحلول المشروبات الحديثة',
      subheadline:
        'نوفر لأصحاب الكوفي شوب والمطاعم والفنادق أرقى السيروبات البريطانية والإيطالية، الآيس تي الفوري، الشاي المتبل والماتشا النقية مع تحديث لحظي للتوفر وتوصيل مباشر إلى بغداد وأربيل وكافة المحافظات.',
      primaryCta: 'حمّل تطبيق الطلب للكوفي شوب',
      secondaryCta: 'سجّل في تدريب الباريستا',
      scrollCue: 'استكشف حلول المشروبات',
      trustItems: [
        'Sweetbird UK · 55+ نكهة متوفرة',
        'IL DOGE Italy · 29 نكهة 700مل',
        'ZUMA Chai & Matcha',
        'توصيل بغداد وأربيل وكافة المحافظات',
        'تدريب عملي معتمد للباريستا',
      ],
    },
    story: {
      kicker: 'مهد الحضارة · BORN IN MESOPOTAMIA',
      headline: 'من إرث الضيافة الأول، نبتكر معيار المشروبات الحديثة',
      paragraphs: [
        'تستلهم أوروك حضورها من أقدم مدينة عرفتها الحضارة في بلاد الرافدين — لنمنح المقاهي والمشاريع الفندقية الحديثة تشكيلة منتقاة بعناية من السيروبات العالمية ومكونات المشروبات الساخنة والباردة.',
        'نركز على المنتجات ذات الاعتمادية العالية في البار اليومي: سيروبات Sweetbird البريطانية المعتمدة نباتياً والخالية من الألوان الصناعية، سيروبات IL DOGE الإيطالية المصنوعة بمياه الدولوميت النقية، وخلطات ZUMA الأصلية للشاي المتبل والماتشا النقية.',
      ],
      craftLabel: 'جودة المكونات المعتمدة',
      craftCaption: 'مستخلصات شاي وعصائر طبيعية نباتية، حلال، وموثوقة للتشغيل اليومي',
    },
    b2b: {
      kicker: 'توريد الأعمال والضيافة · B2B BEVERAGE SOLUTIONS',
      headline: 'حلول السيروبات والآيس تي والشاي المتبل والماتشا للكوفي شوب',
      subheadline:
        'تشكيلة حاضرة للتجهيز الفوري من مخازننا — جميع الأصناف المتوفرة في الشيت المباشر جاهزة للطلب بالقطعة أو بالكارتون مع فحص ومطابقة دقيقة لكل طلبية.',
      noPriceNote: 'الأسعار وباقات الجملة (بالقطعة أو الكارتون) متوفرة حصرياً داخل تطبيق أوروك لأصحاب الكوفي شوب.',
      reliabilityItems: [
        {
          title: 'أصناف متوفرة ومحدثة لحظياً',
          detail: 'تحديث مباشر من شيت المخزون لأكثر من 85 نكهة وصنفاً جاهزاً للشحن',
        },
        {
          title: 'علامات بريطانية وإيطالية معتمدة',
          detail: 'Sweetbird و ZUMA البريطانية مع IL DOGE الإيطالية المعتمدة بمعايير Halal و ISO',
        },
        {
          title: 'شحن مباشر لبغداد وأربيل والمحافظات',
          detail: 'تجهيز منظم وتوصيل مجدول يحفظ سلامة العبوات الزجاجية والباودر',
        },
      ],
      pillars: [
        {
          key: 'syrups',
          number: '01',
          title: 'سيروبات Sweetbird الكلاسيكية والخالية من السكر',
          subtitle: 'Sweetbird (Bristol, UK) · 50 نكهة متوفرة',
          description:
            'سيروبات بريطانية مصنّعة في بريستول، خالية من الألوان والمواد الحافظة الصناعية، معتمدة من Vegan Society، بعبوات 1 لتر تمنح إنتاجية عالية (~41 مشروباً للعبوة).',
          highlights: [
            '45 نكهة كلاسيكية ومبتكرة (فانيلا، كراميل مملح، بستاشيو، ورد)',
            '5 خيارات خالية من السكر (فانيلا، كراميل، بندق، كراميل مملح، ليمون)',
            'عبوات 1 لتر وكارتون 6 قطع لتشغيل المقاهي السريع',
          ],
          featuredItems: [
            {
              name: 'Sweetbird Classic & Coffee Syrups',
              brand: 'Sweetbird UK',
              detail: 'فانيلا فرنسية، كراميل مملح، بندق، توفي نت، شوكولاتة بيضاء، وسبيكولوس',
              packHint: '1 لتر · قطعة وكارتون (6) · متوفر',
            },
            {
              name: 'Sweetbird Botanical & Fruit Range',
              brand: 'Sweetbird UK',
              detail: 'مانجا، خوخ، فراولة، ورد، نعناع موهيتو، ليمونادة، ودراغون فروت',
              packHint: '1 لتر · خالٍ من الألوان الصناعية · متوفر',
            },
            {
              name: 'Sweetbird Sugar-Free Staples',
              brand: 'Sweetbird UK',
              detail: 'فانيلا، كراميل، كراميل مملح، بندق، وآيس تي ليمون خالٍ من السكر',
              packHint: '1 لتر · معتمد Vegan Society · متوفر',
            },
            {
              name: 'Sweetbird Seasonal & Dessert Notes',
              brand: 'Sweetbird UK',
              detail: 'كوكي دو، سمورز، مارشميلو محمص، بامبكن سبايس، وبوبكورن',
              packHint: '1 لتر · إنتاجية ~41 كوب للعبوة · متوفر',
            },
          ],
        },
        {
          key: 'iced_tea',
          number: '02',
          title: 'مجموعة الآيس تي الفوري Sweetbird Iced Tea',
          subtitle: 'مستخلص شاي حقيقي وعصائر فواكه · 5 نكهات متوفرة',
          description:
            'حل احترافي سريع التحضير يلغي الحاجة لتخمير وتبريد الشاي يدوياً — محضّر بمستخلص الشاي الحقيقي وعصائر الفواكه للتحضير الفوري مع الثلج أو المياه الفوارة.',
          highlights: [
            'تحضير فوري بـ 3 ضغطات فقط للكوب 12 أونصة',
            'مثالي للتجهيز المسبق في دسبنسرات الصيف والمقاهي المزدحمة',
            'معتمد نباتياً وخالٍ من المواد المعدلة وراثياً والألوان الصناعية',
          ],
          featuredItems: [
            {
              name: 'Sweetbird Peach Ice Tea',
              brand: 'Sweetbird UK',
              detail: 'مصنوع بمستخلص الشاي الحقيقي وعصير الخوخ الطبيعي لنكهة صيفية متوازنة',
              packHint: '1 لتر · قطعة وكارتون (6) · متوفر',
            },
            {
              name: 'Sweetbird Jasmine Lime Iced Tea',
              brand: 'Sweetbird UK',
              detail: 'توليفة شاي الياسمين العطري مع حموضة اللايم المنعشة',
              packHint: '1 لتر · قطعة وكارتون (6) · متوفر',
            },
            {
              name: 'Sweetbird Passionfruit Lemon Iced Tea',
              brand: 'Sweetbird UK',
              detail: 'شاي مثلج استوائي يجمع بين الباشن فروت والليمون المنعش',
              packHint: '1 لتر · قطعة وكارتون (6) · متوفر',
            },
            {
              name: 'Sweetbird Watermelon & Raspberry Iced Tea',
              brand: 'Sweetbird UK',
              detail: 'شاي أخضر بالبطيخ وشاي مثلج بتوت العليق للمشروبات الباردة والموكتيلات',
              packHint: '1 لتر · قطعة وكارتون (6) · متوفر',
            },
          ],
        },
        {
          key: 'il_doge',
          number: '03',
          title: 'سيروبات IL DOGE الإيطالية (700 مل)',
          subtitle: 'Distillati Group Italy · 29 نكهة متوفرة',
          description:
            'سيروبات إيطالية فاخرة محضّرة بمياه جبال الدولوميت النقية ومعايير جودة HACCP و ISO 22000 وشهادة حلال — متعددة الاستخدام للقهوة الساخنة والباردة والموكتيلات.',
          highlights: [
            'عبوات زجاجية احترافية سعة 700 مل للبار',
            'نسب عصير طبيعي عالية للمشروبات الباردة والموهيتو',
            'معتمدة بشهادات HACCP و ISO 22000 و Halal',
          ],
          featuredItems: [
            {
              name: 'IL DOGE Classic Coffee Syrups 700ml',
              brand: 'IL DOGE Italy',
              detail: 'فانيلا، كراميل، كراميل مملح، بندق، قرفة، شاي، تيراميسو، وأيرش',
              packHint: '700 مل · قطعة وكارتون (6) · متوفر',
            },
            {
              name: 'IL DOGE Tropical & Mocktail Mixes',
              brand: 'IL DOGE Italy',
              detail: 'باشن فروت، بينا كولادا، بلو كوراساو، موهيتو، رمان، وجرينادين',
              packHint: '700 مل · قطعة وكارتون (6) · متوفر',
            },
            {
              name: 'IL DOGE Fruit & Tea Collection',
              brand: 'IL DOGE Italy',
              detail: 'فراولة، خوخ، شاي الخوخ، شاي الليمون، توت أسود، توت أزرق، وتفاح أخضر',
              packHint: '700 مل · قطعة وكارتون (6) · متوفر',
            },
            {
              name: 'IL DOGE Specialty Notes',
              brand: 'IL DOGE Italy',
              detail: 'بستاشيو، ريحان، زنجبيل، جوز الهند، كرز، وشمام للابتكارات الخاصة',
              packHint: '700 مل · قطعة وكارتون (6) · متوفر',
            },
          ],
        },
        {
          key: 'chai_matcha',
          number: '04',
          title: 'الشاي المتبل والماتشا النقية من ZUMA',
          subtitle: 'ZUMA (UK) · شاي سبايسد، فانيلا وماتشا',
          description:
            'خلطات باودر بريطانية مخصصة لمقاهي القهوة المختصة — تجمع بين مستخلص الشاي الأسود والتوابل الدافئة، ومسحوق الماتشا النقي 100% الخالي من الإضافات والمواد الحافظة.',
          highlights: [
            'ZUMA Spiced & Vanilla Chai: مستخلص شاي أسود وتوابل معتمد نباتياً',
            'ZUMA Matcha: شاي أخضر مطحون ناعم 100% بدون أي إضافات أو سكريات',
            'ثبات مثالي في اللاتيه الساخن، الآيس ماتشا، والفراب',
          ],
          featuredItems: [
            {
              name: 'Zuma Spiced Chai Powder',
              brand: 'ZUMA UK',
              detail: 'مستخلص شاي أسود مع الزنجبيل والقرفة والهيل والفلفل الأسود — معتمد Vegan',
              packHint: 'عبوة 1 كجم · متوفر الآن',
            },
            {
              name: 'Zuma Vanilla Chai Powder',
              brand: 'ZUMA UK',
              detail: 'مزيج ناعم من مستخلص الشاي الأسود والفانيلا الدافئة والتوابل الخفيفة',
              packHint: 'عبوة 1 كجم · متوفر الآن',
            },
            {
              name: 'ZUMA Pure Matcha Powder',
              brand: 'ZUMA UK',
              detail: 'مسحوق ماتشا نقي 100% عالي الألياف والبروتين وخالٍ من الإضافات للاتيه الساخن والبارد',
              packHint: 'عبوة تشغيلية · متوفر الآن',
            },
          ],
        },
      ],
      featuredHeading: 'تفاصيل الفئات المتوفرة للشحن الفوري',
      appExclusiveLabel: 'الأسعار والطلب في التطبيق',
      partnersHeading: 'العلامات التجارية المعتمدة في مستودعاتنا',
      partnersList: [
        { name: 'Sweetbird', origin: 'Bristol, UK' },
        { name: 'IL DOGE', origin: 'Italy' },
        { name: 'ZUMA', origin: 'United Kingdom' },
        { name: 'Dreamy', origin: 'Italy' },
        { name: 'Moreno Caffè', origin: 'Naples, Italy' },
      ],
      bottomBannerText:
        'جميع هذه النكهات والأصناف المتوفرة جاهزة للطلب الفوري والجملة عبر تطبيق أوروك الخاص بأصحاب الكوفي شوب.',
      bottomBannerCta: 'انتقل إلى تطبيق الطلب',
      catalog: {
        title: 'دليل أصناف أوروك المباشر وحالة التوفر',
        subtitle:
          'تصفح جميع الأصناف المربوطة مباشرة مع Google Sheet مع إظهار المتوفر والغير متوفر بوضوح بدون عرض أي أسعار — للطلب والأسعار استخدم تطبيق أوروك أو تواصل معنا.',
        searchPlaceholder: 'ابحث باسم النكهة أو العلامة التجارية...',
        allCategories: 'كل الفئات',
        availabilityAll: 'الكل',
        availabilityInStock: 'المتوفر فقط',
        availabilityOutOfStock: 'غير متوفر',
        availableBadge: 'متوفر',
        unavailableBadge: 'غير متوفر حالياً',
        unitPiece: 'قطعة',
        unitCarton: 'كارتون',
        packLabel: 'التعبئة',
        totalLabel: 'إجمالي الأصناف',
        inStockCountLabel: 'متوفر الآن',
        outOfStockCountLabel: 'غير متوفر',
        emptySearch: 'لا توجد أصناف مطابقة لبحثك الحالي.',
        showMoreBtn: 'عرض جميع الأصناف',
        showLessBtn: 'عرض ملخص أقل',
        connectSheetBtn: 'ربط شيت Google',
        syncNowBtn: 'تحديث من الشيت',
        syncingLabel: 'جاري المزامنة...',
        sheetPromptText: 'يتم العرض حالياً من قائمة الشيت المدمجة — يمكنك ربط رابط Google Sheet الخاص بك لتخزينه وتحديث حالة التوفر تلقائياً.',
        sheetConnectedText: 'مرتبط مباشرة بملف Google Sheet — حالة التوفر محدثة لحظياً بدون عرض الأسعار.',
        orderInAppShort: 'اطلب عبر التطبيق',
      },
      sheetModal: {
        title: 'ربط وتخزين رابط Google Sheet للمنتجات',
        subtitle:
          'أدخل رابط جدول بيانات Google Sheets أو Google Apps Script ليتم حفظه ومزامنة جميع الأصناف وحالة التوفر (متوفر / غير متوفر) تلقائياً بدون إظهار الأسعار.',
        steps: [
          'استخدم رابط Web App من Google Apps Script أو رابط شيت Google مشترك للقراءة.',
          'تأكد من وجود عمود الحالة (متوفر / غير متوفر) أو العمود الرقمي الداخلي دون إظهار أي سعر للزوار.',
          'الصق الرابط بالأسفل واضغط "حفظ ومزامنة" لتخزينه وتحديث الدليل.',
        ],
        urlLabel: 'رابط Google Sheet / Apps Script',
        urlPlaceholder: 'https://script.google.com/macros/s/.../exec',
        saveSyncBtn: 'حفظ ومزامنة البيانات',
        downloadCsvBtn: 'تحميل الشيت الجاهز (CSV بدون أسعار)',
        resetDefaultBtn: 'استعادة القائمة الافتراضية',
        closeBtn: 'إغلاق',
        savedSuccess: 'تم حفظ الرابط ومزامنة المنتجات بنجاح.',
        sourceDefault: 'المصدر الحالي: القائمة المدمجة الافتراضية',
        sourceGoogle: 'المصدر الحالي: Google Sheet مربوط ومفعّل',
        errors: {
          emptyUrl: 'يرجى إدخال رابط صحيح.',
          notPublic: 'الرابط غير مفتوح للقراءة العامة — تأكد من صلاحية الوصول.',
          noProducts: 'لم يتم العثور على منتجات صالحة داخل الملف.',
          fetchFailed: 'تعذر جلب البيانات من الرابط — تأكد من صحة الرابط والاتصال بالإنترنت.',
        },
      },
    },
    appShowcase: {
      kicker: 'الطلب الرقمي المباشر · URUK ORDERING APP',
      headline: 'تطبيق أوروك لإدارة طلبات الكوفي شوب بسهولة',
      subheadline:
        'صُمم خصيصاً لأصحاب ومديري الكوفي شوب والمطاعم لتصفح الأسعار التجارية، إعادة الطلب بضغطة واحدة، ومتابعة مواعيد التوصيل في بغداد وأربيل وكافة المحافظات.',
      benefits: [
        'تصفح كافة السيروبات، الآيس تي، الشاي المتبل والماتشا (بالقطعة أو الكارتون) بأسعار الجملة.',
        'إعادة طلب سريعة (One-Tap Reorder) للطلبيات الأسبوعية والشهرية المعتادة.',
        'جدولة التوصيل المباشر في بغداد وأربيل وكافة محافظات العراق.',
        'عروض حصرية وحزم تجهيز منيو المشروبات للكوفي شوب الجديدة.',
      ],
      comingSoonBadge: 'قريباً',
      iosBtn: 'App Store (iOS)',
      androidBtn: 'Google Play (Android)',
      webBtn: 'بوابة الطلب المباشر',
      requestAccountBtn: 'اطلب تفعيل حساب كوفي شوب في التطبيق',
      mockup: {
        headerTitle: 'تطبيق أوروك للأعمال',
        headerCity: 'حساب شريك معتمد · جملة',
        tabs: {
          catalog: 'الأصناف',
          reorder: 'إعادة طلب',
          delivery: 'التوصيل',
        },
        catalogItems: [
          { name: 'Sweetbird Peach Iced Tea', brand: 'Sweetbird UK', unit: 'قطعة 1 لتر / كارتون 6 قطع' },
          { name: 'IL DOGE Salted Caramel', brand: 'IL DOGE Italy', unit: 'قطعة 700 مل / كارتون 6 قطع' },
          { name: 'Zuma Spiced Chai', brand: 'ZUMA UK', unit: 'عبوة 1 كجم · متوفر' },
          { name: 'Zuma Matcha Powder', brand: 'ZUMA UK', unit: 'عبوة ماتشا نقية · متوفر' },
        ],
        reorderTitle: 'الطلب الأسبوعي المعتاد',
        reorderItems: [
          '6× Sweetbird Caramel & Vanilla (1L)',
          '6× IL DOGE Mojito & Passion Fruit (700ml)',
          '3× ZUMA Spiced Chai & Matcha',
        ],
        reorderAction: 'تأكيد إعادة الطلب',
        reorderConfirmed: 'تم تجهيز المسودة بنجاح داخل التطبيق',
        deliveryTitle: 'مسارات التوصيل المجدولة',
        deliverySteps: [
          { place: 'بغداد (زيونة، الكرادة، المنصور، الأعظمية)', window: 'توصيل يومي · +964 773 800 0074' },
          { place: 'أربيل وإقليم كردستان', window: 'توصيل مباشر · +964 770 975 3878' },
          { place: 'البصرة، النجف، كربلاء وبقية المحافظات', window: 'شحن مباشر ومطابق للفواتير' },
        ],
      },
    },
    academy: {
      kicker: 'التأهيل المهني · URUK BARISTA ACADEMY',
      headline: 'أكاديمية أوروك لتدريب الباريستا وبناء منيو المشروبات',
      subheadline:
        'منهج عملي ونظري متكامل موجه لبناء مسار مهني للأفراد وتأهيل طواقم الكوفي شوب والفنادق على إعداد المشروبات الحديثة، السيروبات، الآيس تي، والماتشا.',
      audiences: [
        {
          title: 'للأفراد والمبتدئين',
          detail: 'تدريب عملي مكثف وتقييم فعلي يؤهلك للعمل باحتراف خلف بار المشروبات.',
        },
        {
          title: 'لأصحاب الكوفي شوب والفنادق',
          detail: 'شراكات تدريبية لتأهيل طواقم العمل داخل الأكاديمية أو في موقع الكوفي شوب نفسه.',
        },
      ],
      tracks: [
        {
          number: '01',
          title: 'أساسيات الباريستا والبار اليومي',
          audience: 'تأهيل الأساس والمهارة العملية',
          description:
            'قواعد تحضير المشروبات الساخنة والباردة، ضبط المعايير والجرعات القياسية، وسرعة العمل ونظافة البار اليومية.',
          modules: ['معايرة الجرعات والوصفات', 'إدارة وتنظيم البار اليومي', 'بروتوكولات النظافة والسلامة'],
        },
        {
          number: '02',
          title: 'فن اللاتيه وتبخير الحليب',
          audience: 'قوام الحليب والصب الحر',
          description:
            'التحكم الدقيق بدرجة الحرارة وإدخال الهواء لإنتاج رغوة حريرية متجانسة للمشروبات الساخنة، الشاي المتبل، والماتشا لاتيه.',
          modules: ['فيزياء تبخير الحليب', 'ثبات القوام في الطلبات السريعة', 'الصب الحر والرسم الاحترافي'],
        },
        {
          number: '03',
          title: 'هندسة المنيو، السيروبات، الآيس تي والماتشا',
          audience: 'أصحاب الكافيهات وتدريب الفرق',
          description:
            'ابتكار منيو صيفي وشتوي مربح باستخدام سيروبات Sweetbird و IL DOGE والآيس تي وماتشا وشاي ZUMA مع تدريب طاقم الكوفي شوب.',
          modules: ['تطوير مشروبات السيروب والموهيتو', 'وصفات الآيس تي والماتشا والشاي المتبل', 'تأهيل وتقييم طواقم الافتتاح'],
        },
      ],
      form: {
        title: 'استمارة التسجيل والاستفسار عن الدورات',
        subtitle: 'سجّل بياناتك ليتم التنسيق معك مباشرة عبر الواتساب حول المواعيد وتفاصيل المسار المناسب.',
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'مثال: علي حسين عبد الأمير',
        city: 'المحافظة / المدينة',
        cityOptions: ['بغداد', 'أربيل', 'البصرة', 'النجف', 'كربلاء', 'الموصل', 'محافظة أخرى'],
        applicantType: 'صفة المتقدم',
        applicantTypes: [
          { value: 'individual', label: 'متدرب فردي' },
          { value: 'cafe_team', label: 'صاحب كوفي شوب لتدريب طاقم' },
        ],
        preferredTrack: 'المسار التدريبي المطلوب',
        phone: 'رقم الهاتف / الواتساب',
        phonePlaceholder: '077X XXX XXXX',
        submitBtn: 'إرسال طلب التدريب عبر واتساب',
        successTitle: 'تم تجهيز طلب التسجيل بنجاح',
        successBody: 'تم فتح محادثة واتساب مع منسق التدريب في أوروك.',
        reopenWhatsapp: 'إعادة فتح واتساب',
        resetBtn: 'تسجيل طلب آخر',
        errors: {
          nameRequired: 'يرجى إدخال الاسم الكامل.',
          phoneRequired: 'يرجى إدخال رقم الهاتف أو الواتساب.',
          phoneInvalid: 'يرجى إدخال رقم هاتف عراقي صحيح (10 أرقام على الأقل).',
        },
      },
    },
    locations: {
      kicker: 'بغداد وأربيل · التغطية والتواصل المباشر',
      headline: 'تواصل مباشر مع فريق أوروك في بغداد وأربيل',
      subheadline:
        'فريقنا جاهز لتنسيق طلبيات الجملة للسيروبات، الآيس تي، الشاي المتبل والماتشا مع توصيل مجدول إلى بغداد، أربيل، وكافة محافظات العراق.',
      hqCard: {
        label: 'المقر الرئيسي والمركز اللوجستي',
        title: 'بغداد — زيونة',
        address: 'صالة العرض، المستودع المركزي، وأكاديمية تدريب الباريستا',
        services: [
          'استقبال أصحاب الكوفي شوب وتجربة نكهات السيروبات والشاي',
          'تجهيز ومطابقة طلبات الجملة يومياً',
          'عقد الدورات العملية للأفراد وفرق الكافيهات',
        ],
      },
      coverageCard: {
        label: 'عمليات أربيل وشبكة المحافظات',
        title: 'تغطية مباشرة لأربيل وكافة محافظات العراق',
        description:
          'خطوط تواصل وتنسيق مخصصة لبغداد وأربيل مع شحن مباشر ومنظم إلى البصرة، النجف، كربلاء، السليمانية، الموصل، وبقية المحافظات.',
        governorates: ['بغداد', 'أربيل', 'البصرة', 'النجف', 'كربلاء', 'السليمانية', 'نينوى', 'بابل', 'كركوك', 'كافة المحافظات'],
      },
      directContact: {
        label: 'أرقام التواصل والواتساب المباشرة',
        baghdadTitle: 'رقم بغداد',
        erbilTitle: 'رقم أربيل',
        callAction: 'اتصال مباشر',
        whatsappAction: 'واتساب',
      },
      form: {
        title: 'تواصل معنا لطلب توريد أو شراكة أعمال',
        subtitle: 'لأصحاب الكوفي شوب، المطاعم، والفنادق — أرسل تفاصيل مشروعك وسيتواصل معك فريق المبيعات فوراً.',
        cafeName: 'اسم الكوفي شوب / المشروع',
        cafeNamePlaceholder: 'مثال: كافيه بابل المختص',
        contactName: 'اسم المسؤول',
        contactNamePlaceholder: 'الاسم الكامل',
        governorate: 'المحافظة',
        governorates: ['بغداد', 'أربيل', 'البصرة', 'النجف', 'كربلاء', 'السليمانية', 'نينوى', 'محافظة أخرى'],
        phone: 'رقم الواتساب',
        phonePlaceholder: '077X XXX XXXX',
        inquiryType: 'نوع الطلب',
        inquiryTypes: [
          'توريد سيروبات وآيس تي لكوفي شوب قائم',
          'تجهيز منيو مشروبات لكوفي شوب جديد',
          'توريد فنادق ومطاعم (HoReCa)',
          'استفسار عام / عينات تذوق النكهات',
        ],
        message: 'ملاحظات إضافية (اختياري)',
        messagePlaceholder: 'اذكر العلامات أو النكهات المطلوبة...',
        submitBtn: 'إرسال الطلب عبر واتساب',
        successTitle: 'تم إرسال استفسار الأعمال',
        successBody: 'تواصل معنا الآن في نافذة واتساب لإتمام تفاصيل التوريد.',
        reopenWhatsapp: 'فتح واتساب مرة أخرى',
        resetBtn: 'إرسال استفسار جديد',
        errors: {
          nameRequired: 'يرجى إدخال اسم المشروع أو المسؤول.',
          phoneRequired: 'يرجى إدخال رقم الواتساب.',
          phoneInvalid: 'يرجى إدخال رقم هاتف صحيح للتواصل.',
        },
      },
    },
    modal: {
      title: 'اطلب تفعيل حساب كوفي شوب في التطبيق',
      subtitle: 'سجّل بيانات مشروعك لتفعيل حساب الجملة والوصول المبكر لأسعار القطعة والكارتون فور إطلاق التطبيق.',
      comingSoonNotice: 'التطبيق قيد الإطلاق النهائي — سيتم تفعيل حسابك وإرسال رابط التحميل لك مباشرة عبر الواتساب.',
      cafeName: 'اسم الكوفي شوب / الشركة',
      cafeNamePlaceholder: 'مثال: أوروك لاونج',
      governorate: 'المحافظة',
      governorates: ['بغداد', 'أربيل', 'البصرة', 'النجف', 'كربلاء', 'السليمانية', 'نينوى', 'محافظة أخرى'],
      phone: 'رقم الهاتف / الواتساب',
      phonePlaceholder: '077X XXX XXXX',
      monthlyVolume: 'الاحتياج الشهري التقديري',
      volumeOptions: ['تشكيلة سيروبات وشاي للمنيو', 'توريد أسبوعي منتظم', 'توريد شهري بالجملة (كارتون)', 'مشروع جديد قيد الافتتاح'],
      submitBtn: 'إرسال طلب التفعيل عبر واتساب',
      cancelBtn: 'إلغاء',
      successTitle: 'تم تجهيز طلب تفعيل الحساب',
      successBody: 'أرسل الرسالة الجاهزة في واتساب ليقوم فريق أوروك بتفعيل حسابك.',
      reopenWhatsapp: 'فتح واتساب',
      closeBtn: 'إغلاق',
      errors: {
        cafeRequired: 'يرجى إدخال اسم الكوفي شوب.',
        phoneRequired: 'يرجى إدخال رقم الواتساب.',
        phoneInvalid: 'يرجى إدخال رقم هاتف صالح.',
      },
    },
    footer: {
      description: 'المورد المتكامل لأصحاب الكوفي شوب والمطاعم للسيروبات البريطانية والإيطالية، الآيس تي، الشاي المتبل، الماتشا، وتدريب الباريستا في بغداد وأربيل.',
      quickLinksTitle: 'روابط سريعة',
      coverageTitle: 'أرقام بغداد وأربيل',
      coverageText: 'توصيل مباشر ومجدول من بغداد وأربيل إلى كافة محافظات العراق.',
      baghdadLabel: 'بغداد',
      erbilLabel: 'أربيل',
      appTitle: 'تطبيق الطلب للأعمال',
      digitalCardLabel: 'بطاقة الأعمال الرقمية',
      copyright: '© 2026 URUK Beverage & Café Solutions. جميع الحقوق محفوظة.',
    },
    floatingWhatsappLabel: 'تواصل واتساب',
  },
  en: {
    dir: 'ltr',
    brandTagline: 'Born in Mesopotamia · Syrups, Iced Tea, Chai & Matcha Solutions',
    nav: {
      home: 'Home',
      story: 'Our Story',
      solutions: 'B2B Solutions',
      app: 'Ordering App',
      academy: 'Academy',
      contact: 'Contact',
      orderViaApp: 'Order via App',
      openMenu: 'Open Menu',
      closeMenu: 'Close Menu',
    },
    hero: {
      kicker: 'Baghdad · Erbil · Direct Delivery Across All Iraqi Governorates',
      headline: 'URUK — Complete Syrup, Iced Tea & Beverage Solutions',
      subheadline:
        'Supplying cafés, restaurants, and hotels across Iraq with authentic UK & Italian syrups, instant iced teas, spiced chai, and pure matcha—backed by live stock visibility and direct delivery.',
      primaryCta: 'Get the B2B Ordering App',
      secondaryCta: 'Join Barista Training',
      scrollCue: 'Explore Beverage Solutions',
      trustItems: [
        'Sweetbird UK · 55+ Available Flavors',
        'IL DOGE Italy · 29 Flavors (700ml)',
        'ZUMA Chai & Pure Matcha',
        'Baghdad & Erbil Direct Contacts',
        'Certified Barista Training',
      ],
    },
    story: {
      kicker: 'BORN IN MESOPOTAMIA · CRAFTED BEVERAGE ARCHITECTURE',
      headline: 'From the birthplace of hospitality, we curate modern café beverages',
      paragraphs: [
        'Inspired by the earliest city of Mesopotamia, URUK equips modern cafés, lounges, and hotels with dependable global beverage ingredients tailored for consistent daily bar service.',
        'Our live warehouse focus centers on high-velocity café essentials: UK-crafted Sweetbird syrups & real-tea iced teas (Vegan Society approved, free from artificial colors), Italian IL DOGE 700ml syrups made with Dolomite water, and pure ZUMA Spiced Chai, Vanilla Chai & Matcha.',
      ],
      craftLabel: 'Certified Quality Ingredients',
      craftCaption: 'Vegan-approved extracts, Halal & ISO-certified Italian syrups, zero fillers',
    },
    b2b: {
      kicker: 'WHOLESALE & HOSPITALITY · B2B BEVERAGE SOLUTIONS',
      headline: 'Syrups, Iced Teas, Chai & Matcha Ready for Modern Cafés',
      subheadline:
        'Every in-stock item synced from our live Google Sheet is ready for piece or carton dispatch—verified prior to delivery across Baghdad, Erbil, and every governorate.',
      noPriceNote: 'Wholesale and piece-vs-carton pricing are available exclusively inside the URUK B2B Ordering App.',
      reliabilityItems: [
        {
          title: 'Live Stock Availability Sync',
          detail: 'Real-time warehouse status across 85+ available syrup, tea, chai & matcha SKUs',
        },
        {
          title: 'Verified UK & Italian Houses',
          detail: 'Sweetbird & ZUMA (UK) alongside HACCP, ISO 22000 & Halal certified IL DOGE',
        },
        {
          title: 'Baghdad, Erbil & Nationwide',
          detail: 'Dedicated regional contacts and protected transit for glass bottles and powders',
        },
      ],
      pillars: [
        {
          key: 'syrups',
          number: '01',
          title: 'Sweetbird Classic & Sugar-Free Syrups',
          subtitle: 'Bristol, UK · 50 Available Flavors',
          description:
            'Crafted in Bristol with natural flavorings, free from artificial colorings and preservatives, GMO-free and Vegan Society approved—1L bottles delivering ~41 drinks per bottle.',
          highlights: [
            '45 Classic & creative flavors (Vanilla, Salted Caramel, Pistachio, Rose)',
            '5 Sugar-Free café staples (Vanilla, Caramel, Hazelnut, Salted Caramel, Lemon Tea)',
            '1L single bottles & 6-bottle commercial cartons',
          ],
          featuredItems: [
            {
              name: 'Sweetbird Classic & Espresso Syrups',
              brand: 'Sweetbird UK',
              detail: 'French Vanilla, Salted Caramel, Hazelnut, Toffee Nut, White Chocolate & Speculoos',
              packHint: '1L · Piece & Carton (6) · Available',
            },
            {
              name: 'Sweetbird Botanical & Fruit Lineup',
              brand: 'Sweetbird UK',
              detail: 'Mango, Peach, Strawberry, Rose, Mojito Mint, Lemonade & Dragon Fruit',
              packHint: '1L · No artificial colors · Available',
            },
            {
              name: 'Sweetbird Sugar-Free Range',
              brand: 'Sweetbird UK',
              detail: 'Sugar-Free Vanilla, Caramel, Salted Caramel, Hazelnut & Lemon Iced Tea',
              packHint: '1L · Vegan Society approved · Available',
            },
            {
              name: 'Sweetbird Dessert & Seasonal Notes',
              brand: 'Sweetbird UK',
              detail: 'Cookie Dough, Smores, Toasted Marshmallow, Pumpkin Spice & Popcorn',
              packHint: '1L · ~41 servings/bottle · Available',
            },
          ],
        },
        {
          key: 'iced_tea',
          number: '02',
          title: 'Sweetbird Instant Iced Tea Syrups',
          subtitle: 'Real Tea Extract & Fruit Juice · 5 Available Flavors',
          description:
            'Eliminates manual tea brewing and chilling time—crafted from real tea extracts blended with fruit juices for crisp, high-margin iced teas over ice or sparkling water.',
          highlights: [
            'Consistent 3-pump recipe per 12oz cold drink',
            'Ideal for pitcher batching and high-volume summer menus',
            'Vegan Society approved & GMO-free formulation',
          ],
          featuredItems: [
            {
              name: 'Sweetbird Peach Ice Tea',
              brand: 'Sweetbird UK',
              detail: 'Real tea extract blended with ripe peach juice for crisp, balanced refreshment',
              packHint: '1L · Piece & Carton (6) · Available',
            },
            {
              name: 'Sweetbird Jasmine Lime Iced Tea',
              brand: 'Sweetbird UK',
              detail: 'Fragrant jasmine tea profile lifted by bright citrus lime notes',
              packHint: '1L · Piece & Carton (6) · Available',
            },
            {
              name: 'Sweetbird Passionfruit Lemon Iced Tea',
              brand: 'Sweetbird UK',
              detail: 'Vibrant tropical passionfruit paired with zesty lemon tea extract',
              packHint: '1L · Piece & Carton (6) · Available',
            },
            {
              name: 'Sweetbird Watermelon & Raspberry Iced Tea',
              brand: 'Sweetbird UK',
              detail: 'Watermelon Iced Green Tea & Raspberry Iced Tea built for mocktails and coolers',
              packHint: '1L · Piece & Carton (6) · Available',
            },
          ],
        },
        {
          key: 'il_doge',
          number: '03',
          title: 'IL DOGE Italian Bar Syrups (700ml)',
          subtitle: 'Distillati Group Italy · 29 Available Flavors',
          description:
            'Bottled in Italy using pure Dolomite mountain water under HACCP, ISO 22000, and Halal certifications—built for lattes, iced coffees, mojitos, and signature mocktails.',
          highlights: [
            '700ml Italian bar bottles for espresso & mixology stations',
            'Rich fruit juice content in fruit and mocktail profiles',
            'HACCP, ISO 22000 & Halal certified for hospitality',
          ],
          featuredItems: [
            {
              name: 'IL DOGE Espresso & Latte Classics',
              brand: 'IL DOGE Italy',
              detail: 'Vanilla, Caramel, Salted Caramel, Hazelnut, Tiramisu, Cinnamon, Irish & Chai',
              packHint: '700ml · Piece & Carton (6) · Available',
            },
            {
              name: 'IL DOGE Mocktail & Mojito Range',
              brand: 'IL DOGE Italy',
              detail: 'Passion Fruit, Pina Colada, Blue Curacao, Mojito, Grenadine & Pomegranate',
              packHint: '700ml · Piece & Carton (6) · Available',
            },
            {
              name: 'IL DOGE Fruit & Tea Syrups',
              brand: 'IL DOGE Italy',
              detail: 'Strawberry, Peach, Peach Tea, Lemon Tea, Blackberry, Blueberry & Green Apple',
              packHint: '700ml · Piece & Carton (6) · Available',
            },
            {
              name: 'IL DOGE Signature Specialty Flavors',
              brand: 'IL DOGE Italy',
              detail: 'Pistachio, Basil, Ginger, Coconut, Cherry & Melon for custom menus',
              packHint: '700ml · Piece & Carton (6) · Available',
            },
          ],
        },
        {
          key: 'chai_matcha',
          number: '04',
          title: 'ZUMA Spiced Chai, Vanilla Chai & Matcha',
          subtitle: 'ZUMA UK · 100% Pure Matcha & Vegan Chai Blends',
          description:
            'Specialty UK beverage powders crafted for coffee shops—authentic black tea chai spiced with ginger, cinnamon, cardamom, and black pepper alongside 100% pure green tea matcha.',
          highlights: [
            'ZUMA Spiced & Vanilla Chai: Vegan Society approved 1kg tubs',
            'ZUMA Matcha: 100% finely ground green tea with zero fillers or preservatives',
            'Smooth solubility for hot lattes, iced matcha & blended drinks',
          ],
          featuredItems: [
            {
              name: 'Zuma Spiced Chai Powder',
              brand: 'ZUMA UK',
              detail: 'Indian-inspired black tea extract infused with ginger, cinnamon, cardamom & pepper',
              packHint: '1kg commercial tub · Available',
            },
            {
              name: 'Zuma Vanilla Chai Powder',
              brand: 'ZUMA UK',
              detail: 'Milder sweet vanilla balanced with aromatic black tea extract (Vegan approved)',
              packHint: '1kg commercial tub · Available',
            },
            {
              name: 'ZUMA Pure Matcha Powder',
              brand: 'ZUMA UK',
              detail: 'Vibrant 100% pure green tea powder, zero fillers or preservatives for hot & iced lattes',
              packHint: 'Commercial pack · Available',
            },
          ],
        },
      ],
      featuredHeading: 'In-Stock Category Spotlights',
      appExclusiveLabel: 'Pricing & ordering in App',
      partnersHeading: 'Featured International Beverage Partners',
      partnersList: [
        { name: 'Sweetbird', origin: 'Bristol, UK' },
        { name: 'IL DOGE', origin: 'Italy' },
        { name: 'ZUMA', origin: 'United Kingdom' },
        { name: 'Dreamy', origin: 'Italy' },
        { name: 'Moreno Caffè', origin: 'Naples, Italy' },
      ],
      bottomBannerText:
        'All available syrups, iced teas, chai, and matcha SKUs are ready for instant wholesale ordering inside the URUK B2B App.',
      bottomBannerCta: 'Go to Ordering App',
      catalog: {
        title: 'Live Google Sheet Product Catalog & Stock Status',
        subtitle:
          'Browse every item synced live from Google Sheets showing Available vs. Currently Unavailable status without displaying prices — order via the URUK App.',
        searchPlaceholder: 'Search by flavor name or brand...',
        allCategories: 'All Categories',
        availabilityAll: 'All',
        availabilityInStock: 'Available Only',
        availabilityOutOfStock: 'Unavailable',
        availableBadge: 'Available',
        unavailableBadge: 'Currently Unavailable',
        unitPiece: 'Piece',
        unitCarton: 'Carton',
        packLabel: 'Pack',
        totalLabel: 'Total Items',
        inStockCountLabel: 'Available',
        outOfStockCountLabel: 'Unavailable',
        emptySearch: 'No items match your current search or filter.',
        showMoreBtn: 'Show All Products',
        showLessBtn: 'Show Fewer Items',
        connectSheetBtn: 'Connect Google Sheet',
        syncNowBtn: 'Sync Sheet',
        syncingLabel: 'Syncing...',
        sheetPromptText: 'Currently using the built-in product list — link your Google Sheet URL to store it and sync live availability.',
        sheetConnectedText: 'Connected live to your Google Sheet — stock availability updated without displaying prices.',
        orderInAppShort: 'Order via App',
      },
      sheetModal: {
        title: 'Connect & Store Your Google Sheet',
        subtitle:
          'Paste your Google Apps Script Web App or Google Sheets URL to save it locally and automatically sync stock availability without exposing prices.',
        steps: [
          'Deploy the URUK Google Apps Script Web App or share a Google Sheet for viewing.',
          'Keep your Status or numeric column in the sheet—prices are never exposed on the site.',
          'Paste the URL below and click Save & Sync.',
        ],
        urlLabel: 'Google Sheet / Apps Script URL',
        urlPlaceholder: 'https://script.google.com/macros/s/.../exec',
        saveSyncBtn: 'Save & Sync Sheet',
        downloadCsvBtn: 'Download Ready CSV (Price-Free)',
        resetDefaultBtn: 'Reset to Built-In List',
        closeBtn: 'Close',
        savedSuccess: 'Link saved and product catalog synced.',
        sourceDefault: 'Active Source: Built-in catalog',
        sourceGoogle: 'Active Source: Live Google Sheet Connected',
        errors: {
          emptyUrl: 'Please enter a valid URL.',
          notPublic: 'This link requires public access — verify sharing or deployment permissions.',
          noProducts: 'No valid product rows were found in that sheet.',
          fetchFailed: 'Unable to fetch sheet data — check the link and try again.',
        },
      },
    },
    appShowcase: {
      kicker: 'DIGITAL B2B PROCUREMENT · URUK ORDERING APP',
      headline: 'The URUK Ordering App for Café Owners',
      subheadline:
        'Built for Iraqi café owners, restaurants, and hospitality buyers to view wholesale pricing, reorder weekly syrups, iced teas, chai & matcha in one tap, and schedule deliveries.',
      benefits: [
        'Browse all syrups, iced teas, chai & matcha with dedicated wholesale piece or carton rates.',
        'One-Tap Reorder for recurring weekly and monthly beverage stock replenishments.',
        'Scheduled direct delivery across Baghdad, Erbil, and every Iraqi governorate.',
        'Exclusive launch bundles and seasonal menu packages for cafés.',
      ],
      comingSoonBadge: 'Soon',
      iosBtn: 'App Store (iOS)',
      androidBtn: 'Google Play (Android)',
      webBtn: 'Web Ordering Portal',
      requestAccountBtn: 'Request Café App Account',
      mockup: {
        headerTitle: 'URUK B2B Portal',
        headerCity: 'Verified Partner · Wholesale',
        tabs: {
          catalog: 'Catalog',
          reorder: 'Reorder',
          delivery: 'Delivery',
        },
        catalogItems: [
          { name: 'Sweetbird Peach Iced Tea', brand: 'Sweetbird UK', unit: '1L Bottle / Case of 6' },
          { name: 'IL DOGE Salted Caramel', brand: 'IL DOGE Italy', unit: '700ml Bottle / Case of 6' },
          { name: 'Zuma Spiced Chai', brand: 'ZUMA UK', unit: '1kg Tub · Available' },
          { name: 'Zuma Matcha Powder', brand: 'ZUMA UK', unit: 'Pure Green Tea · Available' },
        ],
        reorderTitle: 'Weekly Standing Order',
        reorderItems: [
          '6× Sweetbird Caramel & Vanilla (1L)',
          '6× IL DOGE Mojito & Passion Fruit (700ml)',
          '3× ZUMA Spiced Chai & Matcha',
        ],
        reorderAction: 'Place One-Tap Reorder',
        reorderConfirmed: 'Order draft queued inside the URUK App',
        deliveryTitle: 'Scheduled Delivery & Contacts',
        deliverySteps: [
          { place: 'Baghdad Direct Desk', window: 'Daily dispatch · +964 773 800 0074' },
          { place: 'Erbil Direct Desk', window: 'Regular direct route · +964 770 975 3878' },
          { place: 'Basra, Najaf, Karbala & All Governorates', window: 'Verified & protected transit' },
        ],
      },
    },
    academy: {
      kicker: 'PROFESSIONAL TRAINING · URUK BARISTA ACADEMY',
      headline: 'URUK Barista Academy & Beverage Menu Craft',
      subheadline:
        'Hands-on practical and theoretical instruction preparing aspiring baristas and equipping café and hotel teams to craft modern iced teas, syrup signatures, chai, and matcha.',
      audiences: [
        {
          title: 'Aspiring Baristas & Individuals',
          detail: 'Practical station training and skill evaluation to launch your specialty beverage career.',
        },
        {
          title: 'Café Owners & Hospitality Teams',
          detail: 'Dedicated pre-opening and in-café staff training partnerships tailored to your drink menu.',
        },
      ],
      tracks: [
        {
          number: '01',
          title: 'Barista Foundation & Bar Workflow',
          audience: 'Core Craft & Consistency',
          description:
            'Master daily station setup, recipe calibration, speed of service, and beverage quality hygiene standards.',
          modules: ['Recipe dosing & measurement', 'Peak-hour station workflow', 'Daily equipment & bar hygiene'],
        },
        {
          number: '02',
          title: 'Milk Texturing & Latte Art',
          audience: 'Microfoam & Free-Pour Precision',
          description:
            'Control steam temperature and aeration to craft glossy microfoam for hot beverages, spiced chai lattes, and matcha.',
          modules: ['Milk stretching & temperature control', 'Speed & consistency during rush hours', 'Free-pour latte art execution'],
        },
        {
          number: '03',
          title: 'Syrup, Iced Tea, Chai & Matcha Menu Craft',
          audience: 'Menu R&D & Café Team Training',
          description:
            'Design profitable hot and cold menus featuring Sweetbird & IL DOGE syrups, instant iced teas, and ZUMA Chai & Matcha—plus full staff onboarding.',
          modules: ['Signature mocktail & iced tea builds', 'Chai & matcha hot/cold recipes', 'On-site café & hotel staff training'],
        },
      ],
      form: {
        title: 'Academy Enrollment & Training Inquiry',
        subtitle: 'Submit your details to connect directly with URUK’s training coordinator on WhatsApp for schedules and availability.',
        fullName: 'Full Name',
        fullNamePlaceholder: 'e.g. Ali Hussein',
        city: 'City / Governorate',
        cityOptions: ['Baghdad', 'Erbil', 'Basra', 'Najaf', 'Karbala', 'Mosul', 'Other Governorate'],
        applicantType: 'Applicant Type',
        applicantTypes: [
          { value: 'individual', label: 'Individual Trainee' },
          { value: 'cafe_team', label: 'Café Owner (Team Training)' },
        ],
        preferredTrack: 'Preferred Training Track',
        phone: 'Phone / WhatsApp Number',
        phonePlaceholder: '077X XXX XXXX',
        submitBtn: 'Enroll via WhatsApp',
        successTitle: 'Registration Ready',
        successBody: 'Your training inquiry has been prepared and opened in WhatsApp.',
        reopenWhatsapp: 'Open WhatsApp Again',
        resetBtn: 'Submit Another Inquiry',
        errors: {
          nameRequired: 'Please enter your full name.',
          phoneRequired: 'Please enter a phone or WhatsApp number.',
          phoneInvalid: 'Please enter a valid phone number (at least 10 digits).',
        },
      },
    },
    locations: {
      kicker: 'BAGHDAD & ERBIL · DIRECT CALL & WHATSAPP',
      headline: 'Direct Supply & Support Across Baghdad and Erbil',
      subheadline:
        'Connect directly by phone or WhatsApp with our Baghdad and Erbil desks for syrup, iced tea, chai, and matcha wholesale orders across Iraq.',
      hqCard: {
        label: 'Headquarters & Central Hub',
        title: 'Baghdad — Zayouna',
        address: 'Showroom, Central Warehouse & Barista Training Academy',
        services: [
          'B2B partner consultations & flavor tastings',
          'Daily order verification & wholesale dispatch',
          'Hands-on individual & café team training',
        ],
      },
      coverageCard: {
        label: 'Erbil Desk & Nationwide Logistics',
        title: 'Direct Delivery to Erbil & Every Governorate',
        description:
          'Dedicated Baghdad and Erbil contact desks coordinating protected delivery to Erbil, Basra, Najaf, Karbala, Sulaymaniyah, Mosul, and beyond.',
        governorates: ['Baghdad', 'Erbil', 'Basra', 'Najaf', 'Karbala', 'Sulaymaniyah', 'Nineveh', 'Babylon', 'Kirkuk', 'All Governorates'],
      },
      directContact: {
        label: 'Direct Phone & WhatsApp Contacts',
        baghdadTitle: 'Baghdad Number',
        erbilTitle: 'Erbil Number',
        callAction: 'Call Direct',
        whatsappAction: 'WhatsApp',
      },
      form: {
        title: 'Request a B2B Supply Partnership',
        subtitle: 'For cafés, restaurants, and hotels — share your project details and our sales team will respond promptly.',
        cafeName: 'Café / Business Name',
        cafeNamePlaceholder: 'e.g. Babylon Specialty Lounge',
        contactName: 'Contact Person',
        contactNamePlaceholder: 'Your full name',
        governorate: 'Governorate',
        governorates: ['Baghdad', 'Erbil', 'Basra', 'Najaf', 'Karbala', 'Sulaymaniyah', 'Nineveh', 'Other Governorate'],
        phone: 'WhatsApp Number',
        phonePlaceholder: '077X XXX XXXX',
        inquiryType: 'Inquiry Type',
        inquiryTypes: [
          'Syrup, Iced Tea & Chai wholesale supply',
          'New café beverage menu launch package',
          'Hotel & Restaurant supply (HoReCa)',
          'General inquiry / flavor tasting session',
        ],
        message: 'Additional Notes (Optional)',
        messagePlaceholder: 'Mention key brands, flavors, or estimated monthly needs...',
        submitBtn: 'Send Inquiry via WhatsApp',
        successTitle: 'Partnership Inquiry Prepared',
        successBody: 'Your message is ready in WhatsApp to complete your consultation with URUK.',
        reopenWhatsapp: 'Open WhatsApp Again',
        resetBtn: 'Send Another Inquiry',
        errors: {
          nameRequired: 'Please enter your business or contact name.',
          phoneRequired: 'Please enter your WhatsApp number.',
          phoneInvalid: 'Please enter a valid phone number.',
        },
      },
    },
    modal: {
      title: 'Request Café App Account',
      subtitle: 'Register your café to unlock wholesale piece & carton pricing and receive early-access app activation.',
      comingSoonNotice: 'Store links are finalizing — submit below and our team will activate your account and message you the download link directly on WhatsApp.',
      cafeName: 'Café / Business Name',
      cafeNamePlaceholder: 'e.g. Uruk Lounge',
      governorate: 'Governorate',
      governorates: ['Baghdad', 'Erbil', 'Basra', 'Najaf', 'Karbala', 'Sulaymaniyah', 'Nineveh', 'Other Governorate'],
      phone: 'Phone / WhatsApp Number',
      phonePlaceholder: '077X XXX XXXX',
      monthlyVolume: 'Estimated Monthly Need',
      volumeOptions: ['Syrups, Iced Tea & Chai menu pack', 'Weekly bar replenishment', 'Monthly carton wholesale', 'New café opening soon'],
      submitBtn: 'Request Activation via WhatsApp',
      cancelBtn: 'Cancel',
      successTitle: 'Activation Request Prepared',
      successBody: 'Send the pre-filled WhatsApp message so our team can activate your B2B account.',
      reopenWhatsapp: 'Open WhatsApp',
      closeBtn: 'Close',
      errors: {
        cafeRequired: 'Please enter your café name.',
        phoneRequired: 'Please enter your WhatsApp number.',
        phoneInvalid: 'Please enter a valid phone number.',
      },
    },
    footer: {
      description: 'B2B supplier of UK & Italian syrups, instant iced teas, spiced chai, pure matcha, and barista training across Baghdad, Erbil, and all of Iraq.',
      quickLinksTitle: 'Navigation',
      coverageTitle: 'Baghdad & Erbil Contacts',
      coverageText: 'Direct supply across Baghdad, Erbil, and all Iraqi governorates.',
      baghdadLabel: 'Baghdad',
      erbilLabel: 'Erbil',
      appTitle: 'B2B Ordering App',
      digitalCardLabel: 'Digital Business Card',
      copyright: '© 2026 URUK Beverage & Café Solutions. All rights reserved.',
    },
    floatingWhatsappLabel: 'WhatsApp',
  },
};
