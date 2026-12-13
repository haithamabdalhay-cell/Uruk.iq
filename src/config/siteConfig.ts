import heroEspressoImg from '../assets/images/hero_uruk_espresso_1797177384612.jpg';
import roasteryCraftImg from '../assets/images/roastery_uruk_craft_1797177385064.jpg';
import signatureBlendImg from '../assets/images/uruk_signature_blend_1797177384894.jpg';
import b2bBarImg from '../assets/images/b2b_cafe_solutions_1797177385986.jpg';
import academyLatteImg from '../assets/images/barista_academy_training_1797177385636.jpg';

export interface SiteConfig {
  brand: {
    nameEn: string;
    nameAr: string;
    /** Optional path or URL to custom logo.png; leaves SVG wordmark active when empty */
    logoUrl: string;
  };
  contact: {
    whatsappPrimary: string;
    whatsappPrimaryDisplay: string;
    whatsappSecondary: string;
    whatsappSecondaryDisplay: string;
    email: string;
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
    facebook: string;
    linkedin: string;
    digitalBusinessCard: string;
  };
  catalog: {
    /** Paste your public Google Sheets URL here to auto-sync live availability for all visitors */
    googleSheetUrl: string;
  };
  images: {
    heroEspresso: string;
    roasteryCraft: string;
    signatureBlend: string;
    b2bSolutions: string;
    baristaAcademy: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    nameEn: 'URUK',
    nameAr: 'أوروك',
    logoUrl: '',
  },
  contact: {
    whatsappPrimary: '9647738000074',
    whatsappPrimaryDisplay: '+964 773 800 0074',
    whatsappSecondary: '9647709753878',
    whatsappSecondaryDisplay: '+964 770 975 3878',
    email: 'haithamabdalhay@gmail.com',
  },
  appLinks: {
    iosAppUrl: '',
    androidAppUrl: '',
    webPortalUrl: '',
  },
  socialLinks: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    linkedin: 'https://www.linkedin.com/',
    digitalBusinessCard: 'https://haithamabdalhay-cell.github.io/Bc/',
  },
  catalog: {
    googleSheetUrl: '',
  },
  images: {
    heroEspresso: heroEspressoImg,
    roasteryCraft: roasteryCraftImg,
    signatureBlend: signatureBlendImg,
    b2bSolutions: b2bBarImg,
    baristaAcademy: academyLatteImg,
  },
};

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = phoneDigits.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
