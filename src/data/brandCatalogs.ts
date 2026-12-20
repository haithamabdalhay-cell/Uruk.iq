export type BrandCatalogKey = 'sweetbird' | 'il_doge' | 'zuma' | 'moreno';

export interface BrandCatalogItem {
  id: string;
  name: string;
  groupKey: string;
  pack: string;
  sugarFree?: boolean;
}

export interface BrandCatalogGroup {
  key: string;
  labelAr: string;
  labelEn: string;
}

export interface BrandCatalogData {
  key: BrandCatalogKey;
  title: string;
  origin: string;
  subtitleAr: string;
  subtitleEn: string;
  groups: BrandCatalogGroup[];
  items: BrandCatalogItem[];
}

export const BRAND_CATALOGS: Record<BrandCatalogKey, BrandCatalogData> = {
  sweetbird: {
    key: 'sweetbird',
    title: 'SWEETBIRD',
    origin: 'Bristol, UK',
    subtitleAr: 'سيروبات كلاسيكية وخالية من السكر، آيس تي طبيعي، وفرابيه — عبوات 1 لتر و1 كغم.',
    subtitleEn: 'Classic & sugar-free syrups, real iced tea concentrates, and frappés — 1L & 1KG.',
    groups: [
      { key: 'all', labelAr: 'الكل', labelEn: 'All' },
      { key: 'classic', labelAr: 'سيروبات كلاسيكية', labelEn: 'Classic Syrups' },
      { key: 'sugar_free', labelAr: 'خالٍ من السكر', labelEn: 'Sugar-Free' },
      { key: 'iced_tea', labelAr: 'آيس تي', labelEn: 'Iced Tea' },
      { key: 'frappe', labelAr: 'فرابيه', labelEn: 'Frappé' },
    ],
    items: [
      // Iced Tea
      { id: 'sb-it-1', name: 'Sweetbird Peach Iced Tea', groupKey: 'iced_tea', pack: '1L · 6/CTN' },
      { id: 'sb-it-2', name: 'Sweetbird Raspberry Iced Tea', groupKey: 'iced_tea', pack: '1L · 6/CTN' },
      { id: 'sb-it-3', name: 'Sweetbird Jasmine Lime Iced Tea', groupKey: 'iced_tea', pack: '1L · 6/CTN' },
      { id: 'sb-it-4', name: 'Sweetbird Passionfruit Lemon Iced Tea', groupKey: 'iced_tea', pack: '1L · 6/CTN' },
      { id: 'sb-it-5', name: 'Sweetbird Watermelon Iced Green Tea', groupKey: 'iced_tea', pack: '1L · 6/CTN' },
      { id: 'sb-it-6', name: 'Sweetbird Iced Tea', groupKey: 'iced_tea', pack: '1L · 6/CTN' },

      // Sugar-Free
      { id: 'sb-sf-1', name: 'Sweetbird Sugar-Free Vanilla', groupKey: 'sugar_free', pack: '1L · 6/CTN', sugarFree: true },
      { id: 'sb-sf-2', name: 'Sweetbird Sugar-Free Caramel', groupKey: 'sugar_free', pack: '1L · 6/CTN', sugarFree: true },
      { id: 'sb-sf-3', name: 'Sweetbird Sugar-Free Hazelnut', groupKey: 'sugar_free', pack: '1L · 6/CTN', sugarFree: true },
      { id: 'sb-sf-4', name: 'Sweetbird Sugar-Free Salted Caramel', groupKey: 'sugar_free', pack: '1L · 6/CTN', sugarFree: true },
      { id: 'sb-sf-5', name: 'Sweetbird Sugar-Free Lemon Iced Tea', groupKey: 'sugar_free', pack: '1L · 6/CTN', sugarFree: true },

      // Classic Syrups
      { id: 'sb-cl-1', name: 'Sweetbird Almond', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-2', name: 'Sweetbird Blueberry', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-3', name: 'Sweetbird Brown Sugar', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-4', name: 'Sweetbird Cane Sugar', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-5', name: 'Sweetbird Caramel', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-6', name: 'Sweetbird Caramel (250ml)', groupKey: 'classic', pack: '250ml · 6/CTN' },
      { id: 'sb-cl-7', name: 'Sweetbird Chai Syrup', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-8', name: 'Sweetbird Cherry', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-9', name: 'Sweetbird Chocolate', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-10', name: 'Sweetbird Cinnamon', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-11', name: 'Sweetbird Coconut', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-12', name: 'Sweetbird Cookie Dough', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-13', name: 'Sweetbird Dragon Fruit & Papaya', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-14', name: 'Sweetbird English Toffee', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-15', name: 'Sweetbird French Vanilla', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-16', name: 'Sweetbird Gingerbread', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-17', name: 'Sweetbird Grenadine', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-18', name: 'Sweetbird Hazelnut', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-19', name: 'Sweetbird Honeycomb', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-20', name: 'Sweetbird Irish Cream', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-21', name: 'Sweetbird Lemonade', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-22', name: 'Sweetbird Lime', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-23', name: 'Sweetbird Mango', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-24', name: 'Sweetbird Mince Pie', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-25', name: 'Sweetbird Mint', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-26', name: 'Sweetbird Mojito Mint', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-27', name: 'Sweetbird Peach', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-28', name: 'Sweetbird Pineapple', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-29', name: 'Sweetbird Pink Guava & Lime', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-30', name: 'Sweetbird Pistachio', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-31', name: 'Sweetbird Popcorn', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-32', name: 'Sweetbird Praline', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-33', name: 'Sweetbird Pumpkin Spice', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-34', name: 'Sweetbird Raspberry', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-35', name: 'Sweetbird Raspberry & Pomegranate Lemonade', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-36', name: 'Sweetbird Rose', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-37', name: 'Sweetbird Salted Caramel', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-38', name: 'Sweetbird Smores', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-39', name: 'Sweetbird Speculoos', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-40', name: 'Sweetbird Strawberry', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-41', name: 'Sweetbird Toasted Marshmallow', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-42', name: 'Sweetbird Toffee Nut', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-43', name: 'Sweetbird Vanilla', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-44', name: 'Sweetbird Watermelon', groupKey: 'classic', pack: '1L · 6/CTN' },
      { id: 'sb-cl-45', name: 'Sweetbird White Chocolate', groupKey: 'classic', pack: '1L · 6/CTN' },

      // Frappe
      { id: 'sb-fr-1', name: 'Sweetbird Caffè Frappé (Vegan)', groupKey: 'frappe', pack: '1KG · 4/CTN' },
      { id: 'sb-fr-2', name: 'Sweetbird Chocolate Frappé', groupKey: 'frappe', pack: '1KG · 4/CTN' },
      { id: 'sb-fr-3', name: 'Sweetbird Sticky Toffee Frappé', groupKey: 'frappe', pack: '1KG · 4/CTN' },
      { id: 'sb-fr-4', name: 'Sweetbird Vanilla-Bean Frappé (Vegan)', groupKey: 'frappe', pack: '1KG · 4/CTN' },
    ],
  },

  il_doge: {
    key: 'il_doge',
    title: 'IL DOGE',
    origin: 'Veneto, Italy',
    subtitleAr: 'سيروبات إيطالية فاخرة (700ml)، صوصات باريستا (1.89L)، وبيوريه الفواكه Dreamy.',
    subtitleEn: 'Venetian glass bar syrups (700ml), barista sauces (1.89L), and Dreamy fruit purées.',
    groups: [
      { key: 'all', labelAr: 'الكل', labelEn: 'All' },
      { key: 'syrups', labelAr: 'سيروبات 700ml', labelEn: 'Syrups 700ml' },
      { key: 'sugar_free', labelAr: 'خالٍ من السكر', labelEn: 'Sugar-Free' },
      { key: 'sauces', labelAr: 'صوصات 1.89L', labelEn: 'Sauces 1.89L' },
      { key: 'dreamy', labelAr: 'Dreamy بيوريه', labelEn: 'Dreamy Purée' },
    ],
    items: [
      // Syrups 700ml
      { id: 'id-s-1', name: 'IL DOGE Basil', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-2', name: 'IL DOGE Blackberry', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-3', name: 'IL DOGE Blue Curaçao', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-4', name: 'IL DOGE Blueberry', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-5', name: 'IL DOGE Bubble Gum', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-6', name: 'IL DOGE Caramel', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-7', name: 'IL DOGE Chai Tea', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-8', name: 'IL DOGE Cherry', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-9', name: 'IL DOGE Chocolate Cookies', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-10', name: 'IL DOGE Cinnamon', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-11', name: 'IL DOGE Coconut', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-12', name: 'IL DOGE Ginger', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-13', name: 'IL DOGE Green Apple', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-14', name: 'IL DOGE Grenadine', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-15', name: 'IL DOGE Hazelnut', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-16', name: 'IL DOGE Irish Cream', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-17', name: 'IL DOGE Lavender', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-18', name: 'IL DOGE Lemon', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-19', name: 'IL DOGE Lemon Tea', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-20', name: 'IL DOGE Lychee', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-21', name: 'IL DOGE Mango', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-22', name: 'IL DOGE Melon', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-23', name: 'IL DOGE Mint', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-24', name: 'IL DOGE Mojito', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-25', name: 'IL DOGE Passion Fruit', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-26', name: 'IL DOGE Peach', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-27', name: 'IL DOGE Peach Tea', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-28', name: 'IL DOGE Piña Colada', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-29', name: 'IL DOGE Pistachio', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-30', name: 'IL DOGE Pomegranate', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-31', name: 'IL DOGE Raspberry', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-32', name: 'IL DOGE Rose', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-33', name: 'IL DOGE Saffron', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-34', name: 'IL DOGE Salted Caramel', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-35', name: 'IL DOGE Strawberry', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-36', name: 'IL DOGE Tiramisù', groupKey: 'syrups', pack: '700ml · 6/CTN' },
      { id: 'id-s-37', name: 'IL DOGE Vanilla', groupKey: 'syrups', pack: '700ml · 6/CTN' },

      // Sugar-Free
      { id: 'id-sf-1', name: 'IL DOGE Caramel (Sugar-Free)', groupKey: 'sugar_free', pack: '700ml · 6/CTN', sugarFree: true },
      { id: 'id-sf-2', name: 'IL DOGE Elderflower (Sugar-Free)', groupKey: 'sugar_free', pack: '700ml · 6/CTN', sugarFree: true },
      { id: 'id-sf-3', name: 'IL DOGE Hazelnut (Sugar-Free)', groupKey: 'sugar_free', pack: '700ml · 6/CTN', sugarFree: true },
      { id: 'id-sf-4', name: 'IL DOGE Mango (Sugar-Free)', groupKey: 'sugar_free', pack: '700ml · 6/CTN', sugarFree: true },
      { id: 'id-sf-5', name: 'IL DOGE Strawberry (Sugar-Free)', groupKey: 'sugar_free', pack: '700ml · 6/CTN', sugarFree: true },
      { id: 'id-sf-6', name: 'IL DOGE Vanilla (Sugar-Free)', groupKey: 'sugar_free', pack: '700ml · 6/CTN', sugarFree: true },

      // Sauces
      { id: 'id-sc-1', name: 'IL DOGE Caramel Sauce', groupKey: 'sauces', pack: '1.89L · 4/CTN' },
      { id: 'id-sc-2', name: 'IL DOGE Dark Chocolate Sauce', groupKey: 'sauces', pack: '1.89L · 4/CTN' },
      { id: 'id-sc-3', name: 'IL DOGE White Chocolate Sauce', groupKey: 'sauces', pack: '1.89L · 4/CTN' },

      // Dreamy (Distillati Group)
      { id: 'dr-1', name: 'Dreamy Banana', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-2', name: 'Dreamy Blackberry', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-3', name: 'Dreamy Blueberry', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-4', name: 'Dreamy Coconut', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-5', name: 'Dreamy Green Apple', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-6', name: 'Dreamy Kiwi', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-7', name: 'Dreamy Mango', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-8', name: 'Dreamy Passion Fruit', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-9', name: 'Dreamy Peach', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-10', name: 'Dreamy Pineapple', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-11', name: 'Dreamy Raspberry', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
      { id: 'dr-12', name: 'Dreamy Strawberry', groupKey: 'dreamy', pack: 'Piece · 6/CTN' },
    ],
  },

  zuma: {
    key: 'zuma',
    title: 'ZUMA',
    origin: 'United Kingdom',
    subtitleAr: 'تشاي متبّل وفانيلا، ماتشا نقية 100%، شوكولاتة ساخنة فاخرة، وصوصات باريستا.',
    subtitleEn: 'Spiced & vanilla chai, 100% pure matcha, artisan hot chocolates, and barista sauces.',
    groups: [
      { key: 'all', labelAr: 'الكل', labelEn: 'All' },
      { key: 'chai_matcha', labelAr: 'تشاي وماتشا', labelEn: 'Chai & Matcha' },
      { key: 'chocolate', labelAr: 'شوكولاتة ساخنة', labelEn: 'Hot Chocolate' },
      { key: 'sauces', labelAr: 'صوصات', labelEn: 'Sauces' },
    ],
    items: [
      { id: 'zm-1', name: 'ZUMA Spiced Chai', groupKey: 'chai_matcha', pack: '1KG · 4/CTN' },
      { id: 'zm-2', name: 'ZUMA Vanilla Chai', groupKey: 'chai_matcha', pack: '1KG · 4/CTN' },
      { id: 'zm-3', name: 'ZUMA Pure Matcha Powder', groupKey: 'chai_matcha', pack: '1KG · 10/CTN' },
      { id: 'zm-4', name: 'ZUMA Original Hot Chocolate', groupKey: 'chocolate', pack: '1KG · 8/CTN' },
      { id: 'zm-5', name: 'ZUMA Dark Hot Chocolate', groupKey: 'chocolate', pack: '1KG · 8/CTN' },
      { id: 'zm-6', name: 'ZUMA White Hot Chocolate', groupKey: 'chocolate', pack: '1KG · 8/CTN' },
      { id: 'zm-7', name: 'ZUMA Caramel Sauce', groupKey: 'sauces', pack: '1.89L · 4/CTN' },
      { id: 'zm-8', name: 'ZUMA Dark Chocolate Sauce', groupKey: 'sauces', pack: '1.89L · 4/CTN' },
      { id: 'zm-9', name: 'ZUMA White Chocolate Sauce', groupKey: 'sauces', pack: '1.89L · 4/CTN' },
    ],
  },

  moreno: {
    key: 'moreno',
    title: 'MORENO',
    origin: 'Naples, Italy',
    subtitleAr: 'Neapolitan espresso beans, capsules, and Turkish coffee.',
    subtitleEn: 'Neapolitan espresso beans, capsules, and Turkish coffee.',
    groups: [
      { key: 'all', labelAr: 'All', labelEn: 'All' },
      { key: 'espresso_beans', labelAr: 'Espresso Beans', labelEn: 'Espresso Beans' },
      { key: 'capsules', labelAr: 'Capsules', labelEn: 'Capsules' },
      { key: 'turkish', labelAr: 'Turkish Coffee', labelEn: 'Turkish Coffee' },
    ],
    items: [
      { id: 'mr-1', name: 'Moreno Espresso Napoletano Capsules', groupKey: 'capsules', pack: 'Piece · 100/CTN' },
      { id: 'mr-2', name: 'Moreno Extra Bar Caffe', groupKey: 'espresso_beans', pack: 'Piece · 6/CTN' },
      { id: 'mr-3', name: 'Moreno Gran Miscela Bar Caffe', groupKey: 'espresso_beans', pack: 'Piece · 6/CTN' },
      { id: 'mr-4', name: 'Moreno Nespresso Aroma Top', groupKey: 'capsules', pack: 'Piece · 22/CTN' },
      { id: 'mr-5', name: 'Moreno Super Bar Caffe', groupKey: 'espresso_beans', pack: 'Piece · 6/CTN' },
      { id: 'mr-6', name: 'Moreno Top Espresso Caffe 111', groupKey: 'espresso_beans', pack: 'Piece' },
      { id: 'mr-7', name: 'Moreno Top Espresso Caffe 1kg', groupKey: 'espresso_beans', pack: '1KG · 6/CTN' },
      { id: 'mr-8', name: 'Turkish Coffee 500g', groupKey: 'turkish', pack: '500g · Piece' },
    ],
  },
};

export const BRAND_CATALOG_LIST: BrandCatalogData[] = [
  BRAND_CATALOGS.sweetbird,
  BRAND_CATALOGS.il_doge,
  BRAND_CATALOGS.zuma,
  BRAND_CATALOGS.moreno,
];
