export type Language = 'ar' | 'en';

export type B2BCategoryKey = 'coffee' | 'syrups' | 'powders' | 'equipment';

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
    signature: {
      kicker: string;
      name: string;
      subtitle: string;
      note: string;
      specs: { label: string; value: string }[];
      tastingLabel: string;
      tastingNotes: string[];
      brewLabel: string;
      brewMethods: string[];
    };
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
      primaryPhoneLabel: string;
      managementPhoneLabel: string;
      emailLabel: string;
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
    appTitle: string;
    digitalCardLabel: string;
    copyright: string;
  };
  floatingWhatsappLabel: string;
}

export const translations: Record<Language, TranslationContent> = {
  ar: {
    dir: 'rtl',
    brandTagline: 'مهد الحضارة · قهوة مختصة وحلول متكاملة للمشروبات',
    nav: {
      home: 'الرئيسية',
      story: 'قصتنا والمحمصة',
      solutions: 'حلول الكوفي شوب',
      app: 'تطبيق الطلب',
      academy: 'تدريب الباريستا',
      contact: 'تواصل معنا',
      orderViaApp: 'اطلب عبر التطبيق',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      kicker: 'المقر الرئيسي: بغداد · توصيل مباشر لجميع محافظات العراق',
      headline: 'أوروك — حيث بدأت حكاية القهوة المختصة',
      subheadline:
        'شريكك المتكامل في تحميص القهوة المختصة، توريد حلول المشروبات العالمية لأصحاب الكوفي شوب والمطاعم والفنادق، وتأهيل الباريستا المحترفين من مقرنا في بغداد إلى كافة المحافظات.',
      primaryCta: 'حمّل تطبيق الطلب للكوفي شوب',
      secondaryCta: 'سجّل في تدريب الباريستا',
      scrollCue: 'اكتشف محمصة أوروك',
      trustItems: [
        '100% Specialty Arabica',
        'المقر الرئيسي: بغداد — زيونة',
        'توصيل مجدول لجميع المحافظات',
        'وكلاء وشركاء لأبرز العلامات العالمية',
        'تدريب عملي معتمد للأفراد والفرق',
      ],
    },
    story: {
      kicker: 'مهد الحضارة · BORN IN MESOPOTAMIA',
      headline: 'من أول مدينة في التاريخ، نعيد صياغة حرفة القهوة',
      paragraphs: [
        'تستلهم محمصة أوروك اسمها وروحها من أقدم مدينة عرفتها البشرية في بلاد الرافدين — حيث اشتعلت أولى شرارات الحضارة، وتكوّنت الحرف الدقيقة، وبدأت الحكاية.',
        'نجمع في أوروك بين إرث الضيافة الأصيل ودقة التحميص الحديث لنمنح الكوفي شوب والمشاريع الفندقية ثباتاً استثنائياً في الطعم، وتوريداً موثوقاً من مستودعاتنا ومحمصة زيونة في بغداد إلى كافة المحافظات.',
      ],
      craftLabel: 'حرفة التحميص · بغداد',
      craftCaption: 'تحميص دفعات دقيقة لضمان ثبات النكهة في كل كوب إسبريسو',
      signature: {
        kicker: 'إصدار المحمصة الرئيسي · استعراض الحرفة',
        name: 'URUK Espresso Blend',
        subtitle: 'خلطة الإسبريسو المميزة · 1 KG',
        note: 'مخصص لأصحاب الكوفي شوب والباحثين عن قوام متوازن وثابت يومياً (تفاصيل الجملة والطلب عبر التطبيق)',
        specs: [
          { label: 'المنشأ', value: 'البرازيل (Minas Gerais / Cerrado)' },
          { label: 'الارتفاع', value: '900 – 1,200 م' },
          { label: 'السلالة', value: 'Bourbon & Catuai' },
          { label: 'المعالجة', value: 'طبيعية (Natural)' },
          { label: 'درجة التحميص', value: 'متوسطة إلى متوسطة داكنة' },
        ],
        tastingLabel: 'إيحاءات التذوق',
        tastingNotes: ['شوكولاتة داكنة', 'مكسرات محمصة', 'كراميل', 'فانيلا'],
        brewLabel: 'طرق التحضير الموصى بها',
        brewMethods: ['Espresso', 'Filter', 'Moka Pot', 'Turkish'],
      },
    },
    b2b: {
      kicker: 'توريد الأعمال والضيافة · B2B SOLUTIONS',
      headline: 'حلول متكاملة للكوفي شوب والمطاعم والفنادق',
      subheadline:
        'من حبوب القهوة المحمصة يومياً إلى السيروبات، الباودر، الصوصات، ومعدات البار التجارية — نضمن لك توفر المخزون، مطابقة الطلبات بدقة، والتوصيل المجدول لجميع المحافظات.',
      noPriceNote: 'الأسعار وباقات الجملة (بالقطعة أو الكارتون) متوفرة حصرياً داخل تطبيق أوروك لأصحاب الكوفي شوب.',
      reliabilityItems: [
        {
          title: 'مخزون منظم ومتوفر',
          detail: 'سلاسل توريد مستمرة لأكثر من 200 صنف احترافي',
        },
        {
          title: 'مطابقة دقيقة للطلبات',
          detail: 'تجهيز وفحص كل فاتورة قبل خروجها من مستودع بغداد',
        },
        {
          title: 'شحن لكافة المحافظات',
          detail: 'جدولة توصيل مباشرة لبغداد، أربيل، وكافة محافظات العراق',
        },
      ],
      pillars: [
        {
          key: 'coffee',
          number: '01',
          title: 'القهوة المختصة والتجارية',
          subtitle: 'URUK Roastery · Moreno · القهوة التركية',
          description:
            'حبوب أرابيكا مختصة محمصة في أوروك، وخلطات إسبريسو إيطالية كلاسيكية للبار التجاري والكبسولات، بالإضافة إلى القهوة التركية.',
          highlights: ['تحميص متوازن للبار اليومي', 'ثبات الاستخلاص مع الحليب', 'خيارات أوزان وكارتون للكافيهات'],
          featuredItems: [
            {
              name: 'URUK Espresso Blend',
              brand: 'URUK Roastery',
              detail: 'أرابيكا برازيلية 100% — شوكولاتة داكنة وكراميل',
              packHint: 'أكياس 1 كجم · طلب عبر التطبيق',
            },
            {
              name: 'Moreno Extra Bar & Gran Miscela',
              brand: 'Moreno Caffè',
              detail: 'خلطات إسبريسو إيطالية بار وكبسولات نابوليتانو وأروما توب',
              packHint: 'حبوب 1 كجم وكبسولات · جملة ومفرد',
            },
            {
              name: 'Moreno Super Bar & Top Espresso',
              brand: 'Moreno Caffè',
              detail: 'قوام غني وكريما كثيفة للمقاهي ذات التشغيل العالي',
              packHint: 'عبوات 1 كجم · متوفر في التطبيق',
            },
            {
              name: 'القهوة التركية المختارة',
              brand: 'URUK Selection',
              detail: 'درجات N و S بنعومة طحن تقليدية للضيافة الشرقية',
              packHint: 'أوزان 500 جم وكارتون · عبر التطبيق',
            },
          ],
        },
        {
          key: 'syrups',
          number: '02',
          title: 'السيروبات والبيوريه والآيس تي',
          subtitle: 'Sweetbird · IL DOGE · Bristol Syrup Co · Dreamy',
          description:
            'تشكيلة نكهات احترافية للمشروبات الساخنة والباردة والموهيتو والسموذي، مع خيارات خالية من السكر ونكهات نباتية وموسمية.',
          highlights: ['نكهات كلاسيكية ومبتكرة', 'خيارات خالية من السكر', 'قوام طبيعي للموهيتو والسموذي'],
          featuredItems: [
            {
              name: 'سيروبات Sweetbird الاحترافية',
              brand: 'Sweetbird (England)',
              detail: 'فانيلا، كراميل مملح، بندق، ورد، كركديه، ونكهات خالية من السكر',
              packHint: 'عبوات 1 لتر و 250 مل',
            },
            {
              name: 'سيروبات IL DOGE الإيطالية',
              brand: 'IL DOGE',
              detail: 'نعناع، فراولة، زعفران، مانجا، كراميل، وخيارات خالية من السكر',
              packHint: 'عبوات 700 مل · تشكيلة كاملة',
            },
            {
              name: 'سيروبات وعصائر البار المختصة',
              brand: 'Bristol Syrup Co',
              detail: 'باشن فروت، توت، ورد، وعصائر اللايم والليمون للكوكتيلات الباردة',
              packHint: 'عبوات بار احترافية',
            },
            {
              name: 'بيوريه الفواكه المركّز',
              brand: 'Dreamy & Sweetbird',
              detail: 'مانجا، فراولة، خوخ، باشن فروت، كيوي، توت العليق، جوز الهند',
              packHint: 'عبوات 1 لتر · طلب بالكارتون أو القطعة',
            },
          ],
        },
        {
          key: 'powders',
          number: '03',
          title: 'الباودر، الماتشا، الفراب والصوصات',
          subtitle: 'ZUMA · Sweetbird Frappé · IL DOGE Sauces · Fillings',
          description:
            'حلول الهوت شوكولاتة الفاخرة، شاي الكرك والفانيلا، الماتشا، خلطات الفراب، بالإضافة إلى الصوصات وحشوات الكافيهات والحلويات.',
          highlights: ['هوت شوكولاتة أصلية وداكنة وبيضاء', 'خلطات فرابيه ثابتة القوام', 'صوصات وحشوات احترافية'],
          featuredItems: [
            {
              name: 'هوت شوكولاتة وماتشا وشاي ZUMA',
              brand: 'ZUMA',
              detail: 'داكنة، أصلية، بيضاء، عضوية، شاي كرك بالتوابل، وماتشا احترافية',
              packHint: 'عبوات الكافيهات · عبر التطبيق',
            },
            {
              name: 'خلطات فرابيه Sweetbird Frappé',
              brand: 'Sweetbird',
              detail: 'قهوة، موكا، شوكولاتة، توفي، وفانيلا نباتية للمشروبات المثلجة',
              packHint: 'أكياس تحضير سريعة · جملة',
            },
            {
              name: 'صوصات الزينة والمشروبات',
              brand: 'IL DOGE & ZUMA',
              detail: 'صوص كراميل، شوكولاتة داكنة، وشوكولاتة بيضاء 1.89 لتر',
              packHint: 'عبوات تشغيلية 1.89 لتر',
            },
            {
              name: 'حشوات البستاشيو واللوتس والشوكولاتة',
              brand: 'Bakery & Bar Fillings',
              detail: 'بستاشيو، لوتس 5 كجم، أوريو، كندر، ونوتيلا عادية/بيضاء/دارك 10 كجم',
              packHint: 'أحجام تجارية 5 كجم و 10 كجم',
            },
          ],
        },
        {
          key: 'equipment',
          number: '04',
          title: 'معدات الباريستا، الخلاطات والتنظيف',
          subtitle: 'Blendtec Commercial · Cafetto · أدوات البار',
          description:
            'خلاطات تجارية فائقة التحمل، أدوات معايرة وتحضير دقيقة للباريستا، ومنظفات معتمدة لإطالة عمر مكائن الإسبريسو والمطاحن.',
          highlights: ['خلاطات تجارية ومحطات شطف', 'أدوات معايرة وتحضير V60', 'مواد صيانة يومية معتمدة'],
          featuredItems: [
            {
              name: 'خلاطات Blendtec Commercial',
              brand: 'Blendtec',
              detail: 'خلاطات تجارية صامتة وقوية، أباريق وشفرات احترافية، ومحطات شطف سريعة',
              packHint: 'تجهيز بار الكوفي شوب',
            },
            {
              name: 'منظفات مكائن ومطاحن Cafetto',
              brand: 'Cafetto',
              detail: 'منظفات غروب الإسبريسو، المطاحن، وأنابيب تبخير الحليب',
              packHint: 'صيانة وقائية معتمدة',
            },
            {
              name: 'أدوات المعايرة والاستخلاص',
              brand: 'Barista Gear',
              detail: 'تمبر وموزعات، بورتافلتر مكشوف، موازين دقيقة، ودلال تبخير حليب',
              packHint: 'تجهيز طواقم البار',
            },
            {
              name: 'أدوات الترشيح ومكملات البار',
              brand: 'Brew & Service',
              detail: 'أدوات V60، موكا بوت، شيكر، مكاييل سيروب، فراشي ومناشف ومكابس كريمة',
              packHint: 'جميع الملحقات في التطبيق',
            },
          ],
        },
      ],
      featuredHeading: 'أبرز الأصناف المطلوبة للكوفي شوب',
      appExclusiveLabel: 'الأسعار والطلب في التطبيق',
      partnersHeading: 'علامات وشركاء عالميون نوفرهم لمشروعك',
      partnersList: [
        { name: 'URUK Roastery', origin: 'Baghdad' },
        { name: 'Sweetbird', origin: 'England' },
        { name: 'ZUMA', origin: 'United Kingdom' },
        { name: 'Bristol Syrup Co', origin: 'United Kingdom' },
        { name: 'IL DOGE', origin: 'Italy' },
        { name: 'Dreamy', origin: 'Italy' },
        { name: 'Moreno Caffè', origin: 'Naples, Italy' },
        { name: 'Blendtec Commercial', origin: 'USA' },
        { name: 'Cafetto', origin: 'Australia' },
      ],
      bottomBannerText:
        'جميع هذه الفئات وأكثر من 200 صنف متوفرة للطلب الفوري والجملة عبر تطبيق أوروك الخاص بأصحاب الكوفي شوب.',
      bottomBannerCta: 'انتقل إلى تطبيق الطلب',
      catalog: {
        title: 'دليل أصناف أوروك الكامل وحالة التوفر',
        subtitle:
          'تصفح جميع الأصناف المرتبطة بشيت المنتجات مع بيان التوفر المباشر (متوفر / غير متوفر) بدون عرض أي أسعار — للطلب والأسعار استخدم تطبيق أوروك أو تواصل معنا.',
        searchPlaceholder: 'ابحث باسم المنتج أو العلامة التجارية...',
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
        sheetConnectedText: 'مرتبط بملف Google Sheet المحفوظ — حالة التوفر محدثة بدون عرض الأسعار.',
        orderInAppShort: 'اطلب عبر التطبيق',
      },
      sheetModal: {
        title: 'ربط وتخزين رابط Google Sheet للمنتجات',
        subtitle:
          'أدخل رابط جدول بيانات Google Sheets الخاص بك ليتم حفظه في المتصفح وسحب جميع الأصناف وحالة التوفر (متوفر / غير متوفر) تلقائياً بدون إظهار الأسعار.',
        steps: [
          'افتح Google Sheet واضغط "مشاركة (Share)" ثم اختر "أي شخص لديه الرابط (Anyone with the link · Viewer)".',
          'تأكد من وجود عمود الحالة (متوفر / غير متوفر) أو عمود السعر الداخلي (حيث يُعتبر أكبر من 0 متوفراً و0 غير متوفر بدون عرض السعر).',
          'الصق رابط الشيت بالأسفل واضغط "حفظ ومزامنة" لتخزين الرابط والبيانات.',
        ],
        urlLabel: 'رابط Google Sheet',
        urlPlaceholder: 'https://docs.google.com/spreadsheets/d/.../edit',
        saveSyncBtn: 'حفظ ومزامنة البيانات',
        downloadCsvBtn: 'تحميل الشيت الجاهز (CSV بدون أسعار)',
        resetDefaultBtn: 'استعادة القائمة الافتراضية',
        closeBtn: 'إغلاق',
        savedSuccess: 'تم حفظ رابط الشيت ومزامنة المنتجات بنجاح.',
        sourceDefault: 'المصدر الحالي: القائمة المدمجة الافتراضية',
        sourceGoogle: 'المصدر الحالي: Google Sheet مربوط ومحفوظ',
        errors: {
          emptyUrl: 'يرجى إدخال رابط Google Sheet أو رابط CSV صحيح.',
          notPublic: 'الشيت غير مفتوح للقراءة العامة — تأكد من تفعيل "أي شخص لديه الرابط (Viewer)" في Google Sheets.',
          noProducts: 'لم يتم العثور على منتجات صالحة داخل الملف — تحقق من أعمدة الشيت.',
          fetchFailed: 'تعذر جلب البيانات من الرابط — تأكد من صحة الرابط والاتصال بالإنترنت.',
        },
      },
    },
    appShowcase: {
      kicker: 'الطلب الرقمي المباشر · URUK ORDERING APP',
      headline: 'تطبيق أوروك لإدارة طلبات الكوفي شوب بسهولة',
      subheadline:
        'صُمم خصيصاً لأصحاب ومديري الكوفي شوب والمطاعم لتصفح الأسعار التجارية، إعادة الطلب بضغطة واحدة، ومتابعة مواعيد التوصيل في بغداد وكافة المحافظات.',
      benefits: [
        'تصفح كافة الأصناف والكميات (بالقطعة أو بالكارتون) بأسعار الجملة المخصصة للكوفي شوب.',
        'إعادة طلب سريعة (One-Tap Reorder) للطلبيات الأسبوعية والشهرية المعتادة.',
        'جدولة التوصيل المباشر من مستودع بغداد إلى باب مشروعك في بغداد أو أي محافظة.',
        'عروض حصرية وحزم افتتاح متكاملة للكوفي شوب الجديدة.',
      ],
      comingSoonBadge: 'قريباً — فعّل حسابك مبكراً',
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
          { name: 'URUK Espresso Blend', brand: 'محمصة أوروك', unit: 'قطعة 1 كجم / كارتون 10 كجم' },
          { name: 'Sweetbird Vanilla Syrup', brand: 'Sweetbird', unit: 'قنينة 1 لتر / كارتون 6 قطع' },
          { name: 'ZUMA Dark Hot Chocolate', brand: 'ZUMA', unit: 'علبة 2 كجم / كارتون تجاري' },
          { name: 'Cafetto Espresso Clean', brand: 'Cafetto', unit: 'عبوة صيانة / حزمة شهرية' },
        ],
        reorderTitle: 'الطلب الأسبوعي المعتاد',
        reorderItems: [
          '12× URUK Espresso Blend (1KG)',
          '6× Sweetbird Caramel & Vanilla (1L)',
          '4× ZUMA Hot Chocolate Original',
        ],
        reorderAction: 'تأكيد إعادة الطلب',
        reorderConfirmed: 'تم تجهيز المسودة بنجاح داخل التطبيق',
        deliveryTitle: 'مسارات التوصيل المجدولة',
        deliverySteps: [
          { place: 'بغداد (زيونة، الكرادة، المنصور، الأعظمية)', window: 'توصيل يومي مجدول' },
          { place: 'أربيل والسليمانية ودهوك', window: 'شحن مباشر منتظم' },
          { place: 'البصرة، النجف، كربلاء وبقية المحافظات', window: 'شحن مبرد ومطابق للفواتير' },
        ],
      },
    },
    academy: {
      kicker: 'التأهيل المهني · URUK BARISTA ACADEMY',
      headline: 'أكاديمية أوروك لتدريب الباريستا وتأهيل فرق العمل',
      subheadline:
        'منهج عملي ونظري متكامل يُدار من مقرنا في بغداد، موجه لبناء مسار مهني للأفراد وتأهيل طواقم الكوفي شوب والفنادق قبل الافتتاح أو أثناء التشغيل.',
      audiences: [
        {
          title: 'للأفراد والمبتدئين',
          detail: 'تدريب عملي مكثف وتقييم فعلي يؤهلك للعمل باحتراف خلف بار القهوة المختصة.',
        },
        {
          title: 'لأصحاب الكوفي شوب والفنادق',
          detail: 'شراكات تدريبية لتأهيل طواقم العمل داخل الأكاديمية أو في موقع الكوفي شوب نفسه.',
        },
      ],
      tracks: [
        {
          number: '01',
          title: 'أساسيات الباريستا والإسبريسو',
          audience: 'تأهيل الأساس والمهارة العملية',
          description:
            'فهم سلالات القهوة ومعالجتها، معايرة الطاحونة (Dial-in)، قواعد الاستخلاص المتوازن، وضبط نظافة وسلامة البار اليومية.',
          modules: ['كيمياء القهوة والتحميص', 'معايرة الطاحونة والجرعات', 'بروتوكولات تنظيف وصيانة المكائن'],
        },
        {
          number: '02',
          title: 'فن اللاتيه وتبخير الحليب',
          audience: 'قوام الحليب والصب الحر',
          description:
            'التحكم الدقيق بدرجة الحرارة وإدخال الهواء لإنتاج رغوة حريرية متجانسة، مع تطبيق عملي للقلب، التوليب، والروزيتا.',
          modules: ['فيزياء تبخير الحليب', 'ثبات القوام في الطلبات السريعة', 'الصب الحر والرسم الاحترافي'],
        },
        {
          number: '03',
          title: 'تطوير المنيو والمشروبات الحديثة',
          audience: 'أصحاب الكافيهات وتدريب الفرق',
          description:
            'تصميم منيو مربح ومتوازن باستخدام السيروبات، الماتشا، الفراب، والقهوة المقطرة (V60)، مع تدريب عملي لطاقم الكوفي شوب.',
          modules: ['هندسة المشروبات الباردة والساخنة', 'تحضير القهوة المقطرة V60', 'تأهيل وتقييم طواقم الافتتاح'],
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
        successBody: 'تم فتح محادثة واتساب مع منسق التدريب في أكاديمية أوروك.',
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
      kicker: 'المقر والتغطية · BAGHDAD HQ & NATIONWIDE DELIVERY',
      headline: 'مقرنا في بغداد، وتوصيلنا يغطي كافة المحافظات',
      subheadline:
        'تواصل مباشرة مع فريق المبيعات والتوريد في بغداد لتنسيق باقات التوريد الدورية أو حجز استشارة افتتاح كوفي شوب جديد.',
      hqCard: {
        label: 'المقر الرئيسي والمركز اللوجستي',
        title: 'بغداد — زيونة',
        address: 'صالة العرض، المحمصة، المستودع المركزي، وأكاديمية التدريب',
        services: [
          'استقبال أصحاب الكوفي شوب وتجربة العينات',
          'تجهيز ومطابقة طلبات الجملة يومياً',
          'عقد الدورات العملية للأفراد وفرق الكافيهات',
        ],
      },
      coverageCard: {
        label: 'شبكة التوصيل المباشر',
        title: 'تغطية شاملة لجميع محافظات العراق',
        description:
          'من بغداد وأربيل إلى البصرة والنجف وكربلاء والموصل وبقية المحافظات — نصل بطلباتك بمواعيد مجدولة وتغليف يحافظ على جودة البن والمشروبات.',
        governorates: ['بغداد', 'أربيل', 'البصرة', 'النجف', 'كربلاء', 'السليمانية', 'نينوى', 'بابل', 'كركوك', 'كافة المحافظات'],
      },
      directContact: {
        label: 'قنوات التواصل المباشرة',
        primaryPhoneLabel: 'مبيعات التوريد والواتساب',
        managementPhoneLabel: 'الإدارة وتطوير الأعمال',
        emailLabel: 'البريد الإلكتروني',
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
          'توريد دوري لكوفي شوب قائم',
          'تجهيز وتأسيس كوفي شوب جديد',
          'توريد فنادق ومطاعم (HoReCa)',
          'استفسار عام / عينات تذوق',
        ],
        message: 'ملاحظات إضافية (اختياري)',
        messagePlaceholder: 'اذكر الأصناف المطلوبة أو حجم الاستهلاك التقريبي...',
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
      monthlyVolume: 'الاستهلاك الشهري التقديري للقهوة',
      volumeOptions: ['أقل من 20 كجم / شهرياً', '20 – 60 كجم / شهرياً', 'أكثر من 60 كجم / شهرياً', 'مشروع جديد قيد الافتتاح'],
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
      description: 'محمصة قهوة مختصة، شريك توريد متكامل لأصحاب الكوفي شوب، وأكاديمية تدريب باريستا — انطلاقاً من بغداد إلى كافة محافظات العراق.',
      quickLinksTitle: 'روابط سريعة',
      coverageTitle: 'المقر والتغطية',
      coverageText: 'المقر الرئيسي: بغداد — زيونة. توصيل مباشر ومجدول إلى بغداد، أربيل، وكافة محافظات العراق.',
      appTitle: 'تطبيق الطلب للأعمال',
      digitalCardLabel: 'بطاقة الأعمال الرقمية',
      copyright: '© 2026 URUK Specialty Coffee & Beverage Solutions. جميع الحقوق محفوظة.',
    },
    floatingWhatsappLabel: 'تواصل واتساب',
  },
  en: {
    dir: 'ltr',
    brandTagline: 'Born in Mesopotamia · Specialty Coffee & Beverage Solutions',
    nav: {
      home: 'Home',
      story: 'Story & Roastery',
      solutions: 'B2B Solutions',
      app: 'Ordering App',
      academy: 'Academy',
      contact: 'Contact',
      orderViaApp: 'Order via App',
      openMenu: 'Open Menu',
      closeMenu: 'Close Menu',
    },
    hero: {
      kicker: 'Baghdad Headquarters · Direct Delivery Across All Iraqi Governorates',
      headline: 'URUK — Born in Mesopotamia. Crafted for Modern Cafés.',
      subheadline:
        'Your end-to-end specialty coffee roastery, B2B café and hospitality supply partner, and professional barista training academy — headquartered in Baghdad with nationwide delivery.',
      primaryCta: 'Get the B2B Ordering App',
      secondaryCta: 'Join Barista Training',
      scrollCue: 'Explore the Roastery',
      trustItems: [
        '100% Specialty Arabica',
        'HQ: Baghdad — Zayouna',
        'Nationwide Scheduled Delivery',
        'Authorized Global Brand Partner',
        'Certified Practical Training',
      ],
    },
    story: {
      kicker: 'BORN IN MESOPOTAMIA · HERITAGE & ROASTING CRAFT',
      headline: 'From the world’s first city, we honor the origin of craft',
      paragraphs: [
        'URUK draws its name and ethos from the earliest city in human history on the banks of Mesopotamia—where fire, craft, and civilization first awakened.',
        'We unite timeless hospitality with precision small-batch roasting so cafés, restaurants, and hotels across Iraq receive unwavering cup consistency and dependable stock continuity from our Baghdad roastery and central hub.',
      ],
      craftLabel: 'Small-Batch Craft · Baghdad',
      craftCaption: 'Precision roast curves engineered for daily espresso bar consistency',
      signature: {
        kicker: 'Signature Roastery Showcase · Craft Profile',
        name: 'URUK Espresso Blend',
        subtitle: 'Flagship Espresso Roast · 1 KG',
        note: 'Engineered for high-volume cafés seeking sweet balance and rich crema every shift (wholesale pricing inside the URUK App)',
        specs: [
          { label: 'Origin', value: 'Brazil (Minas Gerais / Cerrado)' },
          { label: 'Altitude', value: '900 – 1,200m' },
          { label: 'Variety', value: 'Bourbon & Catuai' },
          { label: 'Process', value: 'Natural' },
          { label: 'Roast Profile', value: 'Medium to Medium-Dark' },
        ],
        tastingLabel: 'Tasting Notes',
        tastingNotes: ['Dark Chocolate', 'Roasted Nuts', 'Caramel', 'Vanilla'],
        brewLabel: 'Recommended Brew Methods',
        brewMethods: ['Espresso', 'Filter', 'Moka Pot', 'Turkish'],
      },
    },
    b2b: {
      kicker: 'WHOLESALE & HOSPITALITY · B2B SOLUTIONS',
      headline: 'Complete Supply Solutions for Modern Cafés & Hotels',
      subheadline:
        'From daily roasted specialty beans to global syrups, purées, powders, sauces, and commercial bar gear — backed by organized inventory, verified order matching, and scheduled nationwide delivery.',
      noPriceNote: 'Wholesale and piece-vs-carton pricing are available exclusively inside the URUK B2B Ordering App.',
      reliabilityItems: [
        {
          title: 'Organized Stock Continuity',
          detail: 'Reliable supply across 200+ professional hospitality SKUs',
        },
        {
          title: 'Verified Order Matching',
          detail: 'Every invoice and pack count checked prior to dispatch',
        },
        {
          title: 'All-Governorate Logistics',
          detail: 'Scheduled delivery from Baghdad to Erbil and every province',
        },
      ],
      pillars: [
        {
          key: 'coffee',
          number: '01',
          title: 'Specialty & Commercial Coffee',
          subtitle: 'URUK Roastery · Moreno Caffè · Turkish Coffee',
          description:
            'In-house roasted URUK Arabica blends alongside classic Italian bar espresso lines, capsules, and authentic Turkish coffee selections.',
          highlights: ['Consistent daily bar extraction', 'Balanced milk & black profiles', 'Café & HoReCa bulk formats'],
          featuredItems: [
            {
              name: 'URUK Espresso Blend',
              brand: 'URUK Roastery',
              detail: '100% Brazilian Arabica — dark chocolate, caramel, roasted nuts',
              packHint: '1kg bags · Order via App',
            },
            {
              name: 'Moreno Extra Bar & Gran Miscela',
              brand: 'Moreno Caffè',
              detail: 'Classic Italian espresso blends plus Napoletano & Aroma Top capsules',
              packHint: '1kg beans & capsules · Piece / Carton',
            },
            {
              name: 'Moreno Super Bar & Top Espresso',
              brand: 'Moreno Caffè',
              detail: 'Full-bodied crema built for busy commercial espresso bars',
              packHint: '1kg commercial packs · In App',
            },
            {
              name: 'Traditional Turkish Coffee',
              brand: 'URUK Selection',
              detail: 'N and S roast grades finely milled for authentic hospitality service',
              packHint: '500g & carton supply · In App',
            },
          ],
        },
        {
          key: 'syrups',
          number: '02',
          title: 'Syrups, Purées & Iced Tea',
          subtitle: 'Sweetbird · IL DOGE · Bristol Syrup Co · Dreamy',
          description:
            'Curated international flavor houses for hot lattes, iced teas, lemonades, mojitos, and signature fruit smoothies—including sugar-free options.',
          highlights: ['Classic & botanical flavors', 'Sugar-free café staples', 'Concentrated real-fruit purées'],
          featuredItems: [
            {
              name: 'Sweetbird Professional Syrups',
              brand: 'Sweetbird (England)',
              detail: 'Vanilla, salted caramel, hazelnut, rose, hibiscus, and sugar-free range',
              packHint: '1L & 250ml bottles',
            },
            {
              name: 'IL DOGE Italian Syrups',
              brand: 'IL DOGE',
              detail: 'Mint, strawberry, saffron, mango, caramel, plus sugar-free editions',
              packHint: '700ml glass/PET · Full lineup',
            },
            {
              name: 'Bristol Bar Syrups & Juices',
              brand: 'Bristol Syrup Co',
              detail: 'Passion fruit, berry, floral syrups, plus pure lime and lemon bar juices',
              packHint: 'Bar-ready commercial bottles',
            },
            {
              name: 'Fruit Smoothies & Purées',
              brand: 'Dreamy & Sweetbird',
              detail: 'Mango, strawberry, peach, passion fruit, kiwi, raspberry, coconut',
              packHint: '1L packs · Piece or Carton',
            },
          ],
        },
        {
          key: 'powders',
          number: '03',
          title: 'Powders, Matcha, Frappé & Sauces',
          subtitle: 'ZUMA · Sweetbird Frappé · IL DOGE Sauces · Fillings',
          description:
            'Rich hot chocolates, spiced & vanilla chai, ceremonial-style matcha, smooth frappé bases, and high-yield dessert & beverage sauces.',
          highlights: ['Dark, white & organic chocolates', 'Smooth blended frappé bases', 'Commercial pastry & drink fillings'],
          featuredItems: [
            {
              name: 'ZUMA Hot Chocolates, Chai & Matcha',
              brand: 'ZUMA',
              detail: 'Original, dark, white, organic Dominican chocolate, spiced chai & matcha',
              packHint: 'Commercial tins & cartons · In App',
            },
            {
              name: 'Sweetbird Frappé Powders',
              brand: 'Sweetbird',
              detail: 'Coffee, mocha, chocolate, toffee, and vegan vanilla blended bases',
              packHint: 'Café prep pouches · Wholesale',
            },
            {
              name: 'Beverage & Dessert Sauces',
              brand: 'IL DOGE & ZUMA',
              detail: 'Caramel, dark chocolate, and white chocolate squeeze & pump sauces',
              packHint: '1.89L high-volume bottles',
            },
            {
              name: 'Pistachio, Lotus & Chocolate Fillings',
              brand: 'Bakery & Bar Fillings',
              detail: 'Pistachio, Lotus 5kg, Oreo, Kinder, and Nutella Classic/White/Dark 10kg',
              packHint: '5kg & 10kg commercial tubs',
            },
          ],
        },
        {
          key: 'equipment',
          number: '04',
          title: 'Barista Gear, Blenders & Cleaning',
          subtitle: 'Blendtec Commercial · Cafetto · Bar Tools',
          description:
            'Heavy-duty commercial blenders, calibrated barista accessories, pour-over tools, and certified espresso machine & grinder cleaning chemistry.',
          highlights: ['High-output commercial blenders', 'Precision tampers & scales', 'Certified machine care'],
          featuredItems: [
            {
              name: 'Blendtec Commercial Blenders',
              brand: 'Blendtec',
              detail: 'Commercial sound-enclosure blenders, jars, blades & rapid pitcher rinsers',
              packHint: 'Complete café bar setup',
            },
            {
              name: 'Cafetto Cleaning & Maintenance',
              brand: 'Cafetto',
              detail: 'Espresso grouphead cleaners, grinder purgers & milk frother sanitizers',
              packHint: 'Certified daily bar care',
            },
            {
              name: 'Calibration & Extraction Tools',
              brand: 'Barista Gear',
              detail: 'Tampers, distributors, bottomless portafilters, digital scales & milk pitchers',
              packHint: 'Full barista station gear',
            },
            {
              name: 'Pour-Over & Bar Accessories',
              brand: 'Brew & Service',
              detail: 'V60 drippers, moka pots, shakers, syrup pumps, brushes, towels & whippers',
              packHint: 'Browse all accessories in App',
            },
          ],
        },
      ],
      featuredHeading: 'Top Requested B2B Items (No Public Pricing)',
      appExclusiveLabel: 'Pricing & ordering in App',
      partnersHeading: 'Global Brands & Authorized Supply Partners',
      partnersList: [
        { name: 'URUK Roastery', origin: 'Baghdad' },
        { name: 'Sweetbird', origin: 'England' },
        { name: 'ZUMA', origin: 'United Kingdom' },
        { name: 'Bristol Syrup Co', origin: 'United Kingdom' },
        { name: 'IL DOGE', origin: 'Italy' },
        { name: 'Dreamy', origin: 'Italy' },
        { name: 'Moreno Caffè', origin: 'Naples, Italy' },
        { name: 'Blendtec Commercial', origin: 'USA' },
        { name: 'Cafetto', origin: 'Australia' },
      ],
      bottomBannerText:
        'All categories and 200+ professional SKUs are ready for immediate wholesale ordering inside the URUK B2B Ordering App.',
      bottomBannerCta: 'Go to Ordering App',
      catalog: {
        title: 'Full URUK Product Catalog & Live Availability',
        subtitle:
          'Browse every item synced from your product sheet with live stock status (Available / Currently Unavailable) without displaying prices — order via the URUK App.',
        searchPlaceholder: 'Search by product name or brand...',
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
        sheetConnectedText: 'Connected to your saved Google Sheet — live availability synced without displaying prices.',
        orderInAppShort: 'Order via App',
      },
      sheetModal: {
        title: 'Connect & Store Your Google Sheet',
        subtitle:
          'Paste your Google Sheets link to save it locally and automatically sync all products and stock status (Available / Unavailable) without exposing prices.',
        steps: [
          'In Google Sheets, click Share and set General Access to "Anyone with the link (Viewer)".',
          'Include a Status column (Available / Unavailable) or your numeric sheet column (values above 0 are marked Available, 0 is marked Unavailable — prices are never shown).',
          'Paste your Google Sheet link below and click Save & Sync.',
        ],
        urlLabel: 'Google Sheet URL',
        urlPlaceholder: 'https://docs.google.com/spreadsheets/d/.../edit',
        saveSyncBtn: 'Save & Sync Sheet',
        downloadCsvBtn: 'Download Ready CSV (Price-Free)',
        resetDefaultBtn: 'Reset to Built-In List',
        closeBtn: 'Close',
        savedSuccess: 'Google Sheet link saved and product catalog synced.',
        sourceDefault: 'Active Source: Built-in catalog',
        sourceGoogle: 'Active Source: Saved Google Sheet',
        errors: {
          emptyUrl: 'Please enter a valid Google Sheets or CSV URL.',
          notPublic: 'This sheet is private — set Google Sheets sharing to "Anyone with the link (Viewer)".',
          noProducts: 'No valid product rows were found in that sheet.',
          fetchFailed: 'Unable to fetch sheet data — check the link and try again.',
        },
      },
    },
    appShowcase: {
      kicker: 'DIGITAL B2B PROCUREMENT · URUK ORDERING APP',
      headline: 'The URUK Ordering App for Café Owners',
      subheadline:
        'Built for Iraqi café owners, restaurants, and hospitality buyers to view wholesale pricing, reorder weekly staples in one tap, and schedule deliveries across all governorates.',
      benefits: [
        'Browse every SKU with dedicated wholesale pricing by piece or full carton.',
        'One-Tap Reorder for recurring weekly and monthly coffee & syrup restocks.',
        'Scheduled direct dispatch from our Baghdad hub to Baghdad, Erbil, and every province.',
        'Exclusive launch bundles and opening packages for new cafés.',
      ],
      comingSoonBadge: 'Coming Soon — Request Early Café Access',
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
          { name: 'URUK Espresso Blend', brand: 'URUK Roastery', unit: '1kg Bag / 10kg Carton' },
          { name: 'Sweetbird Vanilla Syrup', brand: 'Sweetbird', unit: '1L Bottle / Case of 6' },
          { name: 'ZUMA Dark Hot Chocolate', brand: 'ZUMA', unit: '2kg Tin / Wholesale Case' },
          { name: 'Cafetto Espresso Clean', brand: 'Cafetto', unit: 'Single Tub / Monthly Pack' },
        ],
        reorderTitle: 'Weekly Standing Order',
        reorderItems: [
          '12× URUK Espresso Blend (1KG)',
          '6× Sweetbird Caramel & Vanilla (1L)',
          '4× ZUMA Hot Chocolate Original',
        ],
        reorderAction: 'Place One-Tap Reorder',
        reorderConfirmed: 'Order draft queued inside the URUK App',
        deliveryTitle: 'Scheduled Delivery Routes',
        deliverySteps: [
          { place: 'Baghdad (Zayouna, Karrada, Mansour, Adhamiyah)', window: 'Daily scheduled dispatch' },
          { place: 'Erbil, Sulaymaniyah & Duhok', window: 'Regular direct route' },
          { place: 'Basra, Najaf, Karbala & All Governorates', window: 'Verified & protected transit' },
        ],
      },
    },
    academy: {
      kicker: 'PROFESSIONAL TRAINING · URUK BARISTA ACADEMY',
      headline: 'URUK Barista Academy for Individuals & Café Teams',
      subheadline:
        'Hands-on practical and theoretical instruction led from Baghdad—preparing aspiring baristas for real specialty bars and equipping café and hotel teams for consistent beverage excellence.',
      audiences: [
        {
          title: 'Aspiring Baristas & Individuals',
          detail: 'Practical station training and skill evaluation to launch your specialty coffee career.',
        },
        {
          title: 'Café Owners & Hospitality Teams',
          detail: 'Dedicated pre-opening and in-café staff training partnerships tailored to your menu.',
        },
      ],
      tracks: [
        {
          number: '01',
          title: 'Barista Foundation & Espresso',
          audience: 'Core Craft & Bar Workflow',
          description:
            'Master coffee origins, grinder calibration (dial-in), espresso extraction science, and daily machine hygiene protocols.',
          modules: ['Coffee chemistry & roast theory', 'Grinder calibration & recipe dialing', 'Daily bar & machine maintenance'],
        },
        {
          number: '02',
          title: 'Milk Texturing & Latte Art',
          audience: 'Microfoam & Free-Pour Precision',
          description:
            'Control steam temperature and aeration to craft glossy microfoam, progressing through heart, tulip, and rosetta pours.',
          modules: ['Milk stretching & temperature control', 'Speed & consistency during rush hours', 'Free-pour latte art execution'],
        },
        {
          number: '03',
          title: 'Modern Beverage & Menu Craft',
          audience: 'Menu R&D & Café Team Training',
          description:
            'Build high-margin signature drinks using syrups, matcha, frappé bases, and V60 filter brews—plus full café team onboarding.',
          modules: ['Signature hot & iced menu creation', 'V60 manual brew standards', 'On-site café & hotel staff training'],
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
      kicker: 'HEADQUARTERS & COVERAGE · BAGHDAD TO ALL GOVERNORATES',
      headline: 'Headquartered in Baghdad, Delivering Nationwide',
      subheadline:
        'Connect directly with our Baghdad team to set up recurring B2B supply, request product tastings, or plan your new café launch.',
      hqCard: {
        label: 'Headquarters & Central Hub',
        title: 'Baghdad — Zayouna',
        address: 'Showroom, Specialty Roastery, Central Warehouse & Barista Academy',
        services: [
          'B2B partner consultations & cupping sessions',
          'Daily order verification & wholesale dispatch',
          'Hands-on individual & café team training',
        ],
      },
      coverageCard: {
        label: 'Direct Delivery Network',
        title: 'Supplying Every Governorate in Iraq',
        description:
          'From Baghdad and Erbil to Basra, Najaf, Karbala, Mosul, and beyond — reliable scheduled transport designed to protect bean freshness and beverage stock.',
        governorates: ['Baghdad', 'Erbil', 'Basra', 'Najaf', 'Karbala', 'Sulaymaniyah', 'Nineveh', 'Babylon', 'Kirkuk', 'All Governorates'],
      },
      directContact: {
        label: 'Direct Channels',
        primaryPhoneLabel: 'B2B Sales & WhatsApp',
        managementPhoneLabel: 'Management & Partnerships',
        emailLabel: 'Email',
      },
      form: {
        title: 'Request a B2B Supply Partnership',
        subtitle: 'For cafés, restaurants, and hotels — share your project details and our Baghdad sales team will respond promptly.',
        cafeName: 'Café / Business Name',
        cafeNamePlaceholder: 'e.g. Babylon Specialty Roasters',
        contactName: 'Contact Person',
        contactNamePlaceholder: 'Your full name',
        governorate: 'Governorate',
        governorates: ['Baghdad', 'Erbil', 'Basra', 'Najaf', 'Karbala', 'Sulaymaniyah', 'Nineveh', 'Other Governorate'],
        phone: 'WhatsApp Number',
        phonePlaceholder: '077X XXX XXXX',
        inquiryType: 'Inquiry Type',
        inquiryTypes: [
          'Ongoing B2B supply for existing café',
          'New café launch package',
          'Hotel & Restaurant supply (HoReCa)',
          'General inquiry / sample tasting',
        ],
        message: 'Additional Notes (Optional)',
        messagePlaceholder: 'Mention key brands, categories, or estimated monthly coffee needs...',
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
      monthlyVolume: 'Estimated Monthly Coffee Volume',
      volumeOptions: ['Under 20 kg / month', '20 – 60 kg / month', '60+ kg / month', 'New café opening soon'],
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
      description: 'Specialty coffee roastery, B2B café & hospitality supply partner, and barista training academy — headquartered in Baghdad, serving all of Iraq.',
      quickLinksTitle: 'Navigation',
      coverageTitle: 'Headquarters & Delivery',
      coverageText: 'HQ: Baghdad — Zayouna. Scheduled direct delivery to Baghdad, Erbil, and all Iraqi governorates.',
      appTitle: 'B2B Ordering App',
      digitalCardLabel: 'Digital Business Card',
      copyright: '© 2026 URUK Specialty Coffee & Beverage Solutions. All rights reserved.',
    },
    floatingWhatsappLabel: 'WhatsApp',
  },
};
