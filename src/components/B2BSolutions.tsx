import { motion } from 'motion/react';
import { ArrowUpLeft, ArrowUpRight, BookOpen, Smartphone } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { BrandCatalogKey } from '../data/brandCatalogs';
import { ResilientImage } from './ResilientImage';
import { Reveal, URUK_EASE } from './MotionPrimitives';

interface B2BSolutionsProps {
  lang: Language;
  t: TranslationContent;
  onOpenCatalog: (brandKey: BrandCatalogKey) => void;
  onOpenAppModal: () => void;
}

interface BrandGalleryItem {
  key: BrandCatalogKey;
  title: string;
  origin: string;
  category: string;
  image: string;
  stageBgClass: string;
  imageFitClass: string;
  sourceAlt: string;
}

export function B2BSolutions({
  lang,
  t,
  onOpenCatalog,
  onOpenAppModal,
}: B2BSolutionsProps) {
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const orderingAppUrl =
    siteConfig.appLinks.webPortalUrl ||
    siteConfig.appLinks.iosAppUrl ||
    siteConfig.appLinks.androidAppUrl;

  const brands: BrandGalleryItem[] = [
    {
      key: 'sweetbird',
      title: 'SWEETBIRD',
      origin: 'Bristol, UK',
      category: t.partners.items[0]?.specialty ?? '',
      image: siteConfig.images.brandSweetbird,
      stageBgClass: 'bg-[#F3E8D3]',
      imageFitClass: 'object-cover object-center',
      sourceAlt: 'Sweetbird official Mango, Lychee and Pineapple syrup bottles',
    },
    {
      key: 'il_doge',
      title: 'IL DOGE',
      origin: 'Veneto, Italy',
      category: t.partners.items[1]?.specialty ?? '',
      image: siteConfig.images.brandIlDoge,
      stageBgClass: 'bg-white',
      imageFitClass: 'object-contain p-3 sm:p-4',
      sourceAlt: 'IL DOGE official Venetian glass syrup bottles lineup',
    },
    {
      key: 'zuma',
      title: 'ZUMA',
      origin: 'United Kingdom',
      category: t.partners.items[2]?.specialty ?? '',
      image: siteConfig.images.brandZuma,
      stageBgClass: 'bg-[#1B1E23]',
      imageFitClass: 'object-cover object-center',
      sourceAlt: 'ZUMA official Matcha, Hot Chocolate and Sauce product range',
    },
    {
      key: 'moreno',
      title: 'MORENO',
      origin: 'Naples, Italy',
      category: t.partners.items[3]?.specialty ?? 'Italian Espresso & Turkish Coffee',
      image: siteConfig.images.brandMoreno,
      stageBgClass: 'bg-[#0B2240]',
      imageFitClass: 'object-cover object-center',
      sourceAlt: 'Caffe Moreno official Top Espresso, Super Bar, Gran Miscela Bar and Extra Bar lineup',
    },
  ];

  return (
    <section
      id="b2b"
      className="relative bg-[#121110] text-[#F5EFE4] py-24 lg:py-32 border-b border-[#C5A059]/20 overflow-hidden"
    >
      {/* Subtle golden gallery ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(197,160,89,0.09),transparent_70%)]"
      />

      <div id="brands" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 scroll-mt-24">
        {/* Editorial Heading */}
        <Reveal className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-bold tracking-[0.22em] text-[#C5A059]">
            {t.partners.kicker}
          </p>
          <h2
            className={`text-balance text-3xl sm:text-4xl lg:text-[3.1rem] font-bold leading-tight text-[#F5EFE4] ${
              lang === 'en' ? 'font-display-en' : 'font-arabic'
            }`}
          >
            {t.partners.headline}
          </h2>
          <p className="text-sm sm:text-base text-[#B9AD9A]">
            {t.partners.subheadline}
          </p>
        </Reveal>

        {/* 4 Tall Vertical Obsidian Studio Pedestal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 items-stretch">
          {brands.map((brand, idx) => (
            <Reveal key={brand.key} delay={idx * 0.1} y={30} className="flex">
              <motion.button
                type="button"
                onClick={() => onOpenCatalog(brand.key)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: URUK_EASE }}
                className="group w-full flex flex-col text-start bg-[#171411] hover:bg-[#1B1713] border border-[#DBB96B]/22 hover:border-[#DBB96B]/60 rounded-lg p-3.5 sm:p-4 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DBB96B]"
              >
                {/* Upper Official Product Visual Stage — Uncropped & Balanced */}
                <div
                  className={`relative w-full aspect-[6/5] rounded-md overflow-hidden border border-[#C5A059]/18 ${brand.stageBgClass}`}
                >
                  <ResilientImage
                    src={brand.image}
                    alt={brand.sourceAlt}
                    className={`w-full h-full ${brand.imageFitClass} transition-transform duration-700 ease-out group-hover:scale-[1.045]`}
                    fallbackTitle={brand.title}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 rounded-md"
                  />
                </div>

                {/* Lower Quiet Luxury Editorial Caption */}
                <div className="flex-1 flex flex-col justify-between pt-6 pb-2 px-2 space-y-5">
                  <div className="space-y-1.5">
                    <h3
                      dir="ltr"
                      className="font-display-en text-2xl sm:text-[1.7rem] font-bold tracking-[0.08em] text-[#F5EFE4] text-start"
                    >
                      {brand.title}
                    </h3>
                    <p
                      dir="ltr"
                      className="italic text-xs tracking-[0.06em] text-[#C5A059] text-start"
                    >
                      {brand.origin}
                    </p>
                    <p className="text-sm text-[#B9AD9A] pt-1.5 leading-relaxed">
                      {brand.category}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#C5A059]/16 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-[#DBB96B]">
                    <span>{t.b2b.requestCatalogBtn}</span>
                    <ArrowIcon
                      className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>

        {/* Centered Instant Catalog CTA + Ordering App CTA */}
        <Reveal delay={0.18} y={18} className="flex flex-col items-center gap-4 pt-2">
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenCatalog('sweetbird')}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-[#B78F3A] via-[#CAA553] to-[#DBB96B] text-[#121110] font-bold text-sm sm:text-base rounded-[4px] shadow-[0_14px_40px_rgba(197,160,89,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(219,185,107,0.3)] whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.b2b.primaryCatalogCta}</span>
            </button>

            {orderingAppUrl ? (
              <a
                href={orderingAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent hover:bg-[#1E1914] border border-[#C5A059]/45 hover:border-[#DBB96B] text-[#F5EFE4] font-semibold text-sm sm:text-base rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Smartphone className="w-4 h-4 text-[#DBB96B] shrink-0" aria-hidden="true" />
                <span>{t.catalogViewer.openOrderingApp}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenAppModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent hover:bg-[#1E1914] border border-[#C5A059]/45 hover:border-[#DBB96B] text-[#F5EFE4] font-semibold text-sm sm:text-base rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                <Smartphone className="w-4 h-4 text-[#DBB96B] shrink-0" aria-hidden="true" />
                <span>{t.catalogViewer.openOrderingApp}</span>
                <span className="text-[10px] font-bold text-[#DBB96B] border border-[#C5A059]/35 px-1.5 py-0.5 rounded-[3px]">
                  {t.appShowcase.comingSoonBadge}
                </span>
              </button>
            )}
          </div>

          <p className="text-xs text-[#B9AD9A]/75 text-center">
            {t.b2b.noPriceNotice}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
