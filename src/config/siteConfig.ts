import heroSyrupBeveragesImg from '../assets/images/Syrups & Beverage Supply.jpeg';
import ourStoryImg from '../assets/images/Our Story.jpeg';
import b2bChaiMatchaBarImg from '../assets/images/b2b_chai_matcha_bar_1797191068113.jpg';
import academyLatteImg from '../assets/images/الاكاديمي.jpeg';
import brandSweetbirdImg from '../assets/images/real_brand_sweetbird.jpg';
import brandIlDogeImg from '../assets/images/real_brand_ildoge.jpg';
import brandZumaImg from '../assets/images/real_brand_zuma.jpg';
import brandMorenoImg from '../assets/images/real_brand_moreno.jpg';

export interface SiteConfig {
  brand: {
    nameEn: string;
    nameAr: string;
    /** Optional path or URL to custom logo.png; leaves SVG wordmark active when empty */
    logoUrl: string;
  };
  contact: {
    baghdadPhoneDigits: string;
    baghdadPhoneDisplay: string;
    baghdadTel: string;
    erbilPhoneDigits: string;
    erbilPhoneDisplay: string;
    erbilTel: string;
  };
  appLinks: {
    /** Paste live App Store URL here when ready; empty string shows Coming Soon + Early Access Modal */
    iosAppUrl: string;
    /** Paste live Google Play URL here when ready; empty string shows Coming Soon + Early Access Modal */
    androidAppUrl: string;
    /** Paste live Web Ordering Portal or APK URL here when ready */
    webPortalUrl: string;
  };
  socialLinks: {
    instagram: string;
    instagramHandle: string;
    facebook: string;
    linkedin: string;
    location: string;
    digitalBusinessCard: string;
  };
  catalog: {
    /** Live Google Apps Script Web App URL synced with your Google Sheet */
    googleSheetUrl: string;
  };
  images: {
    heroShowcase: string;
    storyVisual: string;
    b2bSolutions: string;
    baristaAcademy: string;
    brandSweetbird: string;
    brandIlDoge: string;
    brandZuma: string;
    brandMoreno: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    nameEn: 'URUK',
    nameAr: 'أوروك',
    logoUrl: '',
  },
  contact: {
    baghdadPhoneDigits: '9647738000074',
    baghdadPhoneDisplay: '+964 773 800 0074',
    baghdadTel: 'tel:+9647738000074',
    erbilPhoneDigits: '9647709753878',
    erbilPhoneDisplay: '+964 770 975 3878',
    erbilTel: 'tel:+9647709753878',
  },
  appLinks: {
    iosAppUrl: '',
    androidAppUrl: '',
    webPortalUrl: '',
  },
  socialLinks: {
    instagram: 'https://www.instagram.com/uruk.supply/',
    instagramHandle: '@uruk.supply',
    facebook: 'https://www.facebook.com/profile.php?id=61589426964959',
    linkedin: 'https://www.linkedin.com/',
    location: 'https://maps.app.goo.gl/CNDrCzuTBMaT4Crf6?g_st=ac',
    digitalBusinessCard: 'https://haithamabdalhay-cell.github.io/Bc/',
  },
  catalog: {
    googleSheetUrl:
      'https://script.google.com/macros/s/AKfycbygvj9bBPcPC2k2Bhn8s5vgTfJPQ4600-heo0JtK3SXJSMV0IcqCqq4eYkqoHaBzLzDPQ/exec',
  },
  images: {
    heroShowcase: heroSyrupBeveragesImg,
    storyVisual: ourStoryImg,
    b2bSolutions: b2bChaiMatchaBarImg,
    baristaAcademy: academyLatteImg,
    brandSweetbird: brandSweetbirdImg,
    brandIlDoge: brandIlDogeImg,
    brandZuma: brandZumaImg,
    brandMoreno: brandMorenoImg,
  },
};

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = phoneDigits.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
