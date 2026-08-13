import { useState, useMemo, useEffect } from "react";
import {
  Search, Bell, ShoppingCart, Home as HomeIcon, Repeat, Wallet, MapPin,
  Clock, Check, CheckCircle2, Circle, Truck, Star, Phone, MessageCircle,
  Plus, Minus, X, ChevronRight, ArrowLeft, Calendar, Percent, Gift,
  Users, Sparkles, ShieldCheck, Leaf, Package, Snowflake, Thermometer,
  Fish, Egg, Beef, Soup, Filter, User, Flame, Award, CreditCard, History,
  Heart, Zap, Smile, Coins, PartyPopper, Droplet, Crown, TrendingUp, Utensils,
  Bird, Anchor, Mail, Smartphone, Home as HomeAddrIcon, Briefcase, Trash2,
} from "lucide-react";

/* ---------------------------------- data ---------------------------------- */

const CATEGORIES = [
  { id: "chicken", label: "Chicken", icon: Beef, tint: "#FDECE1" },
  { id: "fish", label: "Fish & Seafood", icon: Fish, tint: "#E3F0F4" },
  { id: "eggs", label: "Eggs", icon: Egg, tint: "#FBF3DD" },
  { id: "mutton", label: "Mutton", icon: Beef, tint: "#F3E4E4" },
  { id: "rtc", label: "Ready to Cook", icon: Soup, tint: "#E8F3EB" },
];

// shared copy reused across the extended catalog below, to keep entries short
const CH_FRESH = "Sourced within 12 hrs of harvest", CH_PACK = "Vacuum-sealed, insulated box", CH_STORE = "Refrigerate 0–4°C · use within 2 days";
const FI_FRESH = "Cleaned & cut this morning", FI_PACK = "Chilled, leak-proof pouch", FI_STORE = "Refrigerate 0–4°C · use within 1 day";
const EG_FRESH = "Collected within 48 hrs", EG_PACK = "Recyclable pulp tray", EG_STORE = "Store cool & dry · use within 2 weeks";
const RTC_FRESH = "Prepared & frozen same day", RTC_PACK = "Freezer-safe resealable pack", RTC_STORE = "Freeze at −18°C · use within 30 days";

const PRODUCTS = [
  // shared freshness/pack/storage copy, reused below to keep each entry short
  { id: "p1", name: "Whole Chicken – Curry Cut", cat: "chicken", weights: ["500 g", "1 kg"], price: 220, unit: "1 kg", tint: "linear-gradient(155deg,#F3B98C,#E8895A)", fresh: "Sourced within 12 hrs of harvest", pack: "Vacuum-sealed, insulated box", storage: "Refrigerate 0–4°C · use within 2 days" },
  { id: "p2", name: "Boneless Chicken Breast", cat: "chicken", weights: ["250 g", "500 g", "1 kg"], price: 280, unit: "1 kg", tint: "linear-gradient(155deg,#F4C79E,#E39A63)", fresh: "Hand-trimmed same day", pack: "Vacuum-sealed, insulated box", storage: "Refrigerate 0–4°C · use within 2 days" },
  { id: "p3", name: "Chicken Drumsticks", cat: "chicken", weights: ["500 g", "1 kg"], price: 210, unit: "1 kg", tint: "linear-gradient(155deg,#F0B48B,#DC8452)", fresh: "Sourced within 12 hrs of harvest", pack: "Vacuum-sealed, insulated box", storage: "Refrigerate 0–4°C · use within 2 days" },
  { id: "p4", name: "Rohu Fish Fillet", cat: "fish", weights: ["500 g", "1 kg"], price: 320, unit: "1 kg", tint: "linear-gradient(155deg,#9FC9D6,#6FA3B5)", fresh: "Cleaned & filleted this morning", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  { id: "p5", name: "Tiger Prawns", cat: "fish", weights: ["250 g", "500 g"], price: 450, unit: "500 g", tint: "linear-gradient(155deg,#A8D2C6,#6EA898)", fresh: "Deveined & cleaned same day", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  { id: "p6", name: "Farm Fresh Eggs (12 pc)", cat: "eggs", weights: ["12 pc"], price: 90, unit: "tray", tint: "linear-gradient(155deg,#F2DFA4,#E0C374)", fresh: "Collected within 48 hrs", pack: "Recyclable pulp tray", storage: "Store cool & dry · use within 2 weeks" },
  { id: "p7", name: "Country Eggs (6 pc)", cat: "eggs", weights: ["6 pc"], price: 85, unit: "tray", tint: "linear-gradient(155deg,#EFD79A,#DCB86A)", fresh: "Collected within 48 hrs", pack: "Recyclable pulp tray", storage: "Store cool & dry · use within 2 weeks" },
  // Chicken — added per reference pricing gathered from public marketplace listings (Aug 2026)
  { id: "p8", name: "Chicken Curry Cut – Small (13–16 pcs)", cat: "chicken", weights: ["450 g", "900 g"], price: 199, unit: "450 g", tint: "linear-gradient(155deg,#F4C4A0,#E29B67)", fresh: "Sourced within 12 hrs of harvest", pack: "Vacuum-sealed, insulated box", storage: "Refrigerate 0–4°C · use within 2 days" },
  { id: "p9", name: "Chicken Wings", cat: "chicken", weights: ["500 g"], price: 230, unit: "500 g", tint: "linear-gradient(155deg,#F1B78C,#DF8C55)", fresh: "Sourced within 12 hrs of harvest", pack: "Vacuum-sealed, insulated box", storage: "Refrigerate 0–4°C · use within 2 days" },
  { id: "p10", name: "Chicken Mince – Keema", cat: "chicken", weights: ["250 g", "500 g"], price: 239, unit: "500 g", tint: "linear-gradient(155deg,#F3BC97,#DE8F5E)", fresh: "Freshly minced same day", pack: "Vacuum-sealed pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  { id: "p11", name: "Boneless Chicken Cubes – Tikka Cut", cat: "chicken", weights: ["450 g"], price: 339, unit: "450 g", tint: "linear-gradient(155deg,#F5CBA3,#E6A26C)", fresh: "Hand-trimmed same day", pack: "Vacuum-sealed, insulated box", storage: "Refrigerate 0–4°C · use within 2 days" },
  { id: "p12", name: "Chicken Liver", cat: "chicken", weights: ["300 g", "500 g"], price: 150, unit: "500 g", tint: "linear-gradient(155deg,#E7A9A0,#C97C71)", fresh: "Cleaned same day", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  // Fish & seafood — added per reference pricing gathered from public marketplace listings (Aug 2026)
  { id: "p13", name: "Freshwater Rohu – Bengali Cut (No Head)", cat: "fish", weights: ["400 g", "800 g"], price: 283, unit: "400 g", tint: "linear-gradient(155deg,#9FC9D6,#6FA3B5)", fresh: "Cleaned & cut this morning", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  { id: "p14", name: "Freshwater Catla – Bengali Cut (No Head)", cat: "fish", weights: ["400 g", "800 g"], price: 279, unit: "400 g", tint: "linear-gradient(155deg,#A2C7CF,#6FA0A8)", fresh: "Cleaned & cut this morning", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  { id: "p15", name: "Basa – Fry Cut (Boneless)", cat: "fish", weights: ["250 g", "500 g"], price: 320, unit: "500 g", tint: "linear-gradient(155deg,#B7D8CF,#82AFA1)", fresh: "Filleted this morning", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  { id: "p16", name: "Seer (Surmai) – Steaks", cat: "fish", weights: ["250 g", "500 g"], price: 515, unit: "250 g", tint: "linear-gradient(155deg,#93BFCB,#5D8C9A)", fresh: "Cut into steaks same day", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  { id: "p17", name: "Sea Bass (Bhetki) – Fillet", cat: "fish", weights: ["250 g"], price: 350, unit: "250 g", tint: "linear-gradient(155deg,#A9CFD3,#71A3A9)", fresh: "Filleted this morning", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  { id: "p18", name: "Mackerel (Bangda) – Whole, Cleaned", cat: "fish", weights: ["500 g"], price: 210, unit: "500 g", tint: "linear-gradient(155deg,#8FB9C4,#5A8C99)", fresh: "Cleaned & gutted same day", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  { id: "p19", name: "Freshwater Prawns – Medium (No Tail)", cat: "fish", weights: ["250 g", "500 g"], price: 427, unit: "500 g", tint: "linear-gradient(155deg,#A8D2C6,#6EA898)", fresh: "Deveined & cleaned same day", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },

  // ---- Chicken: additional raw cuts (indicative pricing) ----
  { id: "p20", name: "Chicken Thigh (Boneless)", cat: "chicken", weights: ["250 g", "500 g", "1 kg"], price: 280, unit: "500 g", tint: "linear-gradient(155deg,#F3B98C,#E8895A)", fresh: CH_FRESH, pack: CH_PACK, storage: CH_STORE },
  { id: "p21", name: "Chicken Biryani Cut", cat: "chicken", weights: ["450 g", "900 g"], price: 210, unit: "450 g", tint: "linear-gradient(155deg,#F4C79E,#E39A63)", fresh: CH_FRESH, pack: CH_PACK, storage: CH_STORE },
  { id: "p22", name: "Chicken Tenders", cat: "chicken", weights: ["250 g", "500 g"], price: 320, unit: "250 g", tint: "linear-gradient(155deg,#F0B48B,#DC8452)", fresh: "Hand-trimmed same day", pack: CH_PACK, storage: CH_STORE },
  { id: "p23", name: "Chicken Gizzard", cat: "chicken", weights: ["250 g", "500 g"], price: 120, unit: "500 g", tint: "linear-gradient(155deg,#E7A9A0,#C97C71)", fresh: "Cleaned same day", pack: "Chilled, leak-proof pouch", storage: "Refrigerate 0–4°C · use within 1 day" },
  { id: "p24", name: "Whole Chicken – Skinless", cat: "chicken", weights: ["1 kg"], price: 230, unit: "1 kg", tint: "linear-gradient(155deg,#F4C4A0,#E29B67)", fresh: CH_FRESH, pack: CH_PACK, storage: CH_STORE },
  { id: "p25", name: "Whole Chicken – Skin-on", cat: "chicken", weights: ["1 kg"], price: 210, unit: "1 kg", tint: "linear-gradient(155deg,#F1B78C,#DF8C55)", fresh: CH_FRESH, pack: CH_PACK, storage: CH_STORE },
  { id: "p26", name: "Chicken Lollipop", cat: "chicken", weights: ["250 g", "500 g"], price: 280, unit: "250 g", tint: "linear-gradient(155deg,#F3BC97,#DE8F5E)", fresh: "Hand-trimmed same day", pack: CH_PACK, storage: CH_STORE },

  // ---- Chicken: ready-to-cook & marinated (indicative pricing) ----
  { id: "p27", name: "Chicken Sausages", cat: "rtc", weights: ["250 g"], price: 220, unit: "250 g", tint: "linear-gradient(155deg,#D7DED2,#AEBBA6)", fresh: RTC_FRESH, pack: RTC_PACK, storage: RTC_STORE },
  { id: "p28", name: "Chicken Kebabs", cat: "rtc", weights: ["250 g"], price: 280, unit: "250 g", tint: "linear-gradient(155deg,#CFE0D6,#9DBBA9)", fresh: RTC_FRESH, pack: RTC_PACK, storage: RTC_STORE },
  { id: "p29", name: "Marinated Chicken – Peri Peri", cat: "rtc", weights: ["500 g"], price: 290, unit: "500 g", tint: "linear-gradient(155deg,#D7DED2,#AEBBA6)", fresh: "Marinated same day", pack: "Vacuum-sealed pouch", storage: "Refrigerate 0–4°C · use within 2 days" },
  { id: "p30", name: "Marinated Chicken – Tandoori", cat: "rtc", weights: ["500 g"], price: 280, unit: "500 g", tint: "linear-gradient(155deg,#CFE0D6,#9DBBA9)", fresh: "Marinated same day", pack: "Vacuum-sealed pouch", storage: "Refrigerate 0–4°C · use within 2 days" },
  { id: "p31", name: "Marinated Chicken – Pepper", cat: "rtc", weights: ["500 g"], price: 285, unit: "500 g", tint: "linear-gradient(155deg,#D7DED2,#AEBBA6)", fresh: "Marinated same day", pack: "Vacuum-sealed pouch", storage: "Refrigerate 0–4°C · use within 2 days" },
  { id: "p32", name: "Chicken Momos", cat: "rtc", weights: ["250 g"], price: 180, unit: "250 g", tint: "linear-gradient(155deg,#CFE0D6,#9DBBA9)", fresh: RTC_FRESH, pack: RTC_PACK, storage: RTC_STORE },
  { id: "p33", name: "Chicken Burger Patties", cat: "rtc", weights: ["4 pc"], price: 220, unit: "pack", tint: "linear-gradient(155deg,#D7DED2,#AEBBA6)", fresh: RTC_FRESH, pack: RTC_PACK, storage: RTC_STORE },
  { id: "p34", name: "Chicken Nuggets", cat: "rtc", weights: ["250 g"], price: 200, unit: "250 g", tint: "linear-gradient(155deg,#CFE0D6,#9DBBA9)", fresh: RTC_FRESH, pack: RTC_PACK, storage: RTC_STORE },
  { id: "p35", name: "Chicken Meatballs", cat: "rtc", weights: ["250 g"], price: 230, unit: "250 g", tint: "linear-gradient(155deg,#D7DED2,#AEBBA6)", fresh: RTC_FRESH, pack: RTC_PACK, storage: RTC_STORE },
  { id: "p36", name: "Chicken Cold Cuts (Salami & Ham)", cat: "rtc", weights: ["150 g"], price: 250, unit: "150 g", tint: "linear-gradient(155deg,#CFE0D6,#9DBBA9)", fresh: "Sliced same day", pack: "Vacuum-sealed pouch", storage: "Refrigerate 0–4°C · use within 5 days" },
  { id: "p37", name: "Chicken Spreads", cat: "rtc", weights: ["100 g"], price: 150, unit: "100 g", tint: "linear-gradient(155deg,#D7DED2,#AEBBA6)", fresh: "Prepared same day", pack: "Sealed jar", storage: "Refrigerate 0–4°C · use within 5 days" },

  // ---- Fish & seafood: additional (indicative pricing) ----
  { id: "p38", name: "Salmon", cat: "fish", weights: ["250 g"], price: 650, unit: "250 g", tint: "linear-gradient(155deg,#9FC9D6,#6FA3B5)", fresh: FI_FRESH, pack: FI_PACK, storage: FI_STORE },
  { id: "p39", name: "Tilapia", cat: "fish", weights: ["500 g"], price: 250, unit: "500 g", tint: "linear-gradient(155deg,#A2C7CF,#6FA0A8)", fresh: FI_FRESH, pack: FI_PACK, storage: FI_STORE },
  { id: "p40", name: "Pomfret", cat: "fish", weights: ["500 g"], price: 450, unit: "500 g", tint: "linear-gradient(155deg,#B7D8CF,#82AFA1)", fresh: FI_FRESH, pack: FI_PACK, storage: FI_STORE },
  { id: "p41", name: "Sardine (Mathi)", cat: "fish", weights: ["500 g"], price: 180, unit: "500 g", tint: "linear-gradient(155deg,#93BFCB,#5D8C9A)", fresh: FI_FRESH, pack: FI_PACK, storage: FI_STORE },
  { id: "p42", name: "Anchovy", cat: "fish", weights: ["250 g"], price: 200, unit: "250 g", tint: "linear-gradient(155deg,#A9CFD3,#71A3A9)", fresh: FI_FRESH, pack: FI_PACK, storage: FI_STORE },
  { id: "p43", name: "Tuna", cat: "fish", weights: ["250 g"], price: 450, unit: "250 g", tint: "linear-gradient(155deg,#8FB9C4,#5A8C99)", fresh: FI_FRESH, pack: FI_PACK, storage: FI_STORE },
  { id: "p44", name: "King Fish", cat: "fish", weights: ["500 g"], price: 480, unit: "500 g", tint: "linear-gradient(155deg,#9FC9D6,#6FA3B5)", fresh: "Cut into steaks same day", pack: FI_PACK, storage: FI_STORE },
  { id: "p45", name: "Sole Fish", cat: "fish", weights: ["250 g"], price: 380, unit: "250 g", tint: "linear-gradient(155deg,#A2C7CF,#6FA0A8)", fresh: FI_FRESH, pack: FI_PACK, storage: FI_STORE },
  { id: "p46", name: "River Sole", cat: "fish", weights: ["250 g"], price: 350, unit: "250 g", tint: "linear-gradient(155deg,#B7D8CF,#82AFA1)", fresh: FI_FRESH, pack: FI_PACK, storage: FI_STORE },
  { id: "p47", name: "Snapper", cat: "fish", weights: ["500 g"], price: 420, unit: "500 g", tint: "linear-gradient(155deg,#93BFCB,#5D8C9A)", fresh: FI_FRESH, pack: FI_PACK, storage: FI_STORE },
  { id: "p48", name: "Prawns – Small", cat: "fish", weights: ["250 g", "500 g"], price: 280, unit: "500 g", tint: "linear-gradient(155deg,#A8D2C6,#6EA898)", fresh: "Deveined & cleaned same day", pack: FI_PACK, storage: FI_STORE },
  { id: "p49", name: "Prawns – Jumbo", cat: "fish", weights: ["250 g", "500 g"], price: 650, unit: "500 g", tint: "linear-gradient(155deg,#A8D2C6,#6EA898)", fresh: "Deveined & cleaned same day", pack: FI_PACK, storage: FI_STORE },
  { id: "p50", name: "White Prawns", cat: "fish", weights: ["250 g", "500 g"], price: 400, unit: "500 g", tint: "linear-gradient(155deg,#A8D2C6,#6EA898)", fresh: "Deveined & cleaned same day", pack: FI_PACK, storage: FI_STORE },
  { id: "p51", name: "Squid", cat: "fish", weights: ["250 g"], price: 380, unit: "250 g", tint: "linear-gradient(155deg,#A9CFD3,#71A3A9)", fresh: "Cleaned same day", pack: FI_PACK, storage: FI_STORE },
  { id: "p52", name: "Crab", cat: "fish", weights: ["500 g"], price: 450, unit: "500 g", tint: "linear-gradient(155deg,#8FB9C4,#5A8C99)", fresh: "Cleaned same day", pack: FI_PACK, storage: FI_STORE },
  { id: "p53", name: "Fish Fillets", cat: "fish", weights: ["250 g", "500 g"], price: 380, unit: "250 g", tint: "linear-gradient(155deg,#9FC9D6,#6FA3B5)", fresh: FI_FRESH, pack: FI_PACK, storage: FI_STORE },
  { id: "p54", name: "Fish Steaks", cat: "fish", weights: ["250 g", "500 g"], price: 400, unit: "250 g", tint: "linear-gradient(155deg,#A2C7CF,#6FA0A8)", fresh: "Cut into steaks same day", pack: FI_PACK, storage: FI_STORE },

  // ---- Fish: ready-to-cook (indicative pricing) ----
  { id: "p55", name: "Fish Fingers", cat: "rtc", weights: ["250 g"], price: 220, unit: "250 g", tint: "linear-gradient(155deg,#CFE0D6,#9DBBA9)", fresh: RTC_FRESH, pack: RTC_PACK, storage: RTC_STORE },
  { id: "p56", name: "Marinated Fish", cat: "rtc", weights: ["250 g"], price: 350, unit: "250 g", tint: "linear-gradient(155deg,#D7DED2,#AEBBA6)", fresh: "Marinated same day", pack: "Vacuum-sealed pouch", storage: "Refrigerate 0–4°C · use within 2 days" },

  // ---- Eggs: additional (indicative pricing) ----
  { id: "p57", name: "Brown Eggs (6 pc)", cat: "eggs", weights: ["6 pc"], price: 95, unit: "tray", tint: "linear-gradient(155deg,#F2DFA4,#E0C374)", fresh: EG_FRESH, pack: EG_PACK, storage: EG_STORE },
  { id: "p58", name: "Kadaknath Eggs (6 pc)", cat: "eggs", weights: ["6 pc"], price: 350, unit: "tray", tint: "linear-gradient(155deg,#D9C79A,#B79A63)", fresh: EG_FRESH, pack: EG_PACK, storage: EG_STORE },
  { id: "p59", name: "Quail Eggs (12 pc)", cat: "eggs", weights: ["12 pc"], price: 90, unit: "tray", tint: "linear-gradient(155deg,#EFD79A,#DCB86A)", fresh: EG_FRESH, pack: EG_PACK, storage: EG_STORE },
  { id: "p60", name: "Duck Eggs (6 pc)", cat: "eggs", weights: ["6 pc"], price: 120, unit: "tray", tint: "linear-gradient(155deg,#F2DFA4,#E0C374)", fresh: EG_FRESH, pack: EG_PACK, storage: EG_STORE },
  { id: "p61", name: "High-Protein Eggs (6 pc)", cat: "eggs", weights: ["6 pc"], price: 150, unit: "tray", tint: "linear-gradient(155deg,#EFD79A,#DCB86A)", fresh: EG_FRESH, pack: EG_PACK, storage: EG_STORE },
];

const STAGES = ["Order Confirmed", "Preparing", "Packed", "Out for Delivery", "Delivered"];

const PACK_GOALS = ["All", "Family", "Fitness", "Convenience"];

const PACKS = [
  {
    id: "k1", name: "Family Pack", icon: Utensils, price: 1799, badge: "Best Value",
    tint: "linear-gradient(155deg,#F3B98C,#E8895A)", goals: ["family"],
    blurb: "A full weekly protein haul for a house of four.",
    contents: ["1 kg Chicken – curry cut", "2 Fish Fillets", "6 Farm Eggs"],
    swaps: [
      { id: "s1", label: "Swap 2 fish fillets for prawns", delta: 60 },
      { id: "s2", label: "+500 g extra chicken", delta: 90 },
    ],
  },
  {
    id: "k2", name: "Gym Pack", icon: Zap, price: 499, badge: "Most Popular",
    tint: "linear-gradient(155deg,#B7DCC9,#7EBB9C)", goals: ["fitness"],
    blurb: "Lean cuts portioned for a training week.",
    contents: ["250 g Boneless Chicken Breast", "150 g Fish Fillet", "6 Eggs"],
    nutrition: { calories: 620, protein: 78, carbs: 12, fat: 18 },
    swaps: [
      { id: "s1", label: "+100 g extra chicken breast", delta: 80 },
      { id: "s2", label: "Swap fish fillet for prawns", delta: 60 },
    ],
  },
  {
    id: "k3", name: "Kids Pack", icon: Smile, price: 249,
    tint: "linear-gradient(155deg,#F2DFA4,#E0C374)", goals: ["family", "convenience"],
    blurb: "Small, easy cuts sized for little plates.",
    contents: ["Chicken Strips – 200 g", "2 Eggs"],
  },
  {
    id: "k4", name: "Couple Pack", icon: Heart, price: 899,
    tint: "linear-gradient(155deg,#EBC0C0,#D89999)", goals: ["family"],
    blurb: "A balanced pick for two through the week.",
    contents: ["4 Chicken Pieces", "2 Fish Fillets", "4 Eggs"],
    compareNote: "≈33% more chicken and 2 more eggs than Value Pack, for ₹500 more.",
  },
  {
    id: "k5", name: "Value Pack", icon: Coins, price: 399,
    tint: "linear-gradient(155deg,#D9CFA0,#B8A968)", goals: ["convenience"],
    blurb: "The everyday essentials, priced to repeat.",
    contents: ["3 Chicken Pieces", "1 Fish Fillet", "2 Eggs"],
    compareNote: "A smaller Couple Pack — fewer pieces, lower price.",
  },
  {
    id: "k6", name: "Party Pack", icon: PartyPopper, price: 3499,
    tint: "linear-gradient(155deg,#9FC9D6,#6FA3B5)", goals: ["family"],
    blurb: "Bulk protein for a house full of guests.",
    contents: ["2 kg Chicken Pieces", "5 Fish Fillets", "12 Eggs"],
  },
  {
    id: "k7", name: "Ready-to-Eat Protein Chicken", icon: Flame, price: 129,
    tint: "linear-gradient(155deg,#F0B48B,#DC8452)", goals: ["convenience", "fitness"],
    blurb: "Pre-cooked, high-protein chicken — ready to eat, no prep needed.",
    contents: ["150 g Grilled Chicken Breast – fully cooked", "Sealed for freshness, just heat & eat"],
    nutrition: { calories: 230, protein: 35, carbs: 2, fat: 7 },
    rte: true,
  },
  {
    id: "k8", name: "Breakfast Protein Pack", icon: Egg, price: 299,
    tint: "linear-gradient(155deg,#F2DFA4,#E0C374)", goals: ["convenience"],
    blurb: "Daily breakfast protein, ready before the coffee's done.",
    contents: ["6 Farm Eggs", "150 g Chicken Sausages"],
  },
  {
    id: "k9", name: "Post-Workout Pack", icon: Zap, price: 179,
    tint: "linear-gradient(155deg,#B7DCC9,#7EBB9C)", goals: ["fitness"],
    blurb: "A single post-gym serving — no prep, no waiting.",
    contents: ["150 g Grilled Chicken Breast – fully cooked", "2 Boiled Eggs"],
    nutrition: { calories: 280, protein: 40, carbs: 2, fat: 8 },
  },
  {
    id: "k10", name: "Recovery & New Parent Pack", icon: Heart, price: 649,
    tint: "linear-gradient(155deg,#EBC0C0,#D89999)", goals: ["convenience", "family"],
    blurb: "Soft, easy-to-cook cuts for the days you need one less decision.",
    contents: ["500 g Chicken Mince – Keema", "250 g Boneless Fish Fillet", "6 Eggs"],
  },
  {
    id: "k11", name: "Festival Party Pack", icon: PartyPopper, price: 3999, seasonal: true,
    tint: "linear-gradient(155deg,#9FC9D6,#6FA3B5)", goals: ["family"],
    blurb: "A bigger Party Pack for festival season — limited-time packaging.",
    contents: ["2.5 kg Mixed Chicken Cuts", "6 Fish Fillets", "18 Eggs", "Festive gift-box packaging"],
  },
  {
    id: "k12", name: "Trial Pack", icon: Coins, price: 149, badge: "Try Juicy",
    tint: "linear-gradient(155deg,#D9CFA0,#B8A968)", goals: ["convenience"],
    blurb: "A taste of everything — the cheapest way to try Juicy before you commit.",
    contents: ["2 Chicken Pieces", "1 Fish Fillet", "2 Eggs"],
  },
];

// shared protein tracker numbers — kept in one place so Home and Profile always agree
const PROTEIN_TODAY = 112;
const PROTEIN_GOAL = 150;
const PROTEIN_WEEKLY_AVG = 134;
const PROTEIN_MONTHLY_PCT = 85;

const MEAT_OPTIONS = [
  { id: "chicken", label: "Chicken", icon: Bird, tint: "#FBE7D4", stocked: true },
  { id: "fish", label: "Fish", icon: Fish, tint: "#E3F0F4", stocked: true },
  { id: "mutton", label: "Mutton", icon: Beef, tint: "#F3E4E4", stocked: false },
  { id: "seafood", label: "Seafood", icon: Anchor, tint: "#E1F0EE", stocked: false },
  { id: "eggs", label: "Eggs", icon: Egg, tint: "#FBF3DD", stocked: true },
];
const FREQUENCY_OPTIONS = ["Daily", "3–5 times a week", "1–2 times a week", "Occasionally"];
const FREQUENCY_MULTIPLIER = { "Daily": 30, "3–5 times a week": 18, "1–2 times a week": 6, "Occasionally": 3 };
const GOAL_OPTIONS = ["Daily Cooking", "Family Meal", "BBQ & Grill", "High Protein", "Quick Meals", "Party"];

const TIERS = ["Bronze", "Silver", "Gold", "Platinum"];

// Named monthly plans — a fixed set of tiers on top of the guided/custom builders,
// all running on the same 30-day subscription cycle.
const MONTHLY_PLANS = [
  { id: "plan-starter", name: "Starter", mealsPerMonth: 5, price: 799, blurb: "Light and occasional — a few deliveries to try things out." },
  { id: "plan-fitness", name: "Fitness", mealsPerMonth: 15, price: 2199, blurb: "Every other day — steady protein for a training routine." },
  { id: "plan-pro", name: "Pro Athlete", mealsPerMonth: 30, price: 3999, blurb: "Daily delivery — for serious, consistent protein intake." },
  { id: "plan-family", name: "Family", mealsPerMonth: 4, price: 6499, blurb: "One Family Pack a week, all month, for the whole house." },
];
const BADGES = [
  { id: "b1", label: "First Order", icon: Award, earned: true },
  { id: "b2", label: "7-Day Streak", icon: Flame, earned: true },
  { id: "b3", label: "Protein Pro", icon: TrendingUp, earned: true },
  { id: "b4", label: "Referral Star", icon: Users, earned: false },
];

// indicative per-100g / per-egg rates used to price the customer's own daily plan
const RATE_PER_100G = { Chicken: 62, Fish: 72, Mixed: 66 };
const EGG_RATE = 12;
const WEIGHT_PORTIONS = [100, 150, 200, 250]; // grams
const EGG_PORTIONS = [1, 2, 3]; // eggs
const MEAL_PROTEINS = ["Chicken", "Fish", "Eggs", "Mixed"];
const SUB_DISCOUNT = 0.12; // monthly subscription discount applied to custom plans & packs

function entryCost(entry) {
  if (!entry) return 0;
  if (entry.protein === "Eggs") return entry.portion * EGG_RATE;
  return Math.round((entry.portion / 100) * (RATE_PER_100G[entry.protein] ?? RATE_PER_100G.Mixed));
}
function portionLabel(entry) {
  if (!entry) return "";
  return entry.protein === "Eggs" ? `${entry.portion} egg${entry.portion > 1 ? "s" : ""}` : `${entry.portion} g`;
}

/* ------------------------------- signature -------------------------------- */
// The "verified" stamp: a circular batch/cold-chain seal used as the app's
// recurring visual signature — on product cards, the cart, and the tracker.

function Stamp({ id, size = 46, label = "COLD CHAIN · BATCH VERIFIED ·", color = "#0D7A4A" }) {
  const pathId = `stamp-path-${id}`;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <defs>
        <path id={pathId} d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
      </defs>
      <circle cx="50" cy="50" r="46" fill="none" stroke={color} strokeWidth="1" strokeDasharray="1.6 3.2" opacity="0.55" />
      <circle cx="50" cy="50" r="29" fill="none" stroke={color} strokeWidth="1.4" />
      <text fontSize="6.4" fontFamily="'JetBrains Mono', monospace" fill={color} letterSpacing="1.5">
        <textPath href={`#${pathId}`}>{label}{label}</textPath>
      </text>
      <path d="M 41 50 L 47 56 L 60 43" stroke={color} strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Ring({ percent, size = 74, stroke = 7, color = "#0D7A4A", track = "#E4F3EA", value, label }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.min(percent, 100) / 100);
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <div className="ringcenter">
        <span className="ringvalue">{value}</span>
        <span className="ringlabel">{label}</span>
      </div>
    </div>
  );
}

/* ------------------------------- meat icons --------------------------------- */
// Illustrated silhouettes standing in for product photography (see chat note on
// why real photos aren't hot-linked in). Picked per product by name/category.

function MeatIcon({ kind, size = 54 }) {
  const shapes = {
    drumstick: (
      <>
        <rect x="44" y="8" width="9" height="30" rx="4.5" fill="white" />
        <ellipse cx="50" cy="63" rx="28" ry="30" fill="white" />
      </>
    ),
    bird: (
      <>
        <ellipse cx="46" cy="58" rx="32" ry="27" fill="white" />
        <circle cx="74" cy="30" r="13" fill="white" />
        <path d="M87 27 L98 31 L87 36 Z" fill="white" />
        <rect x="34" y="83" width="4" height="12" rx="2" fill="white" />
        <rect x="52" y="83" width="4" height="12" rx="2" fill="white" />
      </>
    ),
    cutlet: (
      <path d="M20 55 Q14 28 41 18 Q67 8 84 29 Q97 48 80 69 Q64 92 38 86 Q16 80 20 55 Z" fill="white" />
    ),
    mince: (
      <>
        <path d="M14 68 Q8 48 34 38 Q60 22 82 38 Q97 53 86 69 Q75 86 50 86 Q23 86 14 68 Z" fill="white" />
        <path d="M32 50 Q50 42 68 50" stroke="rgba(20,40,30,.18)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M28 62 Q50 54 72 62" stroke="rgba(20,40,30,.18)" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ),
    fish: (
      <>
        <ellipse cx="40" cy="52" rx="30" ry="17" fill="white" />
        <path d="M68 52 L92 36 L92 68 Z" fill="white" />
        <circle cx="22" cy="47" r="3" fill="rgba(20,40,30,.35)" />
      </>
    ),
    prawn: (
      <path d="M32 84 Q10 66 18 40 Q25 16 50 14 Q44 30 55 36 Q72 42 66 58 Q60 72 44 72 Q50 80 42 88 Q34 94 32 84 Z" fill="white" />
    ),
    egg: (
      <>
        <path d="M34 90 Q10 90 10 58 Q10 18 34 13 Q58 18 58 58 Q58 90 34 90 Z" fill="white" opacity="0.55" />
        <path d="M70 88 Q49 88 49 60 Q49 28 70 24 Q91 28 91 60 Q91 88 70 88 Z" fill="white" />
      </>
    ),
    linked: (
      <>
        <rect x="8" y="41" width="32" height="20" rx="10" fill="white" />
        <rect x="34" y="41" width="32" height="20" rx="10" fill="white" />
        <rect x="60" y="41" width="32" height="20" rx="10" fill="white" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      {shapes[kind] || shapes.cutlet}
    </svg>
  );
}

function iconKindFor(p) {
  const n = p.name.toLowerCase();
  if (n.includes("drumstick") || n.includes("lollipop") || n.includes("wing")) return "drumstick";
  if (n.includes("whole chicken") || n.includes("curry cut") || n.includes("biryani cut")) return "bird";
  if (n.includes("mince") || n.includes("keema") || n.includes("meatball") || n.includes("nugget") || n.includes("patt")) return "mince";
  if (n.includes("sausage") || n.includes("cold cut")) return "linked";
  if (n.includes("momo") || n.includes("kebab") || n.includes("spread")) return "mince";
  if (n.includes("prawn")) return "prawn";
  if (p.cat === "fish") return "fish";
  if (p.cat === "eggs") return "egg";
  if (p.cat === "rtc") return "linked";
  return "cutlet";
}

/* ------------------------------ auth gate (phone + otp) ---------------------------- */

function AuthGate({ onAuthed }) {
  const [stage, setStage] = useState("phone"); // phone -> otp -> name
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const phoneValid = /^[6-9]\d{9}$/.test(phone);
  const nameValid = name.trim().length >= 2;

  const sendOtp = () => {
    if (!phoneValid) return;
    setError("");
    setStage("otp");
  };
  const verifyOtp = () => {
    if (otp.length !== 4) return;
    // demo: any 4-digit code works, "0000" simulates a wrong code
    if (otp === "0000") { setError("That code didn't match. Try 1234 for this demo."); return; }
    setError("");
    setStage("name");
  };
  const finish = () => {
    if (!nameValid) return;
    onAuthed(phone, name.trim());
  };

  return (
    <div className="scroll" style={{ display: "flex", flexDirection: "column", justifyContent: "center", minHeight: "100%" }}>
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div className="h1" style={{ fontSize: 30, color: "var(--primary-dark)" }}>Juicy</div>
        <div className="muted small">Fresh protein, scheduled perfectly.</div>
      </div>

      {stage === "phone" && (
        <>
          <div className="h2" style={{ marginBottom: 4 }}>What's your number?</div>
          <p className="subintro">We'll text you a one-time code to sign in or create your account.</p>
          <div className="phoneinputrow">
            <span className="phoneprefix">🇮🇳 +91</span>
            <input
              className="forminput" style={{ border: "none", flex: 1, paddingLeft: 8 }}
              type="tel" inputMode="numeric" maxLength={10} placeholder="98765 43210"
              value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            />
          </div>
          <button className="primarybtn" style={{ marginTop: 16 }} disabled={!phoneValid} onClick={sendOtp}>
            Send OTP
          </button>
        </>
      )}

      {stage === "otp" && (
        <>
          <div className="h2" style={{ marginBottom: 4 }}>Enter the code</div>
          <p className="subintro">Sent to +91 {phone} · use <b>1234</b> for this demo.</p>
          <input
            className="forminput otpinput"
            type="tel" inputMode="numeric" maxLength={4} placeholder="• • • •"
            value={otp} onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "").slice(0, 4)); setError(""); }}
          />
          {error && <div className="small" style={{ color: "#C0392B", marginTop: 8 }}>{error}</div>}
          <button className="primarybtn" style={{ marginTop: 16 }} disabled={otp.length !== 4} onClick={verifyOtp}>
            Verify &amp; Continue
          </button>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
            <button className="minibtn" onClick={() => { setStage("phone"); setOtp(""); setError(""); }}>Change number</button>
            <button className="minibtn" onClick={() => setError("")}>Resend OTP</button>
          </div>
        </>
      )}

      {stage === "name" && (
        <>
          <div className="h2" style={{ marginBottom: 4 }}>What should we call you?</div>
          <p className="subintro">Just your first name is fine — it personalizes your Home screen and orders.</p>
          <input
            className="forminput" placeholder="e.g. Aisha" autoFocus
            value={name} onChange={(e) => setName(e.target.value)}
          />
          <button className="primarybtn" style={{ marginTop: 4 }} disabled={!nameValid} onClick={finish}>
            Start using Juicy
          </button>
        </>
      )}
    </div>
  );
}

// Persists a record to shared window.storage so the operator's Admin view
// (Profile → "Orders & subscriptions (admin)") can see it — this is what
// makes the concierge-MVP flow work: orders/subscriptions placed by anyone
// using the deployed link land in one shared list you can fulfill by hand.
// Fire-and-forget: storage is best-effort and shouldn't block the UI.
async function saveRecord(kind, record) {
  try {
    if (typeof window === "undefined" || !window.storage) return;
    await window.storage.set(`${kind}:${record.id}`, JSON.stringify(record), true);
  } catch (e) {
    console.error(`Failed to save ${kind} record`, e);
  }
}
async function listRecords(kind) {
  try {
    if (typeof window === "undefined" || !window.storage) return [];
    const listed = await window.storage.list(`${kind}:`, true);
    if (!listed || !listed.keys) return [];
    const records = [];
    for (const key of listed.keys) {
      try {
        const res = await window.storage.get(key, true);
        if (res && res.value) records.push(JSON.parse(res.value));
      } catch (e) { /* skip unreadable record */ }
    }
    records.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return records;
  } catch (e) {
    console.error(`Failed to list ${kind} records`, e);
    return [];
  }
}

/* --------------------------------- shell ----------------------------------- */

export default function JuicyPrototype() {
  const [authed, setAuthed] = useState(false);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [tab, setTab] = useState("home");
  const [catFilter, setCatFilter] = useState("chicken");
  const [selected, setSelected] = useState(null);
  const [selectedPack, setSelectedPack] = useState(null);
  const [cart, setCart] = useState({});
  const [sub, setSub] = useState({ size: null, budget: null, freq: null, protein: null });
  const [slot, setSlot] = useState("Morning · 7–10 AM");
  const [stage, setStage] = useState(2);
  const [tip, setTip] = useState(20);
  const [checkedIn, setCheckedIn] = useState(false);
  const [subscriptions, setSubscriptions] = useState([]);
  const [pausesUsed, setPausesUsed] = useState(0);
  const PAUSES_ALLOWED = 3;
  const [builderOpen, setBuilderOpen] = useState(false);
  const [addressesOpen, setAddressesOpen] = useState(false);
  const [paymentsOpen, setPaymentsOpen] = useState(false);
  const [ordersAdminOpen, setOrdersAdminOpen] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);
  const [addresses, setAddresses] = useState([
    { id: "addr1", label: "Home", line: "221B, 4th Cross, Indiranagar", city: "Bengaluru", pincode: "560038", lat: 12.9784, lng: 77.6408 },
    { id: "addr2", label: "Work", line: "Prestige Tech Park, Whitefield", city: "Bengaluru", pincode: "560066", lat: 12.9698, lng: 77.7500 },
  ]);
  const [selectedAddressId, setSelectedAddressId] = useState("addr1");
  const [paymentMethods, setPaymentMethods] = useState([
    { id: "card1", type: "card", brand: "Visa", last4: "4242", name: "Aisha Iyer" },
    { id: "upi1", type: "upi", vpa: "aisha@okhdfcbank" },
  ]);
  const [selectedPaymentId, setSelectedPaymentId] = useState("card1");

  // Every subscription runs on a fixed 30-day cycle from the day it's started.
  const addSubscription = (item) => {
    const now = new Date();
    const next = new Date(now); next.setDate(next.getDate() + 30);
    const record = {
      ...item, status: "Active", cycleDays: 30, startDate: now.toISOString(), nextBillingDate: next.toISOString(),
      deliveryTime: item.deliveryTime || "Morning · 7–10 AM",
      deliveryDays: item.deliveryDays || null,
      skippedDates: [],
    };
    setSubscriptions((s) => [...s.filter((x) => x.id !== item.id), record]);
    saveRecord("subscriptions", { ...record, phone, name, createdAt: now.toISOString() });
  };
  // Pauses are capped per user (not per subscription) — once the 3 are used, no more pausing.
  const pauseSubscription = (sub) => {
    if (pausesUsed >= PAUSES_ALLOWED) return;
    const updated = { ...sub, status: "Paused", pausedAt: new Date().toISOString() };
    setSubscriptions((subs) => subs.map((s) => (s.id === sub.id ? updated : s)));
    setPausesUsed((p) => p + 1);
    saveRecord("subscriptions", { ...updated, phone, name });
  };
  const resumeSubscription = (sub) => {
    const updated = { ...sub, status: "Active", resumedAt: new Date().toISOString() };
    setSubscriptions((subs) => subs.map((s) => (s.id === sub.id ? updated : s)));
    saveRecord("subscriptions", { ...updated, phone, name });
  };
  // Adjusts how many deliveries/month a subscription has (± stepper), recalculating
  // price from its per-delivery rate — this is the "edit without cancelling" flow.
  const editSubscriptionDeliveries = (sub, delta) => {
    if (!sub.pricePerDelivery || !sub.deliveriesPerMonth) return;
    const nextDeliveries = Math.max(1, Math.min(30, sub.deliveriesPerMonth + delta));
    const updated = { ...sub, deliveriesPerMonth: nextDeliveries, price: Math.round(sub.pricePerDelivery * nextDeliveries) };
    setSubscriptions((subs) => subs.map((s) => (s.id === sub.id ? updated : s)));
    saveRecord("subscriptions", { ...updated, phone, name });
  };
  // Calendar-based per-date skip — the Akshayakalpa-style "tap a date to skip just
  // that delivery" pattern. Unlimited, unlike the 3-use whole-subscription pause.
  const toggleSkipDate = (sub, dateISO) => {
    const skipped = sub.skippedDates || [];
    const updated = { ...sub, skippedDates: skipped.includes(dateISO) ? skipped.filter((d) => d !== dateISO) : [...skipped, dateISO] };
    setSubscriptions((subs) => subs.map((s) => (s.id === sub.id ? updated : s)));
    saveRecord("subscriptions", { ...updated, phone, name });
  };
  const setSubscriptionTime = (sub, deliveryTime) => {
    const updated = { ...sub, deliveryTime };
    setSubscriptions((subs) => subs.map((s) => (s.id === sub.id ? updated : s)));
    saveRecord("subscriptions", { ...updated, phone, name });
  };
  const setSubscriptionDays = (sub, deliveryDays) => {
    const updated = { ...sub, deliveryDays };
    setSubscriptions((subs) => subs.map((s) => (s.id === sub.id ? updated : s)));
    saveRecord("subscriptions", { ...updated, phone, name });
  };

  const addAddress = (addr) => { setAddresses((a) => [...a, addr]); setSelectedAddressId(addr.id); };
  const addPaymentMethod = (pm) => { setPaymentMethods((p) => [...p, pm]); setSelectedPaymentId(pm.id); };

  const placeOrder = (order) => {
    saveRecord("orders", { ...order, phone, name, status: "New", createdAt: new Date().toISOString() });
    setStage(0);
    setTrackOpen(true);
    setTab("home");
  };

  const cartCount = Object.values(cart).reduce((n, l) => n + l.qty, 0);
  const cartTotal = Object.values(cart).reduce((n, l) => n + l.qty * l.product.price, 0);

  // demo account data for the profile / loyalty / wallet dashboard
  const wallet = 1240;
  const points = 860;
  const tierIndex = points >= 2000 ? 3 : points >= 1000 ? 2 : points >= 300 ? 1 : 0;
  const nextTierPoints = [300, 1000, 2000, null][tierIndex];
  const streak = checkedIn ? 8 : 7;

  const addToCart = (product, weight) => {
    setCart((c) => {
      const key = product.id + weight;
      const line = c[key] || { product, weight, qty: 0 };
      return { ...c, [key]: { ...line, qty: line.qty + 1 } };
    });
  };
  const changeQty = (key, delta) => {
    setCart((c) => {
      const line = c[key];
      if (!line) return c;
      const qty = line.qty + delta;
      const next = { ...c };
      if (qty <= 0) delete next[key];
      else next[key] = { ...line, qty };
      return next;
    });
  };

  if (!authed) {
    return (
      <div className="stage">
        <style>{CSS}</style>
        <div className="phone">
          <div className="statusbar">
            <span>9:41</span>
            <span className="notch" />
            <span>••• 5G 100%</span>
          </div>
          <div className="screen">
            <AuthGate onAuthed={(p, n) => { setPhone(p); setName(n); setAuthed(true); }} />
          </div>
        </div>
        <p className="caption">Juicy — phone number + OTP sign-in</p>
      </div>
    );
  }

  return (
    <div className="stage">
      <style>{CSS}</style>
      <div className="phone">
        <div className="statusbar">
          <span>9:41</span>
          <span className="notch" />
          <span>••• 5G 100%</span>
        </div>

        <div className="screen">
          {tab === "home" && (
            <Home
              name={name}
              catFilter={catFilter} setCatFilter={setCatFilter}
              onOpenProduct={setSelected}
              onRepeatLastOrder={() => {
                const last = PRODUCTS.find((p) => p.id === "p2");
                const eggs = PRODUCTS.find((p) => p.id === "p6");
                if (last) addToCart(last, last.weights[0]);
                if (eggs) addToCart(eggs, eggs.weights[0]);
                setTab("cart");
              }}
              onOpenProfile={() => setTab("profile")}
              onOpenReadyToEat={() => setSelectedPack(PACKS.find((k) => k.id === "k7"))}
              onOpenBuilder={() => setBuilderOpen(true)}
            />
          )}
          {tab === "packs" && <Packs onOpenPack={setSelectedPack} onOpenBuilder={() => setBuilderOpen(true)} />}
          {tab === "subscribe" && <Subscribe sub={sub} setSub={setSub} onBack={() => setTab("schedule")} onSubscribe={addSubscription} />}
          {tab === "cart" && (
            <CartScreen cart={cart} changeQty={changeQty} total={cartTotal}
              slot={slot} setSlot={setSlot} points={points} onPlaceOrder={placeOrder}
              address={addresses.find((a) => a.id === selectedAddressId)}
              payment={paymentMethods.find((p) => p.id === selectedPaymentId)}
              name={name} phone={phone}
              onOpenAddresses={() => setAddressesOpen(true)} onOpenPayments={() => setPaymentsOpen(true)} />
          )}
          {tab === "schedule" && (
            <ScheduleTab
              subscriptions={subscriptions}
              onToggleDate={toggleSkipDate} onSetTime={setSubscriptionTime} onSetDays={setSubscriptionDays}
              onPause={pauseSubscription} onResume={resumeSubscription}
              pausesUsed={pausesUsed} pausesAllowed={PAUSES_ALLOWED}
              onBrowsePlans={() => setTab("subscribe")}
            />
          )}
          {tab === "profile" && (
            <Profile name={name} phone={phone} wallet={wallet} points={points} tierIndex={tierIndex} nextTierPoints={nextTierPoints}
              streak={streak} checkedIn={checkedIn} onCheckIn={() => setCheckedIn(true)}
              subscriptions={subscriptions}
              onEditSubscription={editSubscriptionDeliveries}
              pausesUsed={pausesUsed} pausesAllowed={PAUSES_ALLOWED}
              onOpenAddresses={() => setAddressesOpen(true)} onOpenPayments={() => setPaymentsOpen(true)}
              onOpenOrdersAdmin={() => setOrdersAdminOpen(true)} />
          )}
        </div>

        {trackOpen && <Track stage={stage} setStage={setStage} tip={tip} setTip={setTip} onClose={() => setTrackOpen(false)} />}

        <nav className="tabbar">
          {[
            { id: "home", label: "Home", icon: HomeIcon },
            { id: "packs", label: "Packs", icon: Utensils },
            { id: "cart", label: "Cart", icon: ShoppingCart, badge: cartCount },
            { id: "schedule", label: "Schedule", icon: Calendar },
            { id: "profile", label: "Profile", icon: User },
          ].map(({ id, label, icon: Icon, badge }) => (
            <button key={id} className={`tabbtn ${tab === id ? "active" : ""}`} onClick={() => setTab(id)}>
              <span className="tabicon">
                <Icon size={20} strokeWidth={tab === id ? 2.4 : 2} />
                {!!badge && <span className="dot">{badge}</span>}
              </span>
              {label}
            </button>
          ))}
        </nav>

        {selected && (
          <ProductSheet product={selected} onClose={() => setSelected(null)} onAdd={addToCart} />
        )}
        {selectedPack && (
          <PackSheet pack={selectedPack} onClose={() => setSelectedPack(null)}
            onAdd={(effectivePrice) => { addToCart({ ...selectedPack, price: effectivePrice }, "Pack"); setSelectedPack(null); }}
            onSubscribe={(monthlyPrice) => { addSubscription({ id: "pack-" + selectedPack.id, name: selectedPack.name, price: monthlyPrice, deliveriesPerMonth: 30, pricePerDelivery: Math.round(monthlyPrice / 30) }); setSelectedPack(null); }} />
        )}
        {builderOpen && (
          <PackBuilderFlow
            onClose={() => setBuilderOpen(false)}
            onSubscribe={addSubscription}
            onOpenPack={(pack) => { setBuilderOpen(false); setSelectedPack(pack); }}
          />
        )}
        {addressesOpen && (
          <AddressesScreen addresses={addresses} selectedId={selectedAddressId}
            onSelect={setSelectedAddressId} onAdd={addAddress} onClose={() => setAddressesOpen(false)} />
        )}
        {paymentsOpen && (
          <PaymentsScreen methods={paymentMethods} selectedId={selectedPaymentId}
            onSelect={setSelectedPaymentId} onAdd={addPaymentMethod} onClose={() => setPaymentsOpen(false)} />
        )}
        {ordersAdminOpen && <OrdersAdmin onClose={() => setOrdersAdminOpen(false)} />}
      </div>
      <p className="caption">Juicy — Home, Packs, Cart, Schedule &amp; Profile · Track pops up after checkout</p>
    </div>
  );
}

/* --------------------------------- home ------------------------------------ */

function Home({ name, catFilter, setCatFilter, onOpenProduct, onRepeatLastOrder, onOpenProfile, onOpenReadyToEat, onOpenBuilder }) {
  const list = PRODUCTS.filter((p) => p.cat === catFilter);
  return (
    <div className="scroll">
      <div className="topbar">
        <div>
          <div className="eyebrow">Good morning</div>
          <div className="h1">{name || "there"}</div>
        </div>
        <button className="iconbtn"><Bell size={19} /></button>
      </div>

      <div className="deliverybanner">
        <Clock size={16} />
        <span>Today's delivery arrives <b>7 – 10 AM</b></span>
        <ChevronRight size={16} />
      </div>

      <div className="searchbar">
        <Search size={16} color="#6B7A70" />
        <span>Search fresh chicken, fish, eggs…</span>
      </div>

      <div className="chiprow">
        {CATEGORIES.map((c) => (
          <button key={c.id} className={`chip ${catFilter === c.id ? "chipactive" : ""}`} onClick={() => setCatFilter(c.id)}>
            <c.icon size={15} />
            {c.label}
          </button>
        ))}
      </div>

      <div className="quickrow">
        <button className="quickcard" onClick={onRepeatLastOrder}>
          <Repeat size={17} /><span>Repeat Last Order</span>
        </button>
        <button className="proteincard" onClick={onOpenProfile}>
          <div className="proteincardtop">
            <Flame size={15} />
            <span>Protein today</span>
          </div>
          <div className="proteincardvalue">{PROTEIN_TODAY}g <span className="proteincardgoal">/ {PROTEIN_GOAL}g</span></div>
          <div className="proteinbar"><div className="proteinbarfill" style={{ width: `${Math.min((PROTEIN_TODAY / PROTEIN_GOAL) * 100, 100)}%` }} /></div>
        </button>
      </div>

      <button className="rtebanner" onClick={onOpenReadyToEat}>
        <div className="rtebannertext">
          <div className="bannereyebrow" style={{ color: "var(--secondary)" }}>NEW · READY TO EAT</div>
          <div className="rtebannertitle">Ready-to-Eat Protein Chicken</div>
          <div className="rtebannersub">Pre-cooked, high-protein, heat &amp; eat · ₹129/pack</div>
          <div className="rtebannercta"><Repeat size={12} /> Available as a monthly subscription</div>
        </div>
        <span className="rtebannericon"><Flame size={22} color="#fff" /></span>
      </button>

      <button className="banner" onClick={onOpenBuilder}>
        <div>
          <div className="bannereyebrow">PERSONALIZE IN 20 SECONDS</div>
          <div className="bannertitle">Make your own pack — answer a few quick questions</div>
        </div>
        <Sparkles size={26} />
      </button>

      <div className="sectionhead">
        <span>{CATEGORIES.find((c) => c.id === catFilter)?.label}</span>
        <span className="link">See all</span>
      </div>

      <div className="grid">
        {list.map((p) => (
          <button key={p.id} className="pcard" onClick={() => onOpenProduct(p)}>
            <div className="pimg" style={{ background: p.tint }}>
              <span className="picon"><MeatIcon kind={iconKindFor(p)} size={46} /></span>
              <span className="pstamp"><Stamp id={p.id} size={34} /></span>
            </div>
            <div className="pname">{p.name}</div>
            <div className="prow">
              <span className="pprice">₹{p.price}<span className="punit">/{p.unit}</span></span>
              <span className="paddbtn"><Plus size={14} /></span>
            </div>
          </button>
        ))}
      </div>
      <div style={{ height: 14 }} />
    </div>
  );
}

/* ----------------------------- product sheet -------------------------------- */

function ProductSheet({ product, onClose, onAdd }) {
  const [weight, setWeight] = useState(product.weights[0]);
  return (
    <div className="sheetwrap" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheethandle" />
        <div className="pimg" style={{ background: product.tint, height: 150 }}>
          <button className="closebtn" onClick={onClose}><X size={16} /></button>
          <span className="picon"><MeatIcon kind={iconKindFor(product)} size={74} /></span>
          <span className="pstamp"><Stamp id={"sheet-" + product.id} size={48} /></span>
        </div>
        <div className="sheetbody">
          <div className="h2">{product.name}</div>
          <div className="pprice" style={{ fontSize: 18 }}>₹{product.price}<span className="punit">/{product.unit}</span></div>

          <div className="weightrow">
            {product.weights.map((w) => (
              <button key={w} className={`weightchip ${weight === w ? "weightactive" : ""}`} onClick={() => setWeight(w)}>{w}</button>
            ))}
          </div>

          <div className="infolist">
            <div className="inforow"><Leaf size={15} /><span>{product.fresh}</span></div>
            <div className="inforow"><Package size={15} /><span>{product.pack}</span></div>
            <div className="inforow"><Snowflake size={15} /><span>{product.storage}</span></div>
          </div>

          <div className="badgerow">
            <span className="badge"><ShieldCheck size={12} /> Quality checked</span>
            <span className="badge"><Thermometer size={12} /> Cold chain</span>
          </div>

          <button className="primarybtn" onClick={() => { onAdd(product, weight); onClose(); }}>
            Add to cart · ₹{product.price}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- packs ------------------------------------ */

function Packs({ onOpenPack, onOpenBuilder }) {
  const [goalFilter, setGoalFilter] = useState("All");
  const filtered = goalFilter === "All" ? PACKS : PACKS.filter((k) => k.goals && k.goals.includes(goalFilter.toLowerCase()));

  return (
    <div className="scroll">
      <div className="topbar"><div className="h1">Protein Packs</div></div>
      <p className="subintro">Pre-portioned combos, ready to add to your basket.</p>

      <div className="chiprow">
        {PACK_GOALS.map((g) => (
          <button key={g} className={`chip ${goalFilter === g ? "chipactive" : ""}`} onClick={() => setGoalFilter(g)}>{g}</button>
        ))}
      </div>

      <div className="packlist">
        <button className="packcard personalisecard" onClick={onOpenBuilder}>
          <div className="packicon" style={{ background: "rgba(255,255,255,.18)" }}><Sparkles size={20} color="#fff" /></div>
          <div className="packbody">
            <div className="cartlinename" style={{ color: "#fff" }}>Personalise My Pack</div>
            <div className="small" style={{ color: "#CFE6D9" }}>Answer a few quick questions and we'll build one for you</div>
          </div>
          <ChevronRight size={16} color="#fff" />
        </button>

        {filtered.map((k) => {
          const monthly = Math.round((k.price * 30 * (1 - SUB_DISCOUNT)) / 10) * 10;
          return (
            <button key={k.id} className="packcard" onClick={() => onOpenPack(k)}>
              <div className="packicon" style={{ background: k.tint }}><k.icon size={20} color="#16241C" /></div>
              <div className="packbody">
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                  <div className="cartlinename">{k.name}</div>
                  {k.badge && <span className="packbadge">{k.badge}</span>}
                  {k.seasonal && <span className="packbadge packbadgeseasonal">Limited time</span>}
                </div>
                <div className="muted small">{k.blurb}</div>
                {k.compareNote && <div className="comparenote">{k.compareNote}</div>}
                <div className="packsubhint"><Repeat size={11} /> or ₹{monthly}/mo subscription</div>
              </div>
              <div className="packprice">₹{k.price}</div>
            </button>
          );
        })}
      </div>
      <div style={{ height: 14 }} />
    </div>
  );
}

function PackSheet({ pack, onClose, onAdd, onSubscribe }) {
  const [billing, setBilling] = useState("once");
  const [swaps, setSwaps] = useState([]);
  const toggleSwap = (id) => setSwaps((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const swapTotal = (pack.swaps || []).filter((s) => swaps.includes(s.id)).reduce((n, s) => n + s.delta, 0);
  const effectivePrice = pack.price + swapTotal;
  const monthlyPrice = Math.round((effectivePrice * 30 * (1 - SUB_DISCOUNT)) / 10) * 10;
  const savings = effectivePrice * 30 - monthlyPrice;

  return (
    <div className="sheetwrap" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheethandle" />
        <div className="pimg" style={{ background: pack.tint, height: 130 }}>
          <button className="closebtn" onClick={onClose}><X size={16} /></button>
          <span className="pstamp"><Stamp id={"pack-" + pack.id} size={44} /></span>
        </div>
        <div className="sheetbody">
          <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
            <div className="h2" style={{ marginBottom: 0 }}>{pack.name}</div>
            {pack.badge && <span className="packbadge">{pack.badge}</span>}
          </div>
          <div className="muted small" style={{ margin: "4px 0 12px" }}>{pack.blurb}</div>

          <div className="weightrow">
            <button className={`weightchip ${billing === "once" ? "weightactive" : ""}`} onClick={() => setBilling("once")}>One-time · ₹{effectivePrice}</button>
            <button className={`weightchip ${billing === "monthly" ? "weightactive" : ""}`} onClick={() => setBilling("monthly")}>
              <Repeat size={12} style={{ marginRight: 4, verticalAlign: -2 }} /> Monthly · ₹{monthlyPrice}/mo
            </button>
          </div>
          {billing === "monthly" && (
            <div className="savingsnote">
              You save ₹{savings} vs ordering this daily for 30 days · first 30 days, pause up to 3 times or cancel anytime
            </div>
          )}

          <div className="sublabel" style={{ marginBottom: 8 }}>WHAT'S INSIDE (PER DELIVERY)</div>
          <div className="infolist" style={{ marginBottom: pack.nutrition ? 14 : 4 }}>
            {pack.contents.map((c) => (
              <div key={c} className="inforow"><Check size={15} /><span>{c}</span></div>
            ))}
          </div>

          {pack.nutrition && (
            <div className="nutrigrid">
              <div className="nutriitem"><span className="nutrival">{pack.nutrition.calories}</span><span className="nutrilabel">Calories</span></div>
              <div className="nutriitem"><span className="nutrival">{pack.nutrition.protein}g</span><span className="nutrilabel">Protein</span></div>
              <div className="nutriitem"><span className="nutrival">{pack.nutrition.carbs}g</span><span className="nutrilabel">Carbs</span></div>
              <div className="nutriitem"><span className="nutrival">{pack.nutrition.fat}g</span><span className="nutrilabel">Fat</span></div>
            </div>
          )}

          {pack.swaps && pack.swaps.length > 0 && (
            <>
              <div className="sublabel" style={{ margin: "14px 0 8px" }}>MAKE IT YOURS</div>
              <div className="swaplist">
                {pack.swaps.map((s) => (
                  <button key={s.id} className={`swaprow ${swaps.includes(s.id) ? "swaprowactive" : ""}`} onClick={() => toggleSwap(s.id)}>
                    <span className={`obcheck ${swaps.includes(s.id) ? "obcheckactive" : ""}`}>{swaps.includes(s.id) && <Check size={12} />}</span>
                    <span style={{ flex: 1, textAlign: "left" }}>{s.label}</span>
                    <span className="pprice" style={{ fontSize: 12.5 }}>+₹{s.delta}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {billing === "once" ? (
            <button className="primarybtn" style={{ marginTop: 14 }} onClick={() => onAdd(effectivePrice)}>
              Add to cart · ₹{effectivePrice}
            </button>
          ) : (
            <button className="primarybtn" style={{ marginTop: 14 }} onClick={() => onSubscribe(monthlyPrice)}>
              Subscribe monthly · ₹{monthlyPrice}/mo
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* --------------------------- build your own pack (onboarding) ----------------------------- */

function PackBuilderFlow({ onClose, onSubscribe, onOpenPack }) {
  const [step, setStep] = useState(1);
  const [meats, setMeats] = useState([]);
  const [favorite, setFavorite] = useState(null);
  const [frequency, setFrequency] = useState(null);
  const [goals, setGoals] = useState([]);
  const [confirmed, setConfirmed] = useState(false);

  const toggleMeat = (id) => setMeats((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));
  const toggleGoal = (g) => setGoals((gs) => (gs.includes(g) ? gs.filter((x) => x !== g) : [...gs, g]));

  const canContinue = step === 1 ? meats.length > 0 : step === 2 ? !!favorite : step === 3 ? !!frequency : true;

  const back = () => (step > 1 ? setStep(step - 1) : onClose());
  const next = () => setStep(Math.min(step + 1, 5));

  // ---- recommendation logic, computed once the user reaches the result step ----
  const goalPackMap = [
    { goals: ["BBQ & Grill", "Party"], packId: "k6" },
    { goals: ["Quick Meals"], packId: "k7" },
    { goals: ["High Protein"], packId: "k2" },
    { goals: ["Family Meal"], packId: "k1" },
  ];
  let recommendedPack = null;
  for (const g of goalPackMap) {
    if (g.goals.some((x) => goals.includes(x))) { recommendedPack = PACKS.find((p) => p.id === g.packId); break; }
  }

  const favMeta = MEAT_OPTIONS.find((m) => m.id === favorite);
  const favLabelMap = { chicken: "Chicken", fish: "Fish", eggs: "Eggs" };
  let protein = favMeta && favMeta.stocked ? favLabelMap[favorite] : null;
  const unstocked = favMeta && !favMeta.stocked;
  if (!protein) protein = meats.map((m) => favLabelMap[m]).find(Boolean) || "Chicken";
  const freqMultiplier = FREQUENCY_MULTIPLIER[frequency] || 12;
  const portion = protein === "Eggs" ? (goals.includes("High Protein") ? 3 : 2) : (goals.includes("High Protein") ? 250 : 200);
  const perMeal = protein === "Eggs" ? portion * EGG_RATE : Math.round((portion / 100) * (RATE_PER_100G[protein] ?? RATE_PER_100G.Mixed));
  const monthlyBefore = perMeal * freqMultiplier;
  const monthlyTotal = Math.round(monthlyBefore * (1 - SUB_DISCOUNT));

  return (
    <div className="obscreen">
      {step <= 4 && (
        <div className="obheader">
          <div className="obtoprow">
            <button className="iconbtn" onClick={back}><ArrowLeft size={17} /></button>
            <span className="muted small">Step {step} of 4</span>
            <button className="iconbtn" onClick={onClose}><X size={16} /></button>
          </div>
          <div className="obprogresstrack"><div className="obprogressfill" style={{ width: `${(step / 4) * 100}%` }} /></div>
        </div>
      )}

      <div className="obbody">
        {step === 1 && (
          <>
            <div className="obtitle">What meats do you eat?</div>
            <div className="obsubtitle">Select all that apply.</div>
            <div className="obgrid">
              {MEAT_OPTIONS.map((m) => (
                <button key={m.id} className={`obcard ${meats.includes(m.id) ? "obcardactive" : ""}`} onClick={() => toggleMeat(m.id)}>
                  <span className="obcardicon" style={{ background: m.tint }}><m.icon size={17} color="#16241C" /></span>
                  <span className="obcardlabel">{m.label}</span>
                  <span className={`obcheck ${meats.includes(m.id) ? "obcheckactive" : ""}`}>{meats.includes(m.id) && <Check size={12} />}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="obtitle">Which meat do you enjoy the most?</div>
            <div className="obsubtitle">Choose one to personalize your recommendations.</div>
            <div className="obradiolist">
              {MEAT_OPTIONS.map((m) => (
                <button key={m.id} className={`obradiocard ${favorite === m.id ? "obradiocardactive" : ""}`} onClick={() => setFavorite(m.id)}>
                  <span className="obcardicon" style={{ background: m.tint }}><m.icon size={18} color="#16241C" /></span>
                  <span className="obcardlabel" style={{ fontSize: 14 }}>{m.label}</span>
                  <span className={`obradiodot ${favorite === m.id ? "obradiodotactive" : ""}`}>{favorite === m.id && <span className="obradiodotinner" />}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="obtitle">How often do you eat meat?</div>
            <div className="obsubtitle">Single selection.</div>
            <div className="obradiolist">
              {FREQUENCY_OPTIONS.map((f) => (
                <button key={f} className={`obfreqrow ${frequency === f ? "obfreqrowactive" : ""}`} onClick={() => setFrequency(f)}>
                  <span className="obcardlabel" style={{ fontSize: 14 }}>{f}</span>
                  <span className={`obradiodot ${frequency === f ? "obradiodotactive" : ""}`}>{frequency === f && <span className="obradiodotinner" />}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div className="obtitle">What are you shopping for today?</div>
            <div className="obsubtitle">Optional — pick as many as apply.</div>
            <div className="subrow" style={{ flexWrap: "wrap" }}>
              {GOAL_OPTIONS.map((g) => (
                <button key={g} className={`pill ${goals.includes(g) ? "pillactive" : ""}`} onClick={() => toggleGoal(g)}>{g}</button>
              ))}
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <div className="obtoprow" style={{ marginBottom: 4 }}>
              <button className="iconbtn" onClick={onClose}><X size={16} /></button>
            </div>
            <div className="recommendhead" style={{ marginBottom: 4 }}>
              <Sparkles size={16} />
              <span>Your pack, personalized</span>
            </div>
            {unstocked && (
              <div className="muted small" style={{ marginBottom: 12 }}>
                {favMeta.label} isn't in our fresh range yet — we built this around {protein} instead, based on your other picks.
              </div>
            )}

            {recommendedPack ? (
              <div className="obresultcard">
                <div className="packicon" style={{ background: recommendedPack.tint, marginBottom: 10 }}><recommendedPack.icon size={20} color="#16241C" /></div>
                <div className="h2">{recommendedPack.name}</div>
                <div className="muted small" style={{ margin: "2px 0 10px" }}>{recommendedPack.blurb}</div>
                <div className="infolist" style={{ marginBottom: 12 }}>
                  {recommendedPack.contents.map((c) => (<div key={c} className="inforow"><Check size={15} /><span>{c}</span></div>))}
                </div>
                <button className="primarybtn" onClick={() => onOpenPack(recommendedPack)}>View pack · ₹{recommendedPack.price}</button>
              </div>
            ) : (
              <div className="obresultcard">
                <div className="cartlinename" style={{ marginBottom: 10 }}>Your custom {protein.toLowerCase()} plan</div>
                <div className="summary" style={{ marginTop: 0 }}>
                  <div className="summaryrow"><span>Per meal · {portion}{protein === "Eggs" ? " eggs" : " g"}</span><span>₹{perMeal}</span></div>
                  <div className="summaryrow"><span>{frequency} (× {freqMultiplier}/mo)</span><span>₹{monthlyBefore}</span></div>
                  <div className="summaryrow"><span>Subscription discount ({Math.round(SUB_DISCOUNT * 100)}%)</span><span>−₹{monthlyBefore - monthlyTotal}</span></div>
                  <div className="summaryrow summarytotal"><span>Monthly price</span><span>₹{monthlyTotal}</span></div>
                </div>
                {confirmed ? (
                  <div className="coupon" style={{ color: "var(--primary-dark)", fontWeight: 600 }}>
                    <Check size={15} /><span>Subscription started — you're all set</span>
                  </div>
                ) : (
                  <button className="primarybtn"
                    onClick={() => { onSubscribe({ id: "builder-" + Date.now(), name: `${protein} plan (${frequency})`, price: monthlyTotal, deliveriesPerMonth: freqMultiplier, pricePerDelivery: Math.round(perMeal * (1 - SUB_DISCOUNT)) }); setConfirmed(true); }}>
                    Start subscription · ₹{monthlyTotal}/mo
                  </button>
                )}

                {/* TODO: replace with real company contact details */}
                <div className="contactcard">
                  <div className="sublabel" style={{ marginBottom: 8 }}>QUESTIONS ABOUT THIS PLAN?</div>
                  <div className="inforow"><Phone size={14} /><span>+91 98765 43210</span></div>
                  <div className="inforow"><Mail size={14} /><span>hello@juicy.app</span></div>
                  <div className="inforow"><MapPin size={14} /><span>Juicy Foods Pvt. Ltd., Bengaluru, India</span></div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {step <= 4 && (
        <div className="obfooter">
          <button className="primarybtn" disabled={!canContinue} onClick={next}>
            {step === 4 ? "See my pack" : "Continue"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ------------------------------ addresses & payments ---------------------------- */

function googleMapsEmbedUrl(lat, lng, zoom = 15) {
  // Google's key-less "share > embed" iframe pattern — shows real Google Maps tiles
  // without needing a billed Maps Platform API key. Swap for the full Maps
  // JavaScript/Embed API (with your own key) if you need markers, routing, etc.
  return `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
}

function AddressesScreen({ addresses, selectedId, onSelect, onAdd, onClose }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ label: "", line: "", city: "", pincode: "" });
  const [coords, setCoords] = useState(null);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const canSave = form.label && form.line && form.city && form.pincode.length === 6;

  const useMyLocation = () => {
    if (!navigator.geolocation) { setLocError("Geolocation isn't available in this browser."); return; }
    setLocating(true); setLocError("");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords({ lat: latitude, lng: longitude });
        try {
          // free, no-API-key reverse geocoding via OpenStreetMap Nominatim
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          const addr = data.address || {};
          setForm((f) => ({
            ...f,
            line: [addr.road, addr.suburb].filter(Boolean).join(", ") || f.line,
            city: addr.city || addr.town || addr.state_district || f.city,
            pincode: addr.postcode || f.pincode,
          }));
        } catch (e) {
          // reverse geocoding failed — we still have coordinates for the map pin,
          // the person can fill in the text fields themselves
        }
        setLocating(false);
      },
      () => { setLocError("Couldn't get your location — check location permissions and try again."); setLocating(false); },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const save = () => {
    onAdd({ id: "addr-" + Date.now(), ...form, ...(coords || {}) });
    setForm({ label: "", line: "", city: "", pincode: "" });
    setCoords(null); setAdding(false);
  };

  return (
    <div className="obscreen">
      <div className="obheader">
        <div className="obtoprow">
          <button className="iconbtn" onClick={onClose}><ArrowLeft size={17} /></button>
          <span className="h2" style={{ marginBottom: 0 }}>Addresses</span>
          <span style={{ width: 38 }} />
        </div>
      </div>
      <div className="obbody" style={{ paddingBottom: 30 }}>
        {addresses.map((a) => (
          <div key={a.id} style={{ marginBottom: 10 }}>
            <button className={`obradiocard ${selectedId === a.id ? "obradiocardactive" : ""}`} onClick={() => onSelect(a.id)}>
              <span className="obcardicon" style={{ background: "var(--accent-light)" }}>
                {a.label.toLowerCase() === "work" ? <Briefcase size={17} color="#0D7A4A" /> : <HomeAddrIcon size={17} color="#0D7A4A" />}
              </span>
              <span style={{ flex: 1, textAlign: "left" }}>
                <div className="cartlinename">{a.label}</div>
                <div className="muted small">{a.line}, {a.city} – {a.pincode}</div>
              </span>
              <span className={`obradiodot ${selectedId === a.id ? "obradiodotactive" : ""}`}>{selectedId === a.id && <span className="obradiodotinner" />}</span>
            </button>
            {a.lat && (
              <button className="maplink" onClick={() => setExpandedId(expandedId === a.id ? null : a.id)}>
                <MapPin size={12} /> {expandedId === a.id ? "Hide map" : "View on map"}
              </button>
            )}
            {a.lat && expandedId === a.id && (
              <div className="mappreview">
                <iframe title={`map-${a.id}`} src={googleMapsEmbedUrl(a.lat, a.lng)} style={{ border: 0, width: "100%", height: "100%" }} loading="lazy" />
              </div>
            )}
          </div>
        ))}

        {adding ? (
          <div className="obresultcard" style={{ marginTop: 10 }}>
            <button className="locbtn" onClick={useMyLocation} disabled={locating}>
              <MapPin size={14} /> {locating ? "Finding your location…" : "Use my current location"}
            </button>
            {locError && <div className="small" style={{ color: "#C0392B", margin: "6px 0" }}>{locError}</div>}
            {coords && (
              <div className="mappreview" style={{ marginBottom: 12 }}>
                <iframe title="new-location-preview" src={googleMapsEmbedUrl(coords.lat, coords.lng)} style={{ border: 0, width: "100%", height: "100%" }} loading="lazy" />
              </div>
            )}
            <input className="forminput" placeholder="Label (e.g. Home, Work)" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
            <input className="forminput" placeholder="Address line" value={form.line} onChange={(e) => setForm({ ...form, line: e.target.value })} />
            <div style={{ display: "flex", gap: 8 }}>
              <input className="forminput" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              <input className="forminput" placeholder="Pincode" inputMode="numeric" maxLength={6}
                value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })} />
            </div>
            <button className="primarybtn" style={{ marginTop: 4 }} disabled={!canSave} onClick={save}>Save address</button>
          </div>
        ) : (
          <button className="coupon" style={{ width: "100%", justifyContent: "center", border: "1.5px dashed var(--line)", borderRadius: 14, marginTop: 4 }} onClick={() => setAdding(true)}>
            <Plus size={15} /><span>Add new address</span>
          </button>
        )}
      </div>
    </div>
  );
}

function PaymentsScreen({ methods, selectedId, onSelect, onAdd, onClose }) {
  const [mode, setMode] = useState(null); // null | 'card' | 'upi'
  const [card, setCard] = useState({ number: "", name: "", expiry: "" });
  const [upi, setUpi] = useState("");

  const cardValid = card.number.replace(/\s/g, "").length === 16 && card.name && /^\d{2}\/\d{2}$/.test(card.expiry);
  const upiValid = /^[\w.-]+@[\w.-]+$/.test(upi);

  const saveCard = () => {
    onAdd({ id: "card-" + Date.now(), type: "card", brand: "Card", last4: card.number.replace(/\s/g, "").slice(-4), name: card.name });
    setCard({ number: "", name: "", expiry: "" }); setMode(null);
  };
  const saveUpi = () => {
    onAdd({ id: "upi-" + Date.now(), type: "upi", vpa: upi });
    setUpi(""); setMode(null);
  };

  return (
    <div className="obscreen">
      <div className="obheader">
        <div className="obtoprow">
          <button className="iconbtn" onClick={onClose}><ArrowLeft size={17} /></button>
          <span className="h2" style={{ marginBottom: 0 }}>Payment methods</span>
          <span style={{ width: 38 }} />
        </div>
      </div>
      <div className="obbody" style={{ paddingBottom: 30 }}>
        {methods.map((m) => (
          <button key={m.id} className={`obradiocard ${selectedId === m.id ? "obradiocardactive" : ""}`} style={{ marginBottom: 10 }} onClick={() => onSelect(m.id)}>
            <span className="obcardicon" style={{ background: "var(--accent-light)" }}><CreditCard size={17} color="#0D7A4A" /></span>
            <span style={{ flex: 1, textAlign: "left" }}>
              <div className="cartlinename">{m.type === "card" ? `${m.brand} •••• ${m.last4}` : "UPI"}</div>
              <div className="muted small">{m.type === "card" ? m.name : m.vpa}</div>
            </span>
            <span className={`obradiodot ${selectedId === m.id ? "obradiodotactive" : ""}`}>{selectedId === m.id && <span className="obradiodotinner" />}</span>
          </button>
        ))}

        {mode === "card" && (
          <div className="obresultcard" style={{ marginTop: 10 }}>
            <input className="forminput" placeholder="Card number" inputMode="numeric" maxLength={19}
              value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/\D/g, "").slice(0, 16) })} />
            <div style={{ display: "flex", gap: 8 }}>
              <input className="forminput" placeholder="Name on card" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} />
              <input className="forminput" style={{ maxWidth: 90 }} placeholder="MM/YY" maxLength={5}
                value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} />
            </div>
            <button className="primarybtn" style={{ marginTop: 4 }} disabled={!cardValid} onClick={saveCard}>Save card</button>
          </div>
        )}
        {mode === "upi" && (
          <div className="obresultcard" style={{ marginTop: 10 }}>
            <input className="forminput" placeholder="yourname@bank" value={upi} onChange={(e) => setUpi(e.target.value)} />
            <button className="primarybtn" style={{ marginTop: 4 }} disabled={!upiValid} onClick={saveUpi}>Save UPI ID</button>
          </div>
        )}
        {!mode && (
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <button className="coupon" style={{ flex: 1, justifyContent: "center", border: "1.5px dashed var(--line)", borderRadius: 14 }} onClick={() => setMode("card")}>
              <Plus size={15} /><span>Add card</span>
            </button>
            <button className="coupon" style={{ flex: 1, justifyContent: "center", border: "1.5px dashed var(--line)", borderRadius: 14 }} onClick={() => setMode("upi")}>
              <Plus size={15} /><span>Add UPI</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ orders admin (operator view) ---------------------------- */

const ORDER_STATUSES = ["New", "Confirmed", "Out for Delivery", "Delivered"];

function OrdersAdmin({ onClose }) {
  const [section, setSection] = useState("orders"); // orders | subscriptions
  const [orders, setOrders] = useState(null); // null = loading
  const [subs, setSubs] = useState(null);
  const [err, setErr] = useState("");

  const refresh = async () => {
    setErr("");
    try {
      const [o, s] = await Promise.all([listRecords("orders"), listRecords("subscriptions")]);
      setOrders(o); setSubs(s);
    } catch (e) {
      setErr("Couldn't load records — storage may be unavailable in this preview.");
      setOrders([]); setSubs([]);
    }
  };

  useEffect(() => { refresh(); }, []);

  const cycleStatus = async (order) => {
    const idx = ORDER_STATUSES.indexOf(order.status);
    const next = ORDER_STATUSES[(idx + 1) % ORDER_STATUSES.length];
    const updated = { ...order, status: next };
    setOrders((os) => os.map((o) => (o.id === order.id ? updated : o)));
    await saveRecord("orders", updated);
  };

  const loading = section === "orders" ? orders === null : subs === null;
  const list = section === "orders" ? orders : subs;

  return (
    <div className="obscreen">
      <div className="obheader">
        <div className="obtoprow">
          <button className="iconbtn" onClick={onClose}><ArrowLeft size={17} /></button>
          <span className="h2" style={{ marginBottom: 0 }}>Orders (Admin)</span>
          <button className="iconbtn" onClick={refresh}><Repeat size={15} /></button>
        </div>
        <div className="weightrow" style={{ marginTop: 12, marginBottom: 0 }}>
          <button className={`weightchip ${section === "orders" ? "weightactive" : ""}`} onClick={() => setSection("orders")}>
            Orders {orders && `(${orders.length})`}
          </button>
          <button className={`weightchip ${section === "subscriptions" ? "weightactive" : ""}`} onClick={() => setSection("subscriptions")}>
            Subscriptions {subs && `(${subs.length})`}
          </button>
        </div>
      </div>

      <div className="obbody" style={{ paddingBottom: 30, paddingTop: 14 }}>
        {err && <div className="small" style={{ color: "#C0392B", marginBottom: 12 }}>{err}</div>}
        {loading && <div className="muted small">Loading…</div>}

        {!loading && list.length === 0 && (
          <div className="emptycart" style={{ padding: "40px 0" }}>
            <span className="emptycarticon"><Package size={24} color="#0D7A4A" /></span>
            <div>No {section} yet</div>
            <div className="muted small" style={{ textAlign: "center" }}>
              {section === "orders" ? "Orders placed through checkout will show up here." : "Subscriptions people start will show up here."}
            </div>
          </div>
        )}

        {!loading && section === "orders" && list.map((o) => (
          <div key={o.id} className="obresultcard" style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div>
                <div className="cartlinename">{o.id}</div>
                <div className="muted small">{o.phone ? `+91 ${o.phone}` : "No phone on file"} · {new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <button className="badge" onClick={() => cycleStatus(o)} style={{ border: "none" }}>{o.status}</button>
            </div>
            <div className="infolist" style={{ marginBottom: 10 }}>
              {o.items.map((it, i) => (
                <div key={i} className="inforow"><Check size={13} /><span>{it.qty}× {it.name} ({it.weight}) — ₹{it.price}</span></div>
              ))}
            </div>
            <div className="muted small" style={{ marginBottom: 4 }}><MapPin size={12} style={{ verticalAlign: -2, marginRight: 4 }} />{o.address}</div>
            <div className="muted small" style={{ marginBottom: 4 }}><Clock size={12} style={{ verticalAlign: -2, marginRight: 4 }} />{o.slot}</div>
            <div className="summaryrow summarytotal" style={{ marginTop: 8 }}><span>Total</span><span>₹{o.total}</span></div>
          </div>
        ))}

        {!loading && section === "subscriptions" && list.map((s) => (
          <div key={s.id} className="obresultcard" style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div className="cartlinename">{s.name}</div>
                <div className="muted small">{s.phone ? `+91 ${s.phone}` : "No phone on file"} · {new Date(s.createdAt).toLocaleString()}</div>
              </div>
              <span className="badge">{s.status || "Active"}</span>
            </div>
            <div className="pprice" style={{ marginTop: 8 }}>₹{s.price}/mo</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------- subscription schedule manager ------------------------- */
// This is the "pause subscription" experience, redesigned Akshayakalpa-style:
// one page combining what's being delivered (cart) with when it arrives (track) —
// a calendar to tap-and-skip individual dates, a delivery time picker, an agenda
// list of upcoming deliveries, and the full-pause option for longer breaks.

const WEEKDAY_ABBR = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function dateISO(d) { return d.toISOString().slice(0, 10); }
function isDeliveryDay(date, sub) {
  if (sub.deliveryDays && sub.deliveryDays.length > 0) {
    return sub.deliveryDays.includes(WEEKDAY_ABBR[date.getDay()]);
  }
  const n = sub.deliveriesPerMonth || 8;
  if (n >= 26) return true;
  const interval = Math.max(1, Math.round(30 / n));
  return date.getDate() % interval === 1;
}

function ReminderToggle() {
  const [on, setOn] = useState(true);
  return (
    <button className="reminderrow" onClick={() => setOn((v) => !v)}>
      <div>
        <div className="cartlinename" style={{ fontSize: 13 }}>Delivery reminders</div>
        <div className="muted small">Get notified an hour before each delivery</div>
      </div>
      <span className={`toggle ${on ? "toggleon" : ""}`}><span className="toggleknob" /></span>
    </button>
  );
}

function ScheduleTab({ subscriptions, onToggleDate, onSetTime, onSetDays, onPause, onResume, pausesUsed, pausesAllowed, onBrowsePlans }) {
  const [selectedId, setSelectedId] = useState(null);
  const [monthOffset, setMonthOffset] = useState(0);
  const sub = subscriptions.length === 1 ? subscriptions[0] : subscriptions.find((s) => s.id === selectedId);

  if (subscriptions.length === 0) {
    return (
      <div className="scroll">
        <div className="topbar"><div className="h1">Schedule</div></div>
        <div className="emptycart">
          <span className="emptycarticon"><Calendar size={24} color="#0D7A4A" /></span>
          <div>No active subscriptions yet</div>
          <div className="muted small" style={{ textAlign: "center", marginBottom: 14, padding: "0 20px" }}>
            Subscribe to a pack or a monthly plan to manage its delivery calendar here.
          </div>
          <button className="primarybtn" style={{ width: "auto", padding: "12px 22px" }} onClick={onBrowsePlans}>Browse Monthly Plans</button>
        </div>
      </div>
    );
  }

  if (!sub) {
    return (
      <div className="scroll">
        <div className="topbar"><div className="h1">Schedule</div></div>
        <p className="subintro">Pick a subscription to manage its calendar.</p>
        {subscriptions.map((s) => (
          <button key={s.id} className="subcard" style={{ width: "100%", cursor: "pointer" }} onClick={() => setSelectedId(s.id)}>
            <div className="cartline" style={{ border: "none", padding: 0 }}>
              <div className="cartlineimg" style={{ background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Repeat size={18} color="#0D7A4A" />
              </div>
              <div className="cartlinebody">
                <div className="cartlinename">{s.name}</div>
                <div className="muted small">{s.status} · {s.deliveryTime || "Morning · 7–10 AM"}</div>
              </div>
              <ChevronRight size={16} color="var(--ink-soft)" />
            </div>
          </button>
        ))}
      </div>
    );
  }

  const today = new Date(); today.setHours(0, 0, 0, 0);
  const viewDate = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const year = viewDate.getFullYear(), month = viewDate.getMonth();
  const startWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);

  const skipped = sub.skippedDates || [];
  const agenda = [];
  for (let i = 0; i < 45 && agenda.length < 6; i++) {
    const d = new Date(today); d.setDate(d.getDate() + i);
    if (isDeliveryDay(d, sub)) agenda.push(d);
  }

  return (
    <div className="scroll">
      <div className="topbar">
        {subscriptions.length > 1 && (
          <button className="iconbtn" onClick={() => setSelectedId(null)} style={{ marginRight: 10 }}><ArrowLeft size={17} /></button>
        )}
        <div className="h1" style={{ fontSize: 19 }}>{sub.name}</div>
      </div>

      <div className="sublabel" style={{ marginBottom: 8 }}>WHAT'S IN EACH DELIVERY</div>
      <div className="coupon" style={{ marginBottom: 16, cursor: "default" }}>
        <Package size={15} /><span>{sub.name} · ₹{sub.pricePerDelivery ? `${sub.pricePerDelivery}/delivery` : `${sub.price}/mo`}</span>
      </div>

      <div className="sublabel" style={{ marginBottom: 8 }}>DELIVERY TIME</div>
      <div className="chiprow" style={{ marginBottom: 16 }}>
        {["Morning · 7–10 AM", "Afternoon · 1–4 PM", "Evening · 5–8 PM"].map((t) => (
          <button key={t} className={`chip ${(sub.deliveryTime || "Morning · 7–10 AM") === t ? "chipactive" : ""}`} onClick={() => onSetTime(sub, t)}>{t}</button>
        ))}
      </div>

      <div className="sublabel" style={{ marginBottom: 8 }}>DELIVERY DAYS</div>
      <div className="subrow" style={{ marginBottom: 6, flexWrap: "wrap" }}>
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => {
          const active = sub.deliveryDays ? sub.deliveryDays.includes(d) : false;
          return (
            <button key={d} className={`pill ${active ? "pillactive" : ""}`} onClick={() => {
              const cur = sub.deliveryDays || [];
              onSetDays(sub, cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d]);
            }}>{d}</button>
          );
        })}
      </div>
      {!sub.deliveryDays && (
        <div className="muted small" style={{ marginBottom: 14 }}>
          No specific days set yet — assuming an even {sub.deliveriesPerMonth || 8}/month schedule. Pick days above to lock it in.
        </div>
      )}

      <div className="sublabel" style={{ margin: "14px 0 8px" }}>CALENDAR — TAP A DATE TO SKIP IT</div>
      <div className="calnav">
        <button className="iconbtn" onClick={() => setMonthOffset((m) => m - 1)}><ArrowLeft size={15} /></button>
        <span className="cartlinename">{viewDate.toLocaleDateString([], { month: "long", year: "numeric" })}</span>
        <button className="iconbtn" onClick={() => setMonthOffset((m) => m + 1)}><ChevronRight size={15} /></button>
      </div>
      <div className="calgrid">
        {["S", "M", "T", "W", "T", "F", "S"].map((l, i) => <div key={i} className="callabel">{l}</div>)}
        {cells.map((d, i) => {
          if (!d) return <div key={i} className="calcell calcellempty" />;
          const iso = dateISO(d);
          const isPast = d < today;
          const delivery = isDeliveryDay(d, sub);
          const skippedDay = skipped.includes(iso);
          const isToday = dateISO(today) === iso;
          return (
            <button key={i} disabled={isPast || !delivery}
              className={`calcell ${delivery ? "caldelivery" : ""} ${skippedDay ? "calskipped" : ""} ${isToday ? "caltoday" : ""}`}
              onClick={() => onToggleDate(sub, iso)}>
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <div className="calendarlegend">
        <span><span className="legenddot legenddotdelivery" /> Delivery</span>
        <span><span className="legenddot legenddotskipped" /> Skipped</span>
      </div>

      <div className="sublabel" style={{ margin: "18px 0 4px" }}>UPCOMING DELIVERIES</div>
      {agenda.map((d, i) => {
        const iso = dateISO(d);
        const skippedDay = skipped.includes(iso);
        return (
          <div key={i} className="agendarow">
            <div>
              <div className="cartlinename" style={{ fontSize: 13 }}>{d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</div>
              <div className="muted small">{sub.deliveryTime || "Morning · 7–10 AM"}</div>
            </div>
            <button className={`minibtn ${skippedDay ? "minibtndone" : ""}`} onClick={() => onToggleDate(sub, iso)}>{skippedDay ? "Skipped" : "Skip"}</button>
          </div>
        );
      })}

      <div className="sublabel" style={{ margin: "18px 0 8px" }}>MORE</div>
      <ReminderToggle />

      <div className="sectionhead" style={{ marginTop: 4 }}><span>Need a longer break?</span></div>
      <p className="muted small" style={{ marginBottom: 10 }}>
        Skipping dates above doesn't use your pauses. A full pause stops this subscription entirely until you resume it — {pausesAllowed - pausesUsed} of {pausesAllowed} pauses left.
      </p>
      {sub.status === "Active" ? (
        <button className="minibtn" disabled={pausesUsed >= pausesAllowed} onClick={() => onPause(sub)}>
          {pausesUsed >= pausesAllowed ? "No pauses left" : "Pause entire subscription"}
        </button>
      ) : (
        <button className="minibtn minibtndone" onClick={() => onResume(sub)}>Resume subscription</button>
      )}
      <div style={{ height: 14 }} />
    </div>
  );
}

/* ------------------------------- subscribe ---------------------------------- */

function Subscribe({ sub, setSub, onBack, onSubscribe }) {
  const [mode, setMode] = useState("plans");
  const [deliveryDays, setDeliveryDays] = useState(["Mon", "Wed", "Fri"]);
  const [referralCode, setReferralCode] = useState("");
  const referralApplied = /^juicy/i.test(referralCode.trim()) && referralCode.trim().length >= 5;
  const toggleDay = (d) => setDeliveryDays((ds) => (ds.includes(d) ? ds.filter((x) => x !== d) : [...ds, d]));
  const recommendation = useMemo(() => {
    if (!sub.size || !sub.budget || !sub.freq || !sub.protein) return null;
    const perDelivery = Math.round(sub.budget / sub.freq);
    return `${sub.freq}× weekly · ~₹${perDelivery} per delivery · mostly ${sub.protein.toLowerCase()}`;
  }, [sub]);

  const Section = ({ title, children }) => (
    <div className="subsection">
      <div className="sublabel">{title}</div>
      <div className="subrow">{children}</div>
    </div>
  );
  const Pill = ({ active, onClick, children }) => (
    <button className={`pill ${active ? "pillactive" : ""}`} onClick={onClick}>{children}</button>
  );

  return (
    <div className="scroll">
      <div className="topbar">
        {onBack && <button className="iconbtn" onClick={onBack} style={{ marginRight: 10 }}><ArrowLeft size={17} /></button>}
        <div className="h1">Smart Subscription</div>
      </div>

      <div className="weightrow" style={{ marginBottom: mode === "plans" ? 4 : 14 }}>
        <button className={`weightchip ${mode === "plans" ? "weightactive" : ""}`} onClick={() => setMode("plans")}>Monthly Plans</button>
        <button className={`weightchip ${mode === "guided" ? "weightactive" : ""}`} onClick={() => setMode("guided")}>Guided</button>
        <button className={`weightchip ${mode === "custom" ? "weightactive" : ""}`} onClick={() => setMode("custom")}>Build my own</button>
      </div>
      {mode === "plans" && (
        <p className="muted small" style={{ marginBottom: 14 }}>Want something more specific? Try Guided or Build my own above.</p>
      )}

      {mode === "plans" && (
        <>
          <p className="subintro">Fixed monthly plans, billed on a 30-day cycle. Pause up to 3 times whenever life gets in the way.</p>

          <Section title="DELIVERY DAYS">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <Pill key={d} active={deliveryDays.includes(d)} onClick={() => toggleDay(d)}>{d}</Pill>
            ))}
          </Section>

          <div className="subsection">
            <div className="sublabel">REFERRAL CODE (OPTIONAL)</div>
            <input className="forminput" placeholder="e.g. JUICY10" value={referralCode}
              onChange={(e) => setReferralCode(e.target.value)} />
            {referralApplied && <div className="muted small" style={{ color: "var(--primary-dark)", marginTop: -4 }}>✓ 10% off your first month applied</div>}
          </div>

          {MONTHLY_PLANS.map((p) => {
            const finalPrice = referralApplied ? Math.round(p.price * 0.9) : p.price;
            return (
              <div key={p.id} className="obresultcard" style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div className="cartlinename">{p.name}</div>
                    <div className="muted small" style={{ margin: "2px 0 6px" }}>{p.blurb}</div>
                    <div className="muted small">{p.mealsPerMonth} deliveries / month</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    {referralApplied && <div className="muted small" style={{ textDecoration: "line-through" }}>₹{p.price}</div>}
                    <div className="pprice" style={{ fontSize: 15 }}>₹{finalPrice}<span className="punit">/mo</span></div>
                  </div>
                </div>
                <button className="primarybtn" style={{ marginTop: 10 }}
                  onClick={() => onSubscribe({
                    id: p.id, name: `${p.name} Plan (${p.mealsPerMonth}/mo)`, price: finalPrice,
                    deliveriesPerMonth: p.mealsPerMonth, pricePerDelivery: Math.round(finalPrice / p.mealsPerMonth),
                    deliveryDays: deliveryDays,
                  })}>
                  Subscribe · ₹{finalPrice}/mo
                </button>
              </div>
            );
          })}
        </>
      )}

      {mode === "guided" && (
        <>
          <p className="subintro">Answer four questions — we'll build your weekly protein plan.</p>

          <Section title="FAMILY SIZE">
            {["1", "2", "4", "6+"].map((v) => (
              <Pill key={v} active={sub.size === v} onClick={() => setSub((s) => ({ ...s, size: v }))}>
                <Users size={13} /> {v}
              </Pill>
            ))}
          </Section>

          <Section title="MONTHLY BUDGET">
            {[1500, 2500, 4000, 6000].map((v) => (
              <Pill key={v} active={sub.budget === v} onClick={() => setSub((s) => ({ ...s, budget: v }))}>₹{v}</Pill>
            ))}
          </Section>

          <Section title="DELIVERY FREQUENCY">
            {[1, 2, 3].map((v) => (
              <Pill key={v} active={sub.freq === v} onClick={() => setSub((s) => ({ ...s, freq: v }))}>
                <Calendar size={13} /> {v}×/week
              </Pill>
            ))}
          </Section>

          <Section title="PREFERRED PROTEIN">
            {["Chicken", "Fish", "Eggs", "Mixed"].map((v) => (
              <Pill key={v} active={sub.protein === v} onClick={() => setSub((s) => ({ ...s, protein: v }))}>{v}</Pill>
            ))}
          </Section>

          <div className={`recommend ${recommendation ? "recommendready" : ""}`}>
            <div className="recommendhead">
              <Sparkles size={16} />
              <span>Recommended plan</span>
            </div>
            {recommendation ? (
              <>
                <div className="recommendtext">{recommendation}</div>
                <button className="primarybtn" style={{ marginTop: 12 }}
                  onClick={() => onSubscribe({
                    id: "guided", name: `Guided plan · ${sub.protein}`, price: sub.budget,
                    deliveriesPerMonth: sub.freq * 4, pricePerDelivery: Math.round(sub.budget / (sub.freq * 4)),
                  })}>
                  Start subscription
                </button>
              </>
            ) : (
              <div className="recommendtext muted">Pick all four to see your plan</div>
            )}
          </div>
        </>
      )}

      {mode === "custom" && <CustomBuilder onSubscribe={onSubscribe} />}
      <div style={{ height: 14 }} />
    </div>
  );
}

/* --------------------------- custom daily plan builder ----------------------------- */

function CustomBuilder({ onSubscribe }) {
  const [step, setStep] = useState("count");   // count -> entries -> result
  const [count, setCount] = useState(null);
  const [sameForAll, setSameForAll] = useState(true);
  const [entries, setEntries] = useState([]);
  const [idx, setIdx] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  const startEntries = (n) => {
    setCount(n);
    setEntries(Array.from({ length: n }, () => ({ protein: null, portion: null })));
    setIdx(0);
    setStep("entries");
  };

  const current = entries[idx];
  const setCurrent = (patch) => {
    setEntries((es) => es.map((e, i) => (i === idx ? { ...e, ...patch } : e)));
  };
  const currentReady = current && current.protein && current.portion;

  const goNext = () => {
    if (sameForAll) {
      setEntries((es) => es.map(() => ({ ...current })));
      setStep("result");
      return;
    }
    if (idx < entries.length - 1) setIdx(idx + 1);
    else setStep("result");
  };
  const goBack = () => {
    if (idx > 0 && !sameForAll) setIdx(idx - 1);
    else setStep("count");
  };

  const dailyTotal = entries.reduce((n, e) => n + entryCost(e), 0);
  const monthlyBeforeDiscount = dailyTotal * 30;
  const monthlyTotal = Math.round(monthlyBeforeDiscount * (1 - SUB_DISCOUNT));

  if (step === "count") {
    return (
      <div>
        <p className="subintro">First — how many times a day do you eat chicken, fish or eggs?</p>
        <div className="subrow" style={{ flexWrap: "wrap" }}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <button key={n} className={`pill ${count === n ? "pillactive" : ""}`} onClick={() => setCount(n)}>{n}× a day</button>
          ))}
        </div>
        {count > 1 && (
          <button className="swaprow" style={{ marginTop: 14 }} onClick={() => setSameForAll((v) => !v)}>
            <span className={`obcheck ${sameForAll ? "obcheckactive" : ""}`}>{sameForAll && <Check size={12} />}</span>
            <span style={{ flex: 1, textAlign: "left" }}>Same meal every time (faster)</span>
          </button>
        )}
        <button className="primarybtn" style={{ marginTop: 18 }} disabled={!count} onClick={() => startEntries(count)}>
          Continue
        </button>
      </div>
    );
  }

  if (step === "entries") {
    const portions = current.protein === "Eggs" ? EGG_PORTIONS : WEIGHT_PORTIONS;
    return (
      <div>
        <div className="sublabel" style={{ marginBottom: 8 }}>
          {sameForAll ? `THIS MEAL · APPLIED TO ALL ${entries.length}/DAY` : `MEAL ${idx + 1} OF ${entries.length}`}
        </div>
        <p className="subintro">What would you like for this meal?</p>

        <div className="sublabel" style={{ marginBottom: 8 }}>PROTEIN</div>
        <div className="subrow" style={{ marginBottom: 16 }}>
          {MEAL_PROTEINS.map((p) => (
            <button key={p} className={`pill ${current.protein === p ? "pillactive" : ""}`}
              onClick={() => setCurrent({ protein: p, portion: null })}>{p}</button>
          ))}
        </div>

        {current.protein && (
          <>
            <div className="sublabel" style={{ marginBottom: 8 }}>PORTION</div>
            <div className="subrow">
              {portions.map((p) => (
                <button key={p} className={`pill ${current.portion === p ? "pillactive" : ""}`} onClick={() => setCurrent({ portion: p })}>
                  {current.protein === "Eggs" ? `${p} egg${p > 1 ? "s" : ""}` : `${p} g`}
                </button>
              ))}
            </div>
          </>
        )}

        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button className="minibtn" style={{ padding: "12px 16px" }} onClick={goBack}>Back</button>
          <button className="primarybtn" style={{ flex: 1 }} disabled={!currentReady} onClick={goNext}>
            {sameForAll || idx === entries.length - 1 ? "See my plan" : "Next meal"}
          </button>
        </div>
      </div>
    );
  }

  // step === "result"
  return (
    <div>
      <div className="recommendhead" style={{ marginBottom: 10 }}>
        <Sparkles size={16} />
        <span>Your custom daily plan</span>
      </div>

      {entries.map((e, i) => (
        <div key={i} className="cartline" style={{ padding: "9px 0" }}>
          <div className="cartlinebody">
            <div className="cartlinename">Meal {i + 1} · {e.protein}</div>
            <div className="muted small">{portionLabel(e)}</div>
          </div>
          <div className="pprice" style={{ fontSize: 13 }}>₹{entryCost(e)}/day</div>
        </div>
      ))}

      <div className="summary">
        <div className="summaryrow"><span>Daily total</span><span>₹{dailyTotal}</span></div>
        <div className="summaryrow"><span>× 30 days</span><span>₹{monthlyBeforeDiscount}</span></div>
        <div className="summaryrow"><span>Subscription discount ({Math.round(SUB_DISCOUNT * 100)}%)</span><span>−₹{monthlyBeforeDiscount - monthlyTotal}</span></div>
        <div className="summaryrow summarytotal"><span>Monthly price</span><span>₹{monthlyTotal}</span></div>
      </div>

      {confirmed ? (
        <div className="coupon" style={{ color: "var(--primary-dark)", fontWeight: 600 }}>
          <Check size={15} /><span>Subscription started — you're all set</span>
        </div>
      ) : (
        <button className="primarybtn"
          onClick={() => {
            onSubscribe({
              id: "custom-" + Date.now(), name: `Custom daily plan (${entries.length}×/day)`, price: monthlyTotal,
              deliveriesPerMonth: 30, pricePerDelivery: Math.round(dailyTotal * (1 - SUB_DISCOUNT)),
            });
            setConfirmed(true);
          }}>
          Confirm plan · ₹{monthlyTotal}/mo
        </button>
      )}
      <button className="minibtn" style={{ marginTop: 10 }} onClick={() => { setStep("count"); setCount(null); setEntries([]); setConfirmed(false); }}>
        Start over
      </button>
    </div>
  );
}

/* --------------------------------- cart -------------------------------------- */

// Loads Razorpay's checkout script on demand — real Razorpay Checkout UI,
// running in TEST mode against Razorpay's own published public test key
// (rzp_test_1DP5mmOlF5G5ag). Swap RAZORPAY_KEY_ID for your live Key ID from
// the Razorpay dashboard, and note that a real integration also needs a
// backend to create the order and verify the payment signature — this
// client-only version is for prototyping the flow, not for taking live money.
const RAZORPAY_KEY_ID = "rzp_test_1DP5mmOlF5G5ag";
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function CartScreen({ cart, changeQty, total, slot, setSlot, points, onPlaceOrder, address, payment, onOpenAddresses, onOpenPayments, name, phone }) {
  const lines = Object.entries(cart);
  const delivery = total > 0 ? 0 : 0;
  const gst = Math.round(total * 0.05);
  const grand = total + delivery + gst;
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");

  const handlePay = async () => {
    setPayError(""); setPaying(true);
    const ready = await loadRazorpayScript();
    if (!ready || !window.Razorpay) {
      setPayError("Payment gateway couldn't load (blocked or offline). Try again.");
      setPaying(false);
      return;
    }
    const order = {
      id: "ord-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      items: lines.map(([key, l]) => ({ name: l.product.name, weight: l.weight, qty: l.qty, price: l.product.price * l.qty })),
      subtotal: total, gst, total: grand,
      slot, address: address ? `${address.label} · ${address.line}, ${address.city} – ${address.pincode}` : "Not set",
      payment: payment ? (payment.type === "card" ? `${payment.brand} •••• ${payment.last4}` : payment.vpa) : "Not set",
    };
    const rzp = new window.Razorpay({
      key: RAZORPAY_KEY_ID,
      amount: grand * 100, // paise
      currency: "INR",
      name: "Juicy",
      description: `Order · ${lines.length} item${lines.length > 1 ? "s" : ""}`,
      prefill: { name: name || "Guest", contact: phone || "" },
      notes: { delivery_slot: slot, address: address ? address.line : "" },
      theme: { color: "#0D7A4A" },
      handler: (response) => { setPaying(false); onPlaceOrder({ ...order, razorpayPaymentId: response.razorpay_payment_id }); },
      modal: { ondismiss: () => setPaying(false) },
    });
    rzp.on("payment.failed", () => setPayError("Payment failed or was declined — no charge was made."));
    rzp.open();
  };

  return (
    <div className="scroll">
      <div className="topbar"><div className="h1">Your Cart</div></div>

      {lines.length === 0 && (
        <div className="emptycart">
          <span className="emptycarticon"><ShoppingCart size={26} color="#0D7A4A" /></span>
          <div>Your cart is empty</div>
          <div className="muted small">Add fresh protein from Home to get started</div>
        </div>
      )}

      {lines.map(([key, line]) => (
        <div key={key} className="cartline">
          <div className="cartlineimg" style={{ background: line.product.tint, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {line.product.cat && <MeatIcon kind={iconKindFor(line.product)} size={30} />}
          </div>
          <div className="cartlinebody">
            <div className="cartlinename">{line.product.name}</div>
            <div className="muted small">{line.weight}</div>
            <div className="pprice" style={{ fontSize: 14 }}>₹{line.product.price * line.qty}</div>
          </div>
          <div className="qtystepper">
            <button onClick={() => changeQty(key, -1)}><Minus size={13} /></button>
            <span>{line.qty}</span>
            <button onClick={() => changeQty(key, 1)}><Plus size={13} /></button>
          </div>
        </div>
      ))}

      {lines.length > 0 && (
        <>
          <button className="coupon" onClick={onOpenAddresses} style={{ width: "100%" }}>
            <MapPin size={15} />
            <span>Deliver to: {address ? `${address.label} · ${address.line}` : "Select address"}</span>
            <ChevronRight size={15} />
          </button>
          <button className="coupon" onClick={onOpenPayments} style={{ width: "100%" }}>
            <CreditCard size={15} />
            <span>Pay via: {payment ? (payment.type === "card" ? `${payment.brand} •••• ${payment.last4}` : payment.vpa) : "Select payment"}</span>
            <ChevronRight size={15} />
          </button>

          <div className="sectionhead" style={{ marginTop: 6 }}><span>Delivery slot</span></div>
          <div className="chiprow">
            {["Morning · 7–10 AM", "Afternoon · 1–4 PM", "Evening · 5–8 PM"].map((s) => (
              <button key={s} className={`chip ${slot === s ? "chipactive" : ""}`} onClick={() => setSlot(s)}>{s}</button>
            ))}
          </div>

          <div className="coupon"><Percent size={15} /><span>Apply coupon</span><ChevronRight size={15} /></div>
          <div className="coupon"><Wallet size={15} /><span>Use wallet balance</span><ChevronRight size={15} /></div>
          <div className="coupon"><Award size={15} /><span>Redeem loyalty points</span><span className="muted small" style={{ marginLeft: "auto" }}>{points} pts</span></div>

          <div className="summary">
            <div className="summaryrow"><span>Subtotal</span><span>₹{total}</span></div>
            <div className="summaryrow"><span>Delivery</span><span className="freetag">FREE</span></div>
            <div className="summaryrow"><span>GST (5%)</span><span>₹{gst}</span></div>
            <div className="summaryrow summarytotal"><span>Total</span><span>₹{grand}</span></div>
          </div>

          <button className="primarybtn" disabled={paying} onClick={handlePay}>
            {paying ? "Opening payment gateway…" : `Pay & schedule · ₹${grand}`}
          </button>
          {payError && <div className="small" style={{ color: "#C0392B", marginTop: 8 }}>{payError}</div>}
          <div className="muted small" style={{ marginTop: 8, textAlign: "center" }}>
            Secured by Razorpay · test mode, no real charge
          </div>
        </>
      )}
      <div style={{ height: 14 }} />
    </div>
  );
}

/* --------------------------------- track -------------------------------------- */

function Track({ stage, setStage, tip, setTip, onClose }) {
  const [batch] = useState(() => ({
    code: "JCY-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
    packedAt: new Date(Date.now() - 14 * 3600 * 1000).toLocaleString([], { hour: "2-digit", minute: "2-digit", month: "short", day: "numeric" }),
    farm: "Kolar District Poultry Cooperative",
  }));
  const delivered = stage === STAGES.length - 1;

  return (
    <div className="obscreen">
      <div className="obheader">
        <div className="obtoprow">
          <div>
            <div className="cartlinename" style={{ fontSize: 15 }}>Order placed!</div>
            <div className="muted small">Track it here, or close and check Schedule anytime</div>
          </div>
          <button className="iconbtn" onClick={onClose}><X size={16} /></button>
        </div>
      </div>

      <div className="obbody" style={{ paddingTop: 4 }}>
        <div className="maplaceholder">
          <div className="route" />
          <div className="truckdot"><Truck size={14} color="#fff" /></div>
          <div className="mapstamp"><Stamp id="track" size={54} label="COLD CHAIN MAINTAINED · " /></div>
        </div>

        <div className="driver">
          <div className="driveravatar">RK</div>
          <div style={{ flex: 1 }}>
            <div className="cartlinename">Ravi Kumar</div>
            <div className="muted small"><Star size={12} fill="#FF8A00" color="#FF8A00" /> 4.9 · Delivery Partner</div>
          </div>
          <button className="iconbtn"><Phone size={16} /></button>
          <button className="iconbtn"><MessageCircle size={16} /></button>
        </div>

        {delivered ? (
          <div className="batchcard">
            <div className="batchhead">
              <Stamp id="delivered" size={52} label="BATCH VERIFIED · COLD CHAIN · " color="#ffffff" />
              <div>
                <div className="cartlinename" style={{ color: "#fff" }}>Delivered &amp; batch verified</div>
                <div className="small" style={{ color: "#CFE6D9" }}>Every item in this order is traceable to its source</div>
              </div>
            </div>
            <div className="batchdetails">
              <div className="batchrow"><span>Batch code</span><span className="batchval">{batch.code}</span></div>
              <div className="batchrow"><span>Packed</span><span className="batchval">{batch.packedAt}</span></div>
              <div className="batchrow"><span>Source</span><span className="batchval">{batch.farm}</span></div>
            </div>
          </div>
        ) : (
          <div className="otpcard">
            <span>Share OTP on delivery</span>
            <span className="otpvalue">7 4 2 9</span>
          </div>
        )}

        <div className="sublabel" style={{ margin: "2px 0 8px" }}>TIP YOUR DELIVERY PARTNER</div>
        <div className="chiprow" style={{ marginBottom: 16 }}>
          {[0, 10, 20, 30].map((v) => (
            <button key={v} className={`chip ${tip === v ? "chipactive" : ""}`} onClick={() => setTip(v)}>
              {v === 0 ? "No tip" : `₹${v}`}
            </button>
          ))}
        </div>

        <div className="stepper">
          {STAGES.map((s, i) => (
            <button key={s} className="step" onClick={() => setStage(i)}>
              <span className={`stepdot ${i <= stage ? "stepdone" : ""}`}>
                {i < stage ? <Check size={12} /> : i === stage ? <Circle size={8} fill="#fff" /> : null}
              </span>
              <span className={`steplabel ${i <= stage ? "steplabeldone" : ""}`}>{s}</span>
              {i < STAGES.length - 1 && <span className={`stepline ${i < stage ? "stepdone" : ""}`} />}
            </button>
          ))}
        </div>
        <p className="muted small" style={{ padding: "0 18px" }}>Tap a step to preview that delivery stage.</p>
        <div style={{ height: 14 }} />
      </div>
    </div>
  );
}

/* --------------------------------- profile ------------------------------------ */

function Profile({ name, phone, wallet, points, tierIndex, nextTierPoints, streak, checkedIn, onCheckIn, subscriptions, onEditSubscription, pausesUsed, pausesAllowed, onOpenAddresses, onOpenPayments, onOpenOrdersAdmin }) {
  const initials = name ? name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase() : "?";
  return (
    <div className="scroll">
      <div className="topbar">
        <div className="profilehead">
          <div className="driveravatar" style={{ width: 46, height: 46, fontSize: 14 }}>{initials}</div>
          <div>
            <div className="h2" style={{ marginBottom: 1 }}>{name || "Guest"}</div>
            <span className="badge"><Crown size={12} /> {TIERS[tierIndex]} Member</span>
          </div>
        </div>
      </div>
      {phone && <div className="muted small" style={{ marginTop: -10, marginBottom: 4 }}>+91 {phone}</div>}

      <div className="sectionhead" style={{ marginTop: 4 }}><span>Protein tracker</span></div>
      <div className="trackercard">
        <Ring percent={(PROTEIN_TODAY / PROTEIN_GOAL) * 100} value={`${PROTEIN_TODAY}g`} label={`of ${PROTEIN_GOAL}g`} />
        <div className="trackerstats">
          <div className="trackerstat"><span className="trackerval">{PROTEIN_WEEKLY_AVG}g</span><span className="muted small">Weekly avg</span></div>
          <div className="trackerstat"><span className="trackerval">{PROTEIN_MONTHLY_PCT}%</span><span className="muted small">Monthly goal</span></div>
          <div className="trackerstat"><Droplet size={13} color="#0D7A4A" /><span className="muted small">6/8 glasses</span></div>
        </div>
      </div>

      <div className="dashrow">
        <div className="dashcard">
          <div className="dashlabel"><Wallet size={14} /> Wallet</div>
          <div className="dashvalue">₹{wallet}</div>
          <button className="minibtn">Add money</button>
        </div>
        <div className="dashcard">
          <div className="dashlabel"><Award size={14} /> Loyalty points</div>
          <div className="dashvalue">{points}</div>
          <div className="muted small">{nextTierPoints ? `${nextTierPoints - points} to ${TIERS[tierIndex + 1]}` : "Top tier reached"}</div>
        </div>
      </div>

      <div className="tierbar">
        {TIERS.map((t, i) => (
          <div key={t} className={`tiersegment ${i <= tierIndex ? "tierdone" : ""}`}>{t}</div>
        ))}
      </div>

      <div className="streakcard">
        <div className="streakleft">
          <Flame size={22} color="#FF8A00" />
          <div>
            <div className="cartlinename">{streak}-day streak</div>
            <div className="muted small">Check in daily to keep it alive</div>
          </div>
        </div>
        <button className={`minibtn ${checkedIn ? "minibtndone" : ""}`} onClick={onCheckIn} disabled={checkedIn}>
          {checkedIn ? "Checked in" : "Check in"}
        </button>
      </div>

      <div className="badgerow" style={{ margin: "12px 0 16px" }}>
        {BADGES.map((b) => (
          <div key={b.id} className={`badgechip ${b.earned ? "" : "badgelocked"}`}>
            <b.icon size={13} /> {b.label}
          </div>
        ))}
      </div>

      <div className="sectionhead">
        <span>Active subscriptions</span>
        <span className="muted small">{pausesUsed}/{pausesAllowed} pauses used</span>
      </div>
      {subscriptions.length === 0 ? (
        <div className="coupon" style={{ marginBottom: 14 }}>
          <Repeat size={15} /><span>No active subscriptions yet</span>
        </div>
      ) : (
        subscriptions.map((s) => (
          <div key={s.id} className="subcard">
            <div className="cartline" style={{ border: "none", padding: "0 0 8px" }}>
              <div className="cartlineimg" style={{ background: "var(--accent-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Repeat size={18} color="#0D7A4A" />
              </div>
              <div className="cartlinebody">
                <div className="cartlinename">{s.name}</div>
                <div className="muted small">30-day cycle · next billing {s.nextBillingDate ? new Date(s.nextBillingDate).toLocaleDateString() : "—"}</div>
                <div className="muted small">{s.deliveryTime || "Morning · 7–10 AM"}{s.skippedDates && s.skippedDates.length > 0 ? ` · ${s.skippedDates.length} skipped` : ""}</div>
              </div>
              <div className="pprice" style={{ fontSize: 14 }}>₹{s.price}/mo</div>
            </div>

            {s.deliveriesPerMonth && s.pricePerDelivery && (
              <div className="editrow">
                <span className="muted small">{s.deliveriesPerMonth} deliveries/mo · ₹{s.pricePerDelivery} each</span>
                <div className="qtystepper">
                  <button onClick={() => onEditSubscription(s, -1)}><Minus size={13} /></button>
                  <span>{s.deliveriesPerMonth}</span>
                  <button onClick={() => onEditSubscription(s, 1)}><Plus size={13} /></button>
                </div>
              </div>
            )}

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
              <span className={`badge ${s.status === "Paused" ? "badgepaused" : ""}`} style={{ cursor: "default" }}>{s.status}</span>
              <span className="muted small">Manage in the Schedule tab</span>
            </div>
          </div>
        ))
      )}

      <div className="sectionhead" style={{ marginTop: 14 }}><span>Membership</span></div>
      <div className="membercard">
        <div>
          <div className="cartlinename" style={{ color: "#fff" }}>Juicy Member · ₹299/mo</div>
          <div className="small" style={{ color: "#CFE6D9" }}>Free delivery · 5% cashback · double points</div>
        </div>
        <ChevronRight size={16} color="#fff" />
      </div>

      <div className="linklist">
        <button className="linkrow"><History size={16} /><span>Order history</span><ChevronRight size={15} /></button>
        <button className="linkrow"><Heart size={16} /><span>Favorite meals</span><ChevronRight size={15} /></button>
        <button className="linkrow" onClick={onOpenAddresses}><MapPin size={16} /><span>Saved addresses</span><ChevronRight size={15} /></button>
        <button className="linkrow" onClick={onOpenPayments}><CreditCard size={16} /><span>Saved cards</span><ChevronRight size={15} /></button>
      </div>

      <button className="adminlink" onClick={onOpenOrdersAdmin}>
        <Package size={13} /> Operator: view all orders &amp; subscriptions
      </button>
      <div style={{ height: 14 }} />
    </div>
  );
}

/* ---------------------------------- css ------------------------------------- */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');

:root{
  --primary:#0D7A4A; --primary-dark:#095c38; --secondary:#FF8A00;
  --bg:#F7F8F5; --surface:#FFFFFF; --accent-light:#E4F3EA;
  --ink:#16241C; --ink-soft:#5C6C61; --line:#EDF1EC;
  --shadow-sm:0 1px 2px rgba(20,40,30,.04), 0 8px 18px -14px rgba(20,40,30,.35);
  --shadow-md:0 2px 6px rgba(20,40,30,.05), 0 16px 28px -16px rgba(20,40,30,.28);
  --shadow-btn:0 10px 22px -10px rgba(13,122,74,.55);
}
*{box-sizing:border-box;}
.stage{ display:flex; flex-direction:column; align-items:center; gap:14px; font-family:'Inter',sans-serif; padding:20px 0; }
.caption{ color:#8B978F; font-size:12px; letter-spacing:.02em; }
.phone{ width:390px; height:812px; background:var(--surface); border-radius:40px; box-shadow:0 40px 80px -30px rgba(13,60,38,.4), 0 10px 30px -14px rgba(13,60,38,.25), 0 0 0 10px #111; position:relative; overflow:hidden; display:flex; flex-direction:column; }
.statusbar{ display:flex; justify-content:space-between; align-items:center; padding:14px 26px 4px; font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--ink); }
.notch{ width:90px; height:22px; background:#111; border-radius:12px; position:absolute; top:8px; left:50%; transform:translateX(-50%); }
.screen{ flex:1; overflow:hidden; position:relative; background:var(--bg); }
.scroll{ height:100%; overflow-y:auto; padding:6px 18px 90px; }
.scroll::-webkit-scrollbar{ display:none; }

.topbar{ display:flex; justify-content:space-between; align-items:center; padding:10px 0 6px; }
.eyebrow{ font-size:12px; color:var(--ink-soft); }
.h1{ font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:23px; color:var(--ink); }
.h2{ font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:18px; color:var(--ink); margin-bottom:2px; }
.iconbtn{ width:38px; height:38px; border-radius:12px; border:1px solid var(--line); background:var(--surface); display:flex; align-items:center; justify-content:center; color:var(--ink); cursor:pointer; box-shadow:var(--shadow-sm); transition:transform .12s ease; }
.iconbtn:active{ transform:scale(.92); }

.deliverybanner{ display:flex; align-items:center; gap:8px; background:var(--primary); color:#fff; font-size:12.5px; font-weight:500; padding:11px 14px; border-radius:14px; margin:8px 0 12px; }
.deliverybanner b{ font-family:'JetBrains Mono',monospace; }
.deliverybanner svg:last-child{ margin-left:auto; }

.searchbar{ display:flex; align-items:center; gap:8px; background:var(--surface); border:1px solid var(--line); border-radius:13px; padding:11px 13px; color:var(--ink-soft); font-size:13px; margin-bottom:12px; box-shadow:var(--shadow-sm); }

.chiprow{ display:flex; gap:8px; overflow-x:auto; padding-bottom:4px; margin-bottom:14px; }
.chiprow::-webkit-scrollbar{ display:none; }
.chip{ flex:0 0 auto; display:flex; align-items:center; gap:6px; padding:8px 13px; border-radius:20px; border:1px solid var(--line); background:var(--surface); color:var(--ink); font-size:12.5px; font-weight:500; white-space:nowrap; cursor:pointer; transition:transform .12s ease, box-shadow .12s ease; }
.chip:active{ transform:scale(.96); }
.chipactive{ background:var(--primary); border-color:var(--primary); color:#fff; box-shadow:0 6px 14px -8px rgba(13,122,74,.55); }

.quickrow{ display:flex; gap:10px; margin-bottom:12px; }
.quickcard{ flex:1; display:flex; align-items:center; gap:8px; background:var(--accent-light); color:var(--primary-dark); font-size:12px; font-weight:600; border-radius:13px; padding:12px; border:none; cursor:pointer; text-align:left; font-family:'Inter',sans-serif; box-shadow:var(--shadow-sm); transition:transform .12s ease; }
.quickcard:active{ transform:scale(.97); }

.proteincard{ flex:1; display:flex; flex-direction:column; gap:6px; background:linear-gradient(135deg,#0D7A4A,#0A5F3A); border:none; border-radius:13px; padding:11px 12px; cursor:pointer; text-align:left; font-family:'Inter',sans-serif; box-shadow:0 10px 22px -12px rgba(13,122,74,.6); transition:transform .12s ease; }
.proteincard:active{ transform:scale(.97); }
.proteincardtop{ display:flex; align-items:center; gap:6px; color:#CFE6D9; font-size:10.5px; font-weight:600; }
.proteincardvalue{ font-family:'JetBrains Mono',monospace; font-weight:700; font-size:15px; color:#fff; }
.proteincardgoal{ font-weight:500; font-size:11px; color:#CFE6D9; }
.proteinbar{ height:4px; border-radius:3px; background:rgba(255,255,255,.25); overflow:hidden; }
.proteinbarfill{ height:100%; background:var(--secondary); border-radius:3px; }

.rtebanner{ width:100%; display:flex; align-items:center; justify-content:space-between; gap:10px; background:linear-gradient(135deg,#3A2414,#6B3416); border:none; border-radius:18px; padding:15px 17px; margin-bottom:14px; cursor:pointer; text-align:left; box-shadow:0 14px 26px -14px rgba(58,36,20,.6); transition:transform .12s ease; }
.rtebanner:active{ transform:scale(.98); }
.rtebannertitle{ font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:15px; color:#fff; margin:2px 0 4px; }
.rtebannersub{ font-size:11.5px; color:#F0DCC9; margin-bottom:6px; }
.rtebannercta{ display:flex; align-items:center; gap:5px; font-size:10.5px; font-weight:700; color:var(--secondary); }
.rtebannericon{ width:44px; height:44px; border-radius:50%; background:rgba(255,255,255,.16); display:flex; align-items:center; justify-content:center; flex-shrink:0; box-shadow:inset 0 0 0 1px rgba(255,255,255,.15); }

.banner{ display:flex; align-items:center; justify-content:space-between; background:linear-gradient(135deg,#0F4A2E,#0D7A4A); color:#fff; border-radius:18px; padding:17px; margin-bottom:16px; width:100%; border:none; cursor:pointer; text-align:left; font-family:'Inter',sans-serif; box-shadow:0 14px 26px -14px rgba(13,90,58,.65); transition:transform .12s ease; }
.banner:active{ transform:scale(.98); }
.bannereyebrow{ font-size:10.5px; letter-spacing:.09em; color:var(--secondary); font-weight:700; margin-bottom:5px; }
.bannertitle{ font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:14.5px; max-width:220px; line-height:1.35; }

.sectionhead{ display:flex; justify-content:space-between; align-items:center; margin:6px 0 10px; font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:15px; color:var(--ink); }
.link{ font-family:'Inter',sans-serif; font-weight:500; font-size:12px; color:var(--primary); }

.grid{ display:grid; grid-template-columns:1fr 1fr; gap:12px; }
.pcard{ background:var(--surface); border:1px solid var(--line); border-radius:16px; overflow:hidden; text-align:left; cursor:pointer; box-shadow:var(--shadow-sm); transition:transform .12s ease, box-shadow .12s ease; }
.pcard:active{ transform:scale(.97); }
.pimg{ height:88px; position:relative; }
.pstamp{ position:absolute; top:6px; right:6px; opacity:.9; filter:drop-shadow(0 1px 2px rgba(0,0,0,.15)); }
.picon{ position:absolute; inset:0; display:flex; align-items:center; justify-content:center; opacity:.95; filter:drop-shadow(0 3px 6px rgba(0,0,0,.16)); pointer-events:none; }
.pname{ font-size:12.5px; font-weight:600; color:var(--ink); padding:9px 10px 4px; line-height:1.3; min-height:32px; }
.prow{ display:flex; justify-content:space-between; align-items:center; padding:0 10px 10px; }
.pprice{ font-family:'JetBrains Mono',monospace; font-weight:600; font-size:13px; color:var(--ink); }
.punit{ font-weight:500; color:var(--ink-soft); font-size:10.5px; }
.paddbtn{ width:24px; height:24px; border-radius:8px; background:var(--accent-light); color:var(--primary-dark); display:flex; align-items:center; justify-content:center; }

.sheetwrap{ position:absolute; inset:0; background:rgba(10,20,14,.5); display:flex; align-items:flex-end; z-index:20; backdrop-filter:blur(2px); }
.sheet{ width:100%; background:var(--surface); border-radius:26px 26px 0 0; max-height:82%; overflow-y:auto; box-shadow:0 -20px 40px -20px rgba(20,40,30,.4); }
.sheethandle{ width:38px; height:4px; background:var(--line); border-radius:2px; margin:10px auto 4px; }
.closebtn{ position:absolute; top:10px; right:10px; width:30px; height:30px; border-radius:50%; background:rgba(255,255,255,.85); display:flex; align-items:center; justify-content:center; }
.sheetbody{ padding:14px 18px 22px; }
.weightrow{ display:flex; gap:8px; margin:12px 0; }
.weightchip{ padding:7px 13px; border-radius:10px; border:1px solid var(--line); font-size:12.5px; font-weight:500; }
.weightactive{ background:var(--primary); border-color:var(--primary); color:#fff; box-shadow:0 6px 14px -8px rgba(13,122,74,.5); }
.infolist{ display:flex; flex-direction:column; gap:9px; margin:8px 0 12px; }
.inforow{ display:flex; align-items:center; gap:9px; font-size:12.5px; color:var(--ink-soft); }
.inforow svg{ color:var(--primary); flex-shrink:0; }
.badgerow{ display:flex; gap:8px; margin-bottom:16px; }
.badge{ display:flex; align-items:center; gap:5px; font-size:10.5px; font-weight:600; color:var(--primary-dark); background:var(--accent-light); padding:5px 9px; border-radius:8px; font-family:'Inter',sans-serif; cursor:pointer; }
.adminlink{ display:flex; align-items:center; justify-content:center; gap:6px; width:100%; background:none; border:1px dashed var(--line); color:var(--ink-soft); font-size:11px; font-weight:600; padding:10px; border-radius:12px; cursor:pointer; font-family:'Inter',sans-serif; }

.primarybtn{ width:100%; background:var(--primary); color:#fff; border:none; border-radius:14px; padding:14px; font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:14px; cursor:pointer; box-shadow:var(--shadow-btn); transition:transform .12s ease, box-shadow .12s ease; letter-spacing:.01em; }
.primarybtn:active{ transform:scale(.98); box-shadow:0 4px 10px -6px rgba(13,122,74,.5); }
.primarybtn:disabled{ opacity:.4; cursor:not-allowed; box-shadow:none; }
.packsubhint{ display:flex; align-items:center; gap:5px; font-size:10.5px; color:var(--primary-dark); font-weight:600; margin-top:4px; }
.packbadge{ font-size:9px; font-weight:700; letter-spacing:.03em; color:#fff; background:var(--secondary); padding:2px 7px; border-radius:6px; text-transform:uppercase; }
.packbadgeseasonal{ background:#B45309; }
.comparenote{ font-size:10.5px; color:var(--primary-dark); background:var(--accent-light); padding:5px 8px; border-radius:8px; margin-top:5px; display:inline-block; }
.savingsnote{ font-size:11.5px; color:var(--primary-dark); background:var(--accent-light); border-radius:10px; padding:9px 11px; margin-bottom:12px; line-height:1.4; }
.swaplist{ display:flex; flex-direction:column; gap:8px; margin-bottom:6px; }
.swaprow{ display:flex; align-items:center; gap:9px; border:1.5px solid var(--line); border-radius:12px; padding:10px 11px; background:var(--surface); cursor:pointer; font-size:12.5px; color:var(--ink); font-family:'Inter',sans-serif; text-align:left; }
.swaprowactive{ border-color:var(--primary); background:var(--accent-light); }

.subintro{ color:var(--ink-soft); font-size:13px; margin:2px 0 16px; }
.subsection{ margin-bottom:16px; }
.sublabel{ font-size:10.5px; font-weight:700; letter-spacing:.07em; color:var(--ink-soft); margin-bottom:8px; }
.subrow{ display:flex; gap:8px; flex-wrap:wrap; }
.pill{ display:flex; align-items:center; gap:5px; padding:9px 14px; border-radius:20px; border:1px solid var(--line); background:var(--surface); font-size:12.5px; font-weight:500; color:var(--ink); cursor:pointer; transition:transform .12s ease, box-shadow .12s ease; }
.pill:active{ transform:scale(.96); }
.pillactive{ background:var(--secondary); border-color:var(--secondary); color:#fff; box-shadow:0 6px 14px -8px rgba(255,138,0,.55); }
.recommend{ border:1.5px dashed var(--line); border-radius:16px; padding:16px; margin-top:6px; transition:.2s; }
.recommendready{ border-color:var(--primary); border-style:solid; background:var(--accent-light); box-shadow:var(--shadow-sm); }
.recommendhead{ display:flex; align-items:center; gap:7px; font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:13.5px; color:var(--primary-dark); margin-bottom:8px; }
.recommendtext{ font-size:13px; color:var(--ink); font-family:'JetBrains Mono',monospace; }
.muted{ color:var(--ink-soft); }
.small{ font-size:11.5px; }

.emptycart{ display:flex; flex-direction:column; align-items:center; gap:10px; padding:60px 0; color:var(--ink); font-weight:600; font-size:14px; }
.emptycarticon{ width:64px; height:64px; border-radius:50%; background:var(--accent-light); display:flex; align-items:center; justify-content:center; }
.cartline{ display:flex; gap:11px; align-items:center; padding:12px 0; border-bottom:1px solid var(--line); }
.cartlineimg{ width:52px; height:52px; border-radius:12px; flex-shrink:0; box-shadow:var(--shadow-sm); }
.cartlinebody{ flex:1; }
.cartlinename{ font-size:13px; font-weight:600; color:var(--ink); }
.qtystepper{ display:flex; align-items:center; gap:9px; background:var(--accent-light); border-radius:10px; padding:5px 8px; }
.qtystepper button{ width:20px; height:20px; display:flex; align-items:center; justify-content:center; color:var(--primary-dark); transition:transform .1s ease; }
.qtystepper button:active{ transform:scale(.85); }
.qtystepper span{ font-family:'JetBrains Mono',monospace; font-weight:600; font-size:12.5px; min-width:12px; text-align:center; }

.coupon{ display:flex; align-items:center; gap:9px; padding:12px 2px; border-bottom:1px solid var(--line); font-size:13px; color:var(--ink); background:none; border-left:none; border-right:none; border-top:none; cursor:pointer; text-align:left; font-family:'Inter',sans-serif; }
.coupon svg:first-child{ color:var(--primary); }
.coupon svg:last-child{ margin-left:auto; color:var(--ink-soft); }
.summary{ margin:14px 0; }
.summaryrow{ display:flex; justify-content:space-between; font-size:12.5px; color:var(--ink-soft); padding:4px 0; }
.summarytotal{ color:var(--ink); font-weight:700; font-size:14.5px; border-top:1px solid var(--line); margin-top:6px; padding-top:10px; }
.freetag{ color:var(--primary); font-weight:700; }

.maplaceholder{ height:160px; border-radius:18px; background:linear-gradient(135deg,#E4F3EA,#F7F8F5); position:relative; overflow:hidden; margin:8px 0 14px; border:1px solid var(--line); box-shadow:var(--shadow-sm); }
.route{ position:absolute; left:20px; right:20px; top:50%; height:2px; background:repeating-linear-gradient(90deg,var(--primary) 0 8px,transparent 8px 14px); }
.truckdot{ position:absolute; left:60%; top:50%; transform:translate(-50%,-50%); width:26px; height:26px; border-radius:50%; background:var(--secondary); display:flex; align-items:center; justify-content:center; box-shadow:0 4px 10px rgba(255,138,0,.4); }
.mapstamp{ position:absolute; bottom:8px; right:8px; }

.driver{ display:flex; align-items:center; gap:10px; background:var(--surface); border:1px solid var(--line); border-radius:16px; padding:12px; margin-bottom:12px; box-shadow:var(--shadow-sm); }
.driveravatar{ width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg,#0D7A4A,#0A5F3A); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:12px; font-family:'Space Grotesk',sans-serif; }

.otpcard{ display:flex; justify-content:space-between; align-items:center; background:var(--accent-light); border-radius:14px; padding:12px 15px; margin-bottom:16px; font-size:12.5px; font-weight:600; color:var(--primary-dark); }
.batchcard{ background:linear-gradient(135deg,#0F4A2E,#0D7A4A); border-radius:16px; padding:15px; margin-bottom:16px; box-shadow:0 14px 26px -14px rgba(13,90,58,.6); }
.batchhead{ display:flex; align-items:center; gap:12px; margin-bottom:12px; }
.batchdetails{ background:rgba(255,255,255,.1); border-radius:12px; padding:10px 12px; }
.batchrow{ display:flex; justify-content:space-between; font-size:11.5px; color:#CFE6D9; padding:4px 0; }
.batchval{ font-family:'JetBrains Mono',monospace; font-weight:600; color:#fff; }
.otpvalue{ font-family:'JetBrains Mono',monospace; font-size:15px; letter-spacing:.15em; }

.stepper{ display:flex; flex-direction:column; padding:2px 0; }
.step{ display:flex; align-items:center; gap:12px; position:relative; padding:0 0 22px; text-align:left; }
.stepdot{ width:22px; height:22px; border-radius:50%; border:2px solid var(--line); display:flex; align-items:center; justify-content:center; background:#fff; color:#fff; flex-shrink:0; z-index:1; transition:.2s; }
.stepdone{ background:var(--primary); border-color:var(--primary); box-shadow:0 0 0 4px var(--accent-light); }
.steplabel{ font-size:13px; color:var(--ink-soft); font-weight:500; }
.steplabeldone{ color:var(--ink); font-weight:600; }
.stepline{ position:absolute; left:10.5px; top:22px; width:2px; height:22px; background:var(--line); }

.tabbar{ display:flex; border-top:1px solid var(--line); background:var(--surface); padding:8px 6px 14px; box-shadow:0 -10px 20px -18px rgba(20,40,30,.5); position:relative; z-index:2; }
.tabbtn{ flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; font-size:10px; color:var(--ink-soft); font-weight:500; transition:color .15s ease; }
.tabbtn.active{ color:var(--primary); font-weight:700; }
.tabicon{ position:relative; width:34px; height:26px; display:flex; align-items:center; justify-content:center; border-radius:10px; transition:background .15s ease; }
.tabbtn.active .tabicon{ background:var(--accent-light); }
.dot{ position:absolute; top:-6px; right:-9px; background:var(--secondary); color:#fff; font-size:9px; font-weight:700; min-width:15px; height:15px; border-radius:8px; display:flex; align-items:center; justify-content:center; padding:0 3px; font-family:'JetBrains Mono',monospace; }

.packlist{ display:flex; flex-direction:column; gap:10px; }
.packcard{ display:flex; align-items:center; gap:12px; background:var(--surface); border:1px solid var(--line); border-radius:16px; padding:12px; text-align:left; box-shadow:var(--shadow-sm); transition:transform .12s ease; }
.packcard:active{ transform:scale(.98); }
.personalisecard{ background:linear-gradient(135deg,#0F4A2E,#0D7A4A); border:none; margin-bottom:2px; box-shadow:0 14px 26px -14px rgba(13,90,58,.6); }
.packicon{ width:44px; height:44px; border-radius:12px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.packbody{ flex:1; }
.packprice{ font-family:'JetBrains Mono',monospace; font-weight:600; font-size:13.5px; color:var(--ink); }
.nutrigrid{ display:grid; grid-template-columns:repeat(4,1fr); gap:8px; background:var(--accent-light); border-radius:12px; padding:12px; }
.nutriitem{ display:flex; flex-direction:column; align-items:center; gap:2px; }
.nutrival{ font-family:'JetBrains Mono',monospace; font-weight:700; font-size:13.5px; color:var(--primary-dark); }
.nutrilabel{ font-size:9.5px; color:var(--ink-soft); }

.ring{ position:relative; flex-shrink:0; }
.ringcenter{ position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; }
.ringvalue{ font-family:'JetBrains Mono',monospace; font-weight:700; font-size:14px; color:var(--ink); }
.ringlabel{ font-size:9px; color:var(--ink-soft); }

.profilehead{ display:flex; align-items:center; gap:12px; }
.trackercard{ display:flex; align-items:center; gap:16px; background:var(--surface); border:1px solid var(--line); border-radius:16px; padding:14px; margin-bottom:12px; }
.trackerstats{ display:flex; flex-direction:column; gap:8px; }
.trackerstat{ display:flex; align-items:center; gap:6px; }
.trackerval{ font-family:'JetBrains Mono',monospace; font-weight:700; font-size:13px; color:var(--ink); margin-right:4px; }

.dashrow{ display:flex; gap:10px; margin-bottom:12px; }
.dashcard{ flex:1; background:var(--surface); border:1px solid var(--line); border-radius:14px; padding:12px; box-shadow:var(--shadow-sm); }
.dashlabel{ display:flex; align-items:center; gap:6px; font-size:11px; color:var(--ink-soft); font-weight:600; margin-bottom:6px; }
.dashlabel svg{ color:var(--primary); }
.dashvalue{ font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:18px; color:var(--ink); margin-bottom:6px; }
.minibtn{ font-size:11px; font-weight:600; color:var(--primary-dark); background:var(--accent-light); border:none; border-radius:8px; padding:6px 10px; }
.minibtndone{ background:var(--line); color:var(--ink-soft); }

.tierbar{ display:flex; gap:4px; margin-bottom:14px; }
.tiersegment{ flex:1; text-align:center; font-size:10px; font-weight:700; letter-spacing:.03em; color:var(--ink-soft); background:var(--line); border-radius:8px; padding:7px 2px; }
.tierdone{ background:var(--secondary); color:#fff; }

.streakcard{ display:flex; align-items:center; justify-content:space-between; background:var(--surface); border:1px solid var(--line); border-radius:14px; padding:12px; margin-bottom:2px; box-shadow:var(--shadow-sm); }
.streakleft{ display:flex; align-items:center; gap:10px; }

.badgechip{ display:flex; align-items:center; gap:5px; font-size:10.5px; font-weight:600; color:var(--primary-dark); background:var(--accent-light); padding:6px 10px; border-radius:9px; }
.badgelocked{ color:var(--ink-soft); background:var(--bg); border:1px dashed var(--line); }

.subcard{ border:1px solid var(--line); border-radius:14px; padding:12px 12px 10px; margin-bottom:10px; box-shadow:var(--shadow-sm); }
.editrow{ display:flex; align-items:center; justify-content:space-between; background:var(--bg); border-radius:10px; padding:8px 10px; margin-top:4px; }

.calnav{ display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; }
.calgrid{ display:grid; grid-template-columns:repeat(7,1fr); gap:4px; }
.callabel{ text-align:center; font-size:10px; font-weight:600; color:var(--ink-soft); padding-bottom:4px; }
.calcell{ aspect-ratio:1; border:none; border-radius:10px; background:transparent; color:var(--ink-soft); font-size:12px; font-family:'JetBrains Mono',monospace; display:flex; align-items:center; justify-content:center; }
.calcellempty{ background:none; }
.caldelivery{ background:var(--accent-light); color:var(--ink); font-weight:600; cursor:pointer; }
.calskipped{ background:#FDF0DA; color:#B45309; text-decoration:line-through; }
.caltoday{ box-shadow:inset 0 0 0 1.5px var(--primary); }
.calcell:disabled{ opacity:.35; }
.calendarlegend{ display:flex; gap:16px; margin-top:10px; font-size:10.5px; color:var(--ink-soft); }
.legenddot{ display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:5px; vertical-align:-1px; }
.legenddotdelivery{ background:var(--primary); }
.legenddotskipped{ background:#B45309; }

.agendarow{ display:flex; align-items:center; justify-content:space-between; padding:9px 0; border-bottom:1px solid var(--line); }

.reminderrow{ display:flex; align-items:center; justify-content:space-between; width:100%; background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:11px 12px; text-align:left; cursor:pointer; margin-bottom:14px; font-family:'Inter',sans-serif; box-shadow:var(--shadow-sm); }
.toggle{ width:36px; height:20px; border-radius:10px; background:var(--line); position:relative; display:inline-block; flex-shrink:0; transition:background .15s ease; }
.toggleon{ background:var(--primary); }
.toggleknob{ position:absolute; top:2px; left:2px; width:16px; height:16px; border-radius:50%; background:#fff; transition:transform .15s ease; }
.toggle.toggleon .toggleknob{ transform:translateX(16px); }
.badgepaused{ color:#B45309; background:#FDF0DA; }
.membercard{ display:flex; align-items:center; justify-content:space-between; background:linear-gradient(135deg,#0F4A2E,#0D7A4A); border-radius:16px; padding:15px; margin-bottom:14px; box-shadow:0 14px 26px -14px rgba(13,90,58,.6); }

.linklist{ display:flex; flex-direction:column; }
.linkrow{ display:flex; align-items:center; gap:11px; padding:12px 2px; border-bottom:1px solid var(--line); font-size:13px; color:var(--ink); text-align:left; }
.linkrow svg:first-child{ color:var(--primary); }
.linkrow svg:last-child{ margin-left:auto; color:var(--ink-soft); }

.obscreen{ position:absolute; inset:0; background:var(--bg); z-index:30; display:flex; flex-direction:column; }
.obheader{ padding:14px 18px 10px; flex-shrink:0; }
.obtoprow{ display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; }
.obprogresstrack{ height:5px; background:var(--line); border-radius:3px; overflow:hidden; }
.obprogressfill{ height:100%; background:linear-gradient(90deg,var(--primary),var(--secondary)); border-radius:3px; transition:width .3s ease; }
.obbody{ flex:1; overflow-y:auto; padding:6px 18px 110px; }
.obtitle{ font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:20px; color:var(--ink); margin:10px 0 4px; line-height:1.25; }
.obsubtitle{ font-size:13px; color:var(--ink-soft); margin-bottom:18px; }
.obgrid{ display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.obcard{ display:flex; align-items:center; gap:9px; border:1.5px solid var(--line); border-radius:16px; padding:11px; background:var(--surface); cursor:pointer; min-height:48px; text-align:left; font-family:'Inter',sans-serif; transition:transform .12s ease, box-shadow .12s ease, border-color .12s ease; box-shadow:var(--shadow-sm); }
.obcard:active{ transform:scale(.97); }
.obcardactive{ border-color:var(--primary); background:var(--accent-light); box-shadow:0 6px 14px -10px rgba(13,122,74,.4); }
.obcardicon{ width:32px; height:32px; border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.obcardlabel{ font-size:12.5px; font-weight:600; color:var(--ink); flex:1; }
.obcheck{ width:19px; height:19px; border-radius:6px; border:1.5px solid var(--line); display:flex; align-items:center; justify-content:center; flex-shrink:0; color:#fff; }
.obcheckactive{ background:var(--primary); border-color:var(--primary); }
.obradiolist{ display:flex; flex-direction:column; gap:10px; }
.obradiocard{ display:flex; align-items:center; gap:12px; border:1.5px solid var(--line); border-radius:18px; padding:13px 14px; background:var(--surface); cursor:pointer; min-height:48px; width:100%; text-align:left; font-family:'Inter',sans-serif; box-shadow:var(--shadow-sm); transition:transform .12s ease, box-shadow .12s ease, border-color .12s ease; }
.obradiocard:active{ transform:scale(.98); }
.obradiocardactive{ border-color:var(--primary); background:var(--accent-light); box-shadow:0 6px 14px -10px rgba(13,122,74,.4); }
.obfreqrow{ display:flex; align-items:center; justify-content:space-between; border:1.5px solid var(--line); border-radius:16px; padding:15px 16px; background:var(--surface); cursor:pointer; width:100%; text-align:left; font-family:'Inter',sans-serif; box-shadow:var(--shadow-sm); transition:transform .12s ease, box-shadow .12s ease, border-color .12s ease; }
.obfreqrow:active{ transform:scale(.98); }
.obfreqrowactive{ border-color:var(--primary); background:var(--accent-light); box-shadow:0 6px 14px -10px rgba(13,122,74,.4); }
.obradiodot{ width:19px; height:19px; border-radius:50%; border:1.5px solid var(--line); flex-shrink:0; display:flex; align-items:center; justify-content:center; }
.obradiodotactive{ border-color:var(--primary); }
.obradiodotinner{ width:9px; height:9px; border-radius:50%; background:var(--primary); }
.obfooter{ position:absolute; left:0; right:0; bottom:0; padding:14px 18px 20px; background:linear-gradient(180deg, rgba(247,248,245,0), var(--bg) 35%); }
.obresultcard{ border:1px solid var(--line); border-radius:18px; padding:16px; background:var(--surface); box-shadow:var(--shadow-md); }
.contactcard{ margin-top:16px; padding-top:14px; border-top:1px dashed var(--line); }
.contactcard .inforow{ margin-bottom:7px; }

.forminput{ width:100%; border:1.5px solid var(--line); border-radius:12px; padding:12px 13px; font-size:13.5px; font-family:'Inter',sans-serif; color:var(--ink); background:var(--surface); margin-bottom:10px; outline:none; transition:border-color .12s ease; }
.forminput:focus{ border-color:var(--primary); }
.phoneinputrow{ display:flex; align-items:center; border:1.5px solid var(--line); border-radius:12px; padding:12px 13px; margin-bottom:4px; }
.phoneprefix{ font-size:13.5px; font-weight:600; color:var(--ink); padding-right:8px; border-right:1px solid var(--line); }
.otpinput{ text-align:center; font-family:'JetBrains Mono',monospace; font-size:24px; letter-spacing:.4em; padding:14px; }

.maplink{ display:flex; align-items:center; gap:5px; font-size:11px; font-weight:600; color:var(--primary-dark); background:none; border:none; padding:6px 4px 0 46px; cursor:pointer; }
.mappreview{ width:100%; height:140px; border-radius:14px; overflow:hidden; margin-top:8px; border:1px solid var(--line); }
.locbtn{ display:flex; align-items:center; justify-content:center; gap:7px; width:100%; background:var(--accent-light); color:var(--primary-dark); border:none; border-radius:12px; padding:12px; font-size:13px; font-weight:600; font-family:'Inter',sans-serif; cursor:pointer; margin-bottom:10px; }
.locbtn:disabled{ opacity:.6; }
`;