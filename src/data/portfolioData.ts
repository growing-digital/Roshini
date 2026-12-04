export type GalleryCategory = 'All' | 'Editorial' | 'Cinema' | 'Runway' | 'Beauty';

export interface PhotoWork {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  client: string;
  photographer: string;
  location: string;
  year: string;
  cameraSpec: string;
  imageSrc: string;
  aspectRatio: '3:4' | '4:3' | '16:9';
  bentoClass: string;
  objectPosition?: string;
  notes: string;
}

export interface HeroLook {
  id: string;
  indexLabel: string;
  title: string;
  credit: string;
  lensNote: string;
  photoId: string;
  imageSrc: string;
  objectPosition: string;
}

export type CreditCategory = 'All' | 'Feature Film' | 'Short Film' | 'Campaign Film';

export interface FilmCredit {
  id: string;
  year: string;
  title: string;
  category: Exclude<CreditCategory, 'All'>;
  role: string;
  director: string;
  festival: string;
  runtime: string;
  synopsis: string;
}

export interface MeasurementItem {
  label: string;
  metric: string;
  imperial: string;
}

export interface AgencyContact {
  city: string;
  agency: string;
  agent: string;
  email: string;
  division: string;
}

export const HERO_LOOKS: HeroLook[] = [
  {
    id: 'look-chiaroscuro',
    indexLabel: '01',
    title: 'Studio Chiaroscuro',
    credit: 'Maison Noir · Autumn Cover Story',
    lensNote: 'Hasselblad 500C/M · 80mm f/2.8',
    photoId: 'photo-hero-chiaroscuro',
    imageSrc: '/src/assets/images/Warm Café Portrait on a Wooden Bench.png',
    objectPosition: 'object-top',
  },
  {
    id: 'look-limestone',
    indexLabel: '02',
    title: 'Limestone Sculpture',
    credit: 'Atelier Lumière · Couture Monograph',
    lensNote: 'Mamiya RZ67 · 110mm f/2.8',
    photoId: 'photo-couture-limestone',
    imageSrc: '/src/assets/images/heromodel3.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'look-monochrome',
    indexLabel: '03',
    title: 'Silver Gelatin Study',
    credit: 'Théâtre de l’Odéon · Screen Portrait',
    lensNote: 'Leica M6 · 50mm Summilux · Tri-X 400',
    photoId: 'photo-monochrome-drama',
    imageSrc: '/src/assets/images/model-image8.jpeg',
    objectPosition: 'object-top',
  },
];

export const GALLERY_PHOTOS: PhotoWork[] = [
  {
    id: 'photo-hero-chiaroscuro',
    title: 'Warm Smile on the Garden Bench',
    category: 'Editorial',
    client: '',
    photographer: '',
    location: '',
    year: '2026',
    cameraSpec: 'Hasselblad 500C/M · 80mm f/2.8 · Kodak Portra 400',
    imageSrc: '/src/assets/images/Warm Café Portrait on a Wooden Bench.png',
    aspectRatio: '3:4',
    bentoClass: 'md:col-span-5 md:row-span-2',
    objectPosition: 'object-top',
    notes: 'Shot on medium format under single-source overhead tungsten softbox in the 3rd arrondissement.',
  },
  {
    id: 'photo-couture-limestone',
    title: 'Ivory Drape in Limestone',
    category: 'Runway',
    client: 'Maison Valmont Haute Couture',
    photographer: 'Sébastien Roch',
    location: 'Palais de Tokyo, Paris',
    year: '2026',
    cameraSpec: 'Mamiya RZ67 · 110mm f/2.8 · Portra 160',
    imageSrc: '/src/assets/images/heromodel3.jpeg',
    aspectRatio: '4:3',
    bentoClass: 'md:col-span-7 md:row-span-1',
    objectPosition: 'object-top',
    notes: 'Architectural couture presentation balancing directional afternoon skylight against raw limestone.',
  },
  {
    id: 'photo-cinema-twilight',
    title: 'After the Rain, Rue Saint-Honoré',
    category: 'Cinema',
    client: 'Les Nuits Claires (Feature Still)',
    photographer: 'Claire Beaumont, AFC',
    location: 'Paris',
    year: '2025',
    cameraSpec: 'Arricam LT 35mm · Cooke Anamorphic 40mm · Vision3 500T',
    imageSrc: '/src/assets/images/model-image1.jpeg',
    aspectRatio: '16:9',
    bentoClass: 'md:col-span-7 md:row-span-1',
    objectPosition: 'object-center',
    notes: 'Principal still from Act II of Les Nuits Claires, captured at blue hour on wet cobblestones.',
  },
  {
    id: 'photo-beauty-earcuff',
    title: 'Sculptural Gold & Alabaster',
    category: 'Beauty',
    client: 'Cartier / Harper’s Bazaar',
    photographer: 'Elena Rostova',
    location: 'Milan',
    year: '2026',
    cameraSpec: 'Phase One XF · 120mm Macro · Natural North Light',
    imageSrc: '/src/assets/images/model-image4.jpeg',
    aspectRatio: '3:4',
    bentoClass: 'md:col-span-4 md:row-span-1',
    objectPosition: 'object-top',
    notes: 'Unretouched close-up fine jewelry study emphasizing skin luminosity and sculptural metalwork.',
  },
  {
    id: 'photo-monochrome-drama',
    title: 'Silver Gelatin Dramatic Study',
    category: 'Cinema',
    client: 'Festival de Cannes Portrait Series',
    photographer: 'Marc-Antoine Girard',
    location: 'Cannes',
    year: '2025',
    cameraSpec: 'Leica M6 · 50mm Summilux · Kodak Tri-X 400',
    imageSrc: '/src/assets/images/model-image8.jpeg',
    aspectRatio: '3:4',
    bentoClass: 'md:col-span-4 md:row-span-1',
    objectPosition: 'object-top',
    notes: 'Hand-printed darkroom portrait commissioned following the premiere of L’Heure Bleue.',
  },
  {
    id: 'photo-resort-travertine',
    title: 'Travertine Afternoon Motion',
    category: 'Editorial',
    client: 'Loro Piana Resort Lookbook',
    photographer: 'Matteo Bellini',
    location: 'Capri',
    year: '2026',
    cameraSpec: 'Pentax 67II · 90mm f/2.8 · Cinestill 50D',
    imageSrc: '/src/assets/images/model-imagelast.PNG',
    aspectRatio: '4:3',
    bentoClass: 'md:col-span-4 md:row-span-1',
    objectPosition: 'object-top',
    notes: 'Natural golden-hour movement series celebrating fluid linen tailoring against modernist stone.',
  },
];


export const MEASUREMENTS: MeasurementItem[] = [
  { label: 'Height', metric: '178 cm', imperial: `5' 10"` },
  { label: 'Bust', metric: '84 cm', imperial: '33"' },
  { label: 'Waist', metric: '61 cm', imperial: '24"' },
  { label: 'Hips', metric: '89 cm', imperial: '35"' },
  { label: 'Dress Size', metric: '34–36 EU', imperial: '2–4 US' },
  { label: 'Shoe Size', metric: '39 EU', imperial: '8.5 US' },
  { label: 'Hair', metric: 'Dark Chestnut', imperial: 'Natural Wave' },
  { label: 'Eyes', metric: 'Hazel-Brown', imperial: 'Warm Amber' },
];

export const ACTING_CREDENTIALS = [
  'Conservatoire National Supérieur d’Art Dramatique, Paris (Class of 2021)',
  'Bilingual Fluent: French (Native), English (RP & General American), Italian (Conversational)',
  'Movement & Performance: Classical Ballet (8 yrs), Stage Combat, Equestrian, Classical Piano',
];

