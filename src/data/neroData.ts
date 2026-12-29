export type CatalogCategory = 'frame' | 'sunglasses';

export interface StoreConfig {
  brandName: string;
  tagline: string;
  whatsappConnected: boolean;
  whatsappDisplay: string;
  address: string;
  openingHours: string;
  instagram: string;
  instagramUrl: string;
  mapsUrl: string;
}

export interface ServiceItem {
  id: string;
  icon: 'eye' | 'glasses' | 'sun' | 'scan-face';
  title: string;
  description: string;
}

export interface CatalogItem {
  id: string;
  category: CatalogCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  material: string;
  dimensions: string;
  lensWidth: string;
  bridgeWidth: string;
  templeLength: string;
  weight: string;
  faceShapes: string[];
  colorways: string[];
  image: string;
  imagePosition: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface LensOption {
  id: string;
  label: string;
  detail: string;
}

export interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  timeSlot: string;
  note: string;
  promoCode: string;
  createdAt: string;
}

export const STORE_CONFIG: StoreConfig = {
  brandName: 'NERO Optik',
  tagline: 'Vision · Fashion · Passion',
  whatsappConnected: false,
  whatsappDisplay: 'Segera tersedia (belum dihubungkan)',
  address: 'Jl. Contoh Alamat No. 1, Jakarta',
  openingHours: 'Senin – Minggu, 10.00 – 21.00 WIB',
  instagram: '@nerooptik',
  instagramUrl: 'https://instagram.com/nerooptik',
  mapsUrl: 'https://maps.google.com',
};

export const HERO_IMAGE = '/assets/aistudio/image_00e8c058.png';

export const SERVICES: ServiceItem[] = [
  {
    id: 'eye-exam',
    icon: 'eye',
    title: 'Pemeriksaan Mata Modern',
    description:
      'Cek mata akurat menggunakan alat autorefraktometer modern untuk hasil resep yang presisi.',
  },
  {
    id: 'frames',
    icon: 'glasses',
    title: 'Koleksi Frame Berkelas',
    description:
      'Tersedia berbagai model dari Porsche, BOSS, Majesty, David Beckham, Gentle Monster, dan lainnya.',
  },
  {
    id: 'sunglasses-lenses',
    icon: 'sun',
    title: 'Sunglasses & Lensa',
    description:
      'Perlindungan UV maksimal serta pemasangan lensa minus, plus, silinder, dan antiradiasi blue ray.',
  },
  {
    id: 'styling',
    icon: 'scan-face',
    title: 'Konsultasi Gaya',
    description:
      'Bantuan memilih bentuk frame yang paling pas dengan proporsi wajah dan kebutuhan aktivitasmu.',
  },
];

export const CATALOG: CatalogItem[] = [
  {
    id: 'porsche',
    category: 'frame',
    categoryLabel: 'Frame Kacamata',
    title: 'Frame Porsche',
    subtitle: 'Browline / Half-rim',
    description:
      'Desain half-rim tegas dan ringan untuk tampilan profesional sehari-hari.',
    material: 'Asetat Matte & Titanium Brushed',
    dimensions: '54 □ 19 – 145',
    lensWidth: '54 mm',
    bridgeWidth: '19 mm',
    templeLength: '145 mm',
    weight: '18 g',
    faceShapes: ['Oval', 'Bulat', 'Hati'],
    colorways: ['Matte Black / Silver', 'Matte Black / Gunmetal'],
    image: '/assets/aistudio/image_9701a203.png',
    imagePosition: 'object-[50%_14%]',
  },
  {
    id: 'boss',
    category: 'frame',
    categoryLabel: 'Frame Kacamata',
    title: 'Frame BOSS',
    subtitle: 'Tortoise Square',
    description:
      'Motif tortoise klasik dengan siluet kotak yang rapi dan berkarakter.',
    material: 'Asetat Italia Premium',
    dimensions: '50 □ 20 – 140',
    lensWidth: '50 mm',
    bridgeWidth: '20 mm',
    templeLength: '140 mm',
    weight: '24 g',
    faceShapes: ['Bulat', 'Oval', 'Lonjong'],
    colorways: ['Havana Tortoise', 'Dark Espresso'],
    image: '/assets/aistudio/image_9701a203.png',
    imagePosition: 'object-[50%_38%]',
  },
  {
    id: 'majesty',
    category: 'frame',
    categoryLabel: 'Frame Kacamata',
    title: 'Frame Majesty',
    subtitle: 'Classic Black',
    description:
      'Frame hitam ramping serbaguna yang nyaman dipakai kuliah maupun kerja.',
    material: 'Asetat Ringan & Engsel Stainless',
    dimensions: '52 □ 17 – 145',
    lensWidth: '52 mm',
    bridgeWidth: '17 mm',
    templeLength: '145 mm',
    weight: '16 g',
    faceShapes: ['Oval', 'Persegi', 'Hati'],
    colorways: ['Classic Black', 'Charcoal Matte'],
    image: '/assets/aistudio/image_9701a203.png',
    imagePosition: 'object-[50%_52%]',
  },
  {
    id: 'david-beckham',
    category: 'frame',
    categoryLabel: 'Frame Kacamata',
    title: 'Frame David Beckham',
    subtitle: 'Acetate',
    description:
      'Material acetate kokoh dengan lekuk modern dan detail engsel premium.',
    material: 'Sculpted Cellulose Acetate',
    dimensions: '53 □ 20 – 145',
    lensWidth: '53 mm',
    bridgeWidth: '20 mm',
    templeLength: '145 mm',
    weight: '26 g',
    faceShapes: ['Oval', 'Persegi', 'Berlian'],
    colorways: ['Matte Black Acetate', 'Warm Havana'],
    image: '/assets/aistudio/image_9701a203.png',
    imagePosition: 'object-[50%_68%]',
  },
  {
    id: 'gentle-monster',
    category: 'frame',
    categoryLabel: 'Frame Kacamata',
    title: 'Frame Gentle Monster',
    subtitle: 'Bold Square',
    description:
      'Bingkai acetate tebal berstatement untuk gaya fashion yang menonjol.',
    material: 'High-Density Beveled Acetate',
    dimensions: '52 □ 24 – 150',
    lensWidth: '52 mm',
    bridgeWidth: '24 mm',
    templeLength: '150 mm',
    weight: '31 g',
    faceShapes: ['Bulat', 'Oval', 'Hati'],
    colorways: ['Jet Black Gloss', 'Smoked Slate'],
    image: '/assets/aistudio/image_9701a203.png',
    imagePosition: 'object-bottom',
  },
  {
    id: 'sunglasses',
    category: 'sunglasses',
    categoryLabel: 'Sunglasses',
    title: 'Koleksi Sunglasses',
    subtitle: 'UV Protection',
    description:
      'Beragam model kotak, aviator modern, dan lensa gradasi pelindung sinar UV.',
    material: 'Lensa UV400 Polarized & Asetat / Logam',
    dimensions: '55 □ 17 – 145',
    lensWidth: '55 mm',
    bridgeWidth: '17 mm',
    templeLength: '145 mm',
    weight: '28 g',
    faceShapes: ['Semua Bentuk Wajah'],
    colorways: ['Smoke Gradient', 'G15 Green Tint', 'Amber Brown'],
    image: '/assets/aistudio/image_cc6dc790.png',
    imagePosition: 'object-bottom',
  },
];

export const GALLERY: GalleryPhoto[] = [
  {
    id: 'interior',
    src: '/assets/aistudio/image_7af31ba2.png',
    alt: 'Interior toko NERO Optik dengan etalase kaca dan rak frame',
    caption: 'Interior etalase kaca & rak koleksi frame NERO Optik',
  },
  {
    id: 'sunglasses-display',
    src: '/assets/aistudio/image_cc6dc790.png',
    alt: 'Display rak sunglasses dan logo dinding biru NERO Optik',
    caption: 'Display rak sunglasses & logo dinding biru NERO Optik',
  },
  {
    id: 'frame-showcase',
    src: '/assets/aistudio/image_9701a203.png',
    alt: 'Koleksi 6 frame kacamata unggulan NERO Optik',
    caption: 'Koleksi frame Porsche, BOSS, Majesty, David Beckham & Gentle Monster',
  },
  {
    id: 'storefront-sign',
    src: '/assets/aistudio/image_9e743444.png',
    alt: 'Neon box dan banner pemeriksaan mata di depan outlet NERO Optik',
    caption: 'Neon box NERO Optik & info pemeriksaan mata modern',
  },
];

export const LENS_OPTIONS: LensOption[] = [
  {
    id: 'frame-only',
    label: 'Frame Saja',
    detail: 'Termasuk hardcase & kain microfiber',
  },
  {
    id: 'blueray',
    label: 'Antiradiasi Blue Ray',
    detail: 'Menyaring cahaya biru layar komputer & ponsel',
  },
  {
    id: 'photochromic',
    label: 'Photochromic UV400',
    detail: 'Otomatis menggelap saat terkena sinar matahari',
  },
  {
    id: 'prescription',
    label: 'Minus / Plus / Silinder',
    detail: 'Disesuaikan langsung dari hasil cek mata',
  },
];

export const BOOKING_SERVICES = [
  'Pemeriksaan Mata Modern (Autorefraktometer)',
  'Konsultasi Pemilihan Frame & Gaya',
  'Pemasangan / Ganti Lensa (Blue Ray & Photochromic)',
  'Cek Mata + Klaim Promo Diskon 15%*',
];

export const TIME_SLOTS = [
  '10.30',
  '12.00',
  '14.00',
  '15.30',
  '17.00',
  '19.00',
];
