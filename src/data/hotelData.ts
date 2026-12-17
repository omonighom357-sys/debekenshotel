export interface RoomCategory {
  id: string;
  name: string;
  rate: number;
  formattedRate: string;
  image: string;
  bedType: string;
  highlights: string[];
  description: string;
  isSignature?: boolean;
}

export type GalleryCategory = 'all' | 'exterior' | 'rooms' | 'interior' | 'common';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  image: string;
}

export const HOTEL_BRAND = {
  name: 'De Bekens View Hotel',
  tagline: 'Comfortable Stay, Affordable Luxury.',
  heroSubheadline:
    'Experience warm hospitality, serene comfort and modern convenience.',
  logoUrl: '/assets/aistudio/IMG-20261217-WA4504_2b1c2859.jpg',
  heroExteriorUrl: '/src/assets/images/hotel_exterior_clean_1797506791807.jpg',
  whatsappDisplay: '08179590215',
  whatsappInternational: '2348179590215',
  whatsappUrl: 'https://wa.me/2348179590215',
} as const;

export const HERO_AMENITIES = [
  {
    id: 'wifi',
    label: 'Free Wi-Fi',
    detail: 'Complimentary in-room & lounge connectivity',
  },
  {
    id: 'parking',
    label: 'Ample Parking',
    detail: 'Spacious paved courtyard parking',
  },
  {
    id: 'service',
    label: '24/7 Service',
    detail: 'Round-the-clock guest assistance',
  },
] as const;

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'standard-comfort',
    name: 'Standard Comfort Room',
    rate: 12000,
    formattedRate: '₦12,000',
    image: '/src/assets/images/room_standard_hd_1797509500380.jpg',
    bedType: '1 Double Bed',
    highlights: ['1 Double Bed', 'Flat-Screen TV', 'Air Conditioning', 'Free Wi-Fi'],
    description:
      'Crisp white linens, warm timber finishes, air conditioning, and soft ambient lighting for a restful stay.',
  },
  {
    id: 'deluxe-classic',
    name: 'Deluxe Classic Room',
    rate: 18000,
    formattedRate: '₦18,000',
    image: '/src/assets/images/room_deluxe_hd_1797509503321.jpg',
    bedType: '1 Queen Bed',
    highlights: ['1 Queen Bed', 'Flat-Screen TV', 'Air Conditioning', 'Free Wi-Fi'],
    description:
      'Generously proportioned Queen accommodation with curated artwork, bedside reading light, and calm ivory walls.',
  },
  {
    id: 'executive-view',
    name: 'Executive View Room',
    rate: 20000,
    formattedRate: '₦20,000',
    image: '/src/assets/images/room_executive_hd_1797509502812.jpg',
    bedType: '1 Queen Bed',
    highlights: ['1 Queen Bed', 'Writing Desk', 'Natural Daylight', 'Air Conditioning'],
    description:
      'Suited for business and leisure stays, featuring a bright picture window and a dedicated wooden writing desk.',
  },
  {
    id: 'premium-balcony',
    name: 'Premium Balcony Room',
    rate: 25000,
    formattedRate: '₦25,000',
    image: '/src/assets/images/room_balcony_hd_1797509502741.jpg',
    bedType: '1 King Bed',
    highlights: ['1 King Bed', 'Private Balcony', 'Lounge Chair', 'Flat-Screen TV'],
    description:
      'Private balcony doors opening to daylight and fresh air, paired with a plush King bed and corner armchair.',
  },
  {
    id: 'de-bekens-suite',
    name: 'De Bekens Suite',
    rate: 30000,
    formattedRate: '₦30,000',
    image: '/src/assets/images/room_suite_hd_1797509503325.jpg',
    bedType: '1 King Bed',
    highlights: ['1 King Bed', 'Sitting Lounge', 'Balcony Window', 'TV & Air Conditioning'],
    description:
      'Our flagship accommodation offering expanded living space, a dedicated lounge seating arrangement with centre table, sheer-draped windows, and unhurried comfort.',
    isSignature: true,
  },
];

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photographs' },
  { id: 'exterior', label: 'Hotel Exterior' },
  { id: 'rooms', label: 'Guest Rooms' },
  { id: 'interior', label: 'Interior Details' },
  { id: 'common', label: 'Courtyard & Grounds' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'exterior-main',
    title: 'De Bekens View Hotel Exterior',
    caption: 'Main architectural facade and landscaped entrance',
    category: 'exterior',
    categoryLabel: 'Hotel Exterior',
    image: '/src/assets/images/hotel_exterior_clean_1797506791807.jpg',
  },
  {
    id: 'suite-living',
    title: 'De Bekens Suite Lounge',
    caption: 'Suite sleeping quarters and dedicated guest seating area',
    category: 'interior',
    categoryLabel: 'Interior Details',
    image: '/src/assets/images/room_suite_hd_1797509503325.jpg',
  },
  {
    id: 'balcony-terrace',
    title: 'Premium Balcony Room',
    caption: 'Private balcony opening onto sunlit courtyard air',
    category: 'rooms',
    categoryLabel: 'Guest Rooms',
    image: '/src/assets/images/room_balcony_hd_1797509502741.jpg',
  },
  {
    id: 'courtyard-entrance',
    title: 'Reception Portico & Courtyard',
    caption: 'Stone-clad entrance with spacious paved courtyard parking',
    category: 'common',
    categoryLabel: 'Courtyard & Grounds',
    image: '/images/gallery-entrance.jpg',
  },
  {
    id: 'executive-workspace',
    title: 'Executive View Room',
    caption: 'Natural daylight and dedicated wooden writing desk',
    category: 'rooms',
    categoryLabel: 'Guest Rooms',
    image: '/src/assets/images/room_executive_hd_1797509502812.jpg',
  },
  {
    id: 'facade-wing',
    title: 'Upper Guest Wing',
    caption: 'Modern glazed guest wing overlooking the courtyard',
    category: 'exterior',
    categoryLabel: 'Hotel Exterior',
    image: '/images/gallery-facade.jpg',
  },
  {
    id: 'deluxe-classic-photo',
    title: 'Deluxe Classic Room',
    caption: 'Crisp cotton bedding with warm mahogany headboard',
    category: 'rooms',
    categoryLabel: 'Guest Rooms',
    image: '/src/assets/images/room_deluxe_hd_1797509503321.jpg',
  },
  {
    id: 'standard-comfort-photo',
    title: 'Standard Comfort Room',
    caption: 'Quiet sanctuary designed for restorative rest',
    category: 'interior',
    categoryLabel: 'Interior Details',
    image: '/src/assets/images/room_standard_hd_1797509500380.jpg',
  },
];

export const EXPERIENCE_PILLARS = [
  {
    index: '01',
    title: 'Comfortable Accommodation',
    detail:
      'Every room is appointed with crisp linens, climate-controlled air conditioning, flat-screen television, and restful lighting.',
  },
  {
    index: '02',
    title: 'Affordable Luxury',
    detail:
      'Thoughtful hospitality and refined interiors starting from ₦12,000 per night — transparent rates with genuine comfort.',
  },
  {
    index: '03',
    title: 'Warm Hospitality',
    detail:
      'Attentive, courteous staff welcoming business visitors, families, and weekend travellers with personal care.',
  },
  {
    index: '04',
    title: 'Free Wi-Fi, Ample Parking & 24/7 Service',
    detail:
      'Stay seamlessly connected with complimentary Wi-Fi, park securely in our spacious paved courtyard, and rely on round-the-clock assistance.',
  },
] as const;
