// Mock catalog data ported from the Juicy demo prototype. Served through
// services/mock-api.ts's getHomeData() so the Home screen is already wired
// for a real backend swap later.

export type CategoryId = 'chicken' | 'fish' | 'eggs' | 'mutton' | 'rtc';

export interface Category {
  id: CategoryId;
  label: string;
}

export const CATEGORIES: Category[] = [
  { id: 'chicken', label: 'Chicken' },
  { id: 'fish', label: 'Fish & Seafood' },
  { id: 'eggs', label: 'Eggs' },
  { id: 'mutton', label: 'Mutton' },
  { id: 'rtc', label: 'Ready to Cook' },
];

export interface Product {
  id: string;
  name: string;
  cat: CategoryId;
  weights: string[];
  price: number;
  unit: string;
  colors: [string, string];
  fresh: string;
}

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Whole Chicken – Curry Cut', cat: 'chicken', weights: ['500 g', '1 kg'], price: 220, unit: '1 kg', colors: ['#F3B98C', '#E8895A'], fresh: 'Sourced within 12 hrs of harvest' },
  { id: 'p2', name: 'Boneless Chicken Breast', cat: 'chicken', weights: ['250 g', '500 g', '1 kg'], price: 280, unit: '1 kg', colors: ['#F4C79E', '#E39A63'], fresh: 'Hand-trimmed same day' },
  { id: 'p3', name: 'Chicken Drumsticks', cat: 'chicken', weights: ['500 g', '1 kg'], price: 210, unit: '1 kg', colors: ['#F0B48B', '#DC8452'], fresh: 'Sourced within 12 hrs of harvest' },
  { id: 'p9', name: 'Chicken Wings', cat: 'chicken', weights: ['500 g'], price: 230, unit: '500 g', colors: ['#F1B78C', '#DF8C55'], fresh: 'Sourced within 12 hrs of harvest' },
  { id: 'p10', name: 'Chicken Mince – Keema', cat: 'chicken', weights: ['250 g', '500 g'], price: 239, unit: '500 g', colors: ['#F3BC97', '#DE8F5E'], fresh: 'Freshly minced same day' },
  { id: 'p11', name: 'Boneless Chicken Cubes – Tikka Cut', cat: 'chicken', weights: ['450 g'], price: 339, unit: '450 g', colors: ['#F5CBA3', '#E6A26C'], fresh: 'Hand-trimmed same day' },
  { id: 'p26', name: 'Chicken Lollipop', cat: 'chicken', weights: ['250 g', '500 g'], price: 280, unit: '250 g', colors: ['#F3BC97', '#DE8F5E'], fresh: 'Hand-trimmed same day' },
  { id: 'p20', name: 'Chicken Thigh (Boneless)', cat: 'chicken', weights: ['250 g', '500 g', '1 kg'], price: 280, unit: '500 g', colors: ['#F3B98C', '#E8895A'], fresh: 'Sourced within 12 hrs of harvest' },

  { id: 'p4', name: 'Rohu Fish Fillet', cat: 'fish', weights: ['500 g', '1 kg'], price: 320, unit: '1 kg', colors: ['#9FC9D6', '#6FA3B5'], fresh: 'Cleaned & filleted this morning' },
  { id: 'p5', name: 'Tiger Prawns', cat: 'fish', weights: ['250 g', '500 g'], price: 450, unit: '500 g', colors: ['#A8D2C6', '#6EA898'], fresh: 'Deveined & cleaned same day' },
  { id: 'p16', name: 'Seer (Surmai) – Steaks', cat: 'fish', weights: ['250 g', '500 g'], price: 515, unit: '250 g', colors: ['#93BFCB', '#5D8C9A'], fresh: 'Cut into steaks same day' },
  { id: 'p17', name: 'Sea Bass (Bhetki) – Fillet', cat: 'fish', weights: ['250 g'], price: 350, unit: '250 g', colors: ['#A9CFD3', '#71A3A9'], fresh: 'Filleted this morning' },
  { id: 'p38', name: 'Salmon', cat: 'fish', weights: ['250 g'], price: 650, unit: '250 g', colors: ['#9FC9D6', '#6FA3B5'], fresh: 'Cleaned & cut this morning' },
  { id: 'p40', name: 'Pomfret', cat: 'fish', weights: ['500 g'], price: 450, unit: '500 g', colors: ['#B7D8CF', '#82AFA1'], fresh: 'Cleaned & cut this morning' },
  { id: 'p51', name: 'Squid', cat: 'fish', weights: ['250 g'], price: 380, unit: '250 g', colors: ['#A9CFD3', '#71A3A9'], fresh: 'Cleaned same day' },
  { id: 'p52', name: 'Crab', cat: 'fish', weights: ['500 g'], price: 450, unit: '500 g', colors: ['#8FB9C4', '#5A8C99'], fresh: 'Cleaned same day' },

  { id: 'p6', name: 'Farm Fresh Eggs (12 pc)', cat: 'eggs', weights: ['12 pc'], price: 90, unit: 'tray', colors: ['#F2DFA4', '#E0C374'], fresh: 'Collected within 48 hrs' },
  { id: 'p7', name: 'Country Eggs (6 pc)', cat: 'eggs', weights: ['6 pc'], price: 85, unit: 'tray', colors: ['#EFD79A', '#DCB86A'], fresh: 'Collected within 48 hrs' },
  { id: 'p57', name: 'Brown Eggs (6 pc)', cat: 'eggs', weights: ['6 pc'], price: 95, unit: 'tray', colors: ['#F2DFA4', '#E0C374'], fresh: 'Collected within 48 hrs' },
  { id: 'p58', name: 'Kadaknath Eggs (6 pc)', cat: 'eggs', weights: ['6 pc'], price: 350, unit: 'tray', colors: ['#D9C79A', '#B79A63'], fresh: 'Collected within 48 hrs' },
  { id: 'p60', name: 'Duck Eggs (6 pc)', cat: 'eggs', weights: ['6 pc'], price: 120, unit: 'tray', colors: ['#F2DFA4', '#E0C374'], fresh: 'Collected within 48 hrs' },

  { id: 'p27', name: 'Chicken Sausages', cat: 'rtc', weights: ['250 g'], price: 220, unit: '250 g', colors: ['#D7DED2', '#AEBBA6'], fresh: 'Prepared & frozen same day' },
  { id: 'p28', name: 'Chicken Kebabs', cat: 'rtc', weights: ['250 g'], price: 280, unit: '250 g', colors: ['#CFE0D6', '#9DBBA9'], fresh: 'Prepared & frozen same day' },
  { id: 'p29', name: 'Marinated Chicken – Peri Peri', cat: 'rtc', weights: ['500 g'], price: 290, unit: '500 g', colors: ['#D7DED2', '#AEBBA6'], fresh: 'Marinated same day' },
  { id: 'p32', name: 'Chicken Momos', cat: 'rtc', weights: ['250 g'], price: 180, unit: '250 g', colors: ['#CFE0D6', '#9DBBA9'], fresh: 'Prepared & frozen same day' },
  { id: 'p34', name: 'Chicken Nuggets', cat: 'rtc', weights: ['250 g'], price: 200, unit: '250 g', colors: ['#CFE0D6', '#9DBBA9'], fresh: 'Prepared & frozen same day' },
];

export const PROTEIN_TODAY = 112;
export const PROTEIN_GOAL = 150;
