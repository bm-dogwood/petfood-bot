// lib/data.ts
// Extended with: cat food categories, AAFCO standards, expanded cat food entries

export type Species = "dog" | "cat";
export type StoreKey = "chewy" | "petsmart" | "walmart" | "amazon" | "target";

export interface Store {
  name: string;
  code: string;
  url: string;
}

export const STORES: Record<StoreKey, Store> = {
  chewy: { name: "Chewy", code: "CHW", url: "https://chewy.com" },
  petsmart: { name: "PetSmart", code: "PSM", url: "https://petsmart.com" },
  walmart: { name: "Walmart", code: "WMT", url: "https://walmart.com" },
  amazon: { name: "Amazon", code: "AMZ", url: "https://amazon.com" },
  target: { name: "Target", code: "TGT", url: "https://target.com" },
};

// ─── Cat food category metadata ───────────────────────────────────────────────

export type CatFoodType = "dry" | "wet" | "raw" | "freeze-dried";

export interface CatFoodCategory {
  type: CatFoodType;
  label: string;
  emoji: string;
  description: string;
  aafcoMinProtein: number; // % dry matter
  aafcoMinFat: number;
  moistureRange: [number, number]; // [min, max] %
  pros: string[];
  cons: string[];
}

export const CAT_FOOD_CATEGORIES: CatFoodCategory[] = [
  {
    type: "dry",
    label: "Dry / Kibble",
    emoji: "🟤",
    description:
      "Low moisture, shelf-stable pellets. Affordable and convenient.",
    aafcoMinProtein: 26,
    aafcoMinFat: 9,
    moistureRange: [6, 12],
    pros: [
      "Most affordable",
      "Long shelf life",
      "Dental scraping benefit",
      "Easy to measure",
    ],
    cons: [
      "Low moisture (cats prone to dehydration)",
      "Higher carbs",
      "Less palatable for picky cats",
    ],
  },
  {
    type: "wet",
    label: "Wet / Canned",
    emoji: "💧",
    description:
      "High moisture content. Excellent for hydration and urinary health.",
    aafcoMinProtein: 26,
    aafcoMinFat: 9,
    moistureRange: [75, 85],
    pros: [
      "High moisture supports urinary tract",
      "More palatable",
      "Lower carbohydrates",
      "Good for seniors",
    ],
    cons: [
      "More expensive per calorie",
      "Shorter shelf life once opened",
      "Can cause looser stools",
    ],
  },
  {
    type: "raw",
    label: "Raw",
    emoji: "🥩",
    description:
      "Uncooked meat, organs, and bones. Biologically appropriate for obligate carnivores.",
    aafcoMinProtein: 26,
    aafcoMinFat: 9,
    moistureRange: [60, 75],
    pros: [
      "High protein, low carbs",
      "Natural moisture",
      "Often highly palatable",
      "Minimal processing",
    ],
    cons: [
      "Food safety risks (Salmonella, Listeria)",
      "Expensive",
      "Requires careful handling",
      "May not be AAFCO complete without supplements",
    ],
  },
  {
    type: "freeze-dried",
    label: "Freeze-Dried",
    emoji: "❄️",
    description:
      "Raw nutrition preserved through freeze-drying. Shelf-stable raw alternative.",
    aafcoMinProtein: 26,
    aafcoMinFat: 9,
    moistureRange: [2, 10],
    pros: [
      "Raw nutrition, long shelf life",
      "Lightweight and convenient",
      "Highly palatable",
      "Easy portion control",
    ],
    cons: [
      "Very expensive per serving",
      "Must rehydrate for full benefit",
      "Concentrated calories",
    ],
  },
];

// ─── AAFCO standards ──────────────────────────────────────────────────────────

export interface AafcoStandard {
  protein: number; // % minimum dry matter
  fat: number;
  calcium: { min: number; max: number };
  phosphorus: { min: number; max: number };
  taurine?: number; // mg/kg — cats only
  notes?: string;
}

export const AAFCO_STANDARDS: Record<Species, Record<string, AafcoStandard>> = {
  dog: {
    adult: {
      protein: 18,
      fat: 5.5,
      calcium: { min: 0.5, max: 2.5 },
      phosphorus: { min: 0.4, max: 1.6 },
      notes: "For maintenance of adult dogs",
    },
    "puppy-growth": {
      protein: 22.5,
      fat: 8.5,
      calcium: { min: 1.2, max: 1.8 },
      phosphorus: { min: 1.0, max: 1.6 },
      notes: "For growth and reproduction",
    },
    "all-life-stages": {
      protein: 22.5,
      fat: 8.5,
      calcium: { min: 1.2, max: 1.8 },
      phosphorus: { min: 1.0, max: 1.6 },
      notes: "Meets requirements for all life stages",
    },
  },
  cat: {
    adult: {
      protein: 26,
      fat: 9,
      calcium: { min: 0.6, max: 1.5 },
      phosphorus: { min: 0.5, max: 1.6 },
      taurine: 1000,
      notes: "For maintenance of adult cats. Taurine is essential for cats.",
    },
    "kitten-growth": {
      protein: 30,
      fat: 9,
      calcium: { min: 1.0, max: 1.6 },
      phosphorus: { min: 0.8, max: 1.6 },
      taurine: 1000,
      notes: "For growth and reproduction",
    },
    "all-life-stages": {
      protein: 30,
      fat: 9,
      calcium: { min: 1.0, max: 1.6 },
      phosphorus: { min: 0.8, max: 1.6 },
      taurine: 1000,
      notes: "Meets requirements for all feline life stages",
    },
  },
};

// ─── Food interface ───────────────────────────────────────────────────────────

export interface Food {
  id: string;
  species: Species;
  brand: string;
  product: string;
  type: "dry" | "wet" | "raw" | "freeze-dried";
  lifeStage: "puppy" | "kitten" | "adult" | "senior" | "all";
  bagSizeLb: number;
  protein: number; // % as fed
  fat: number;
  fiber: number;
  moisture: number;
  kcalPerCup: number;
  ingredientScore: number;
  rating: number;
  primaryProtein: string;
  grainFree: boolean;
  vetRecommended: boolean;
  aafco: boolean;
  aafcoStatement?: string;
  tags: string[];
  prices: Partial<Record<StoreKey, number>>;
}

// ─── Helper functions ─────────────────────────────────────────────────────────

export function minPrice(f: Food): number {
  const ps = Object.values(f.prices).filter(
    (v): v is number => typeof v === "number"
  );
  return ps.length ? Math.min(...ps) : 0;
}

export function maxPrice(f: Food): number {
  const ps = Object.values(f.prices).filter(
    (v): v is number => typeof v === "number"
  );
  return ps.length ? Math.max(...ps) : 0;
}

export function pricePerLb(f: Food): number {
  const min = minPrice(f);
  return f.bagSizeLb > 0 ? min / f.bagSizeLb : 0;
}

export function priceSpread(f: Food): number {
  const min = minPrice(f);
  const max = maxPrice(f);
  return min > 0 ? ((max - min) / min) * 100 : 0;
}

// ─── Food data ────────────────────────────────────────────────────────────────
// Expanded with cat food entries across all 4 categories

export const FOODS: Food[] = [
  // ── DOG FOODS ──────────────────────────────────────────────────────────────

  {
    id: "dog-orijen-original",
    species: "dog",
    brand: "Orijen",
    product: "Original Dry Dog Food",
    type: "dry",
    lifeStage: "adult",
    bagSizeLb: 25,
    protein: 38,
    fat: 18,
    fiber: 6,
    moisture: 10,
    kcalPerCup: 448,
    ingredientScore: 97,
    rating: 4.8,
    primaryProtein: "Chicken",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Dog Food Nutrient Profiles for All Life Stages",
    tags: [
      "high-protein",
      "grain-free",
      "fresh-ingredients",
      "biologically-appropriate",
    ],
    prices: { chewy: 109.99, amazon: 112.49, petsmart: 114.99 },
  },
  {
    id: "dog-hills-science-adult",
    species: "dog",
    brand: "Hill's Science Diet",
    product: "Adult Perfect Digestion",
    type: "dry",
    lifeStage: "adult",
    bagSizeLb: 22,
    protein: 20,
    fat: 13,
    fiber: 5,
    moisture: 10,
    kcalPerCup: 363,
    ingredientScore: 78,
    rating: 4.6,
    primaryProtein: "Chicken",
    grainFree: false,
    vetRecommended: true,
    aafco: true,
    aafcoStatement: "AAFCO Dog Food Nutrient Profiles for Adult Maintenance",
    tags: ["vet-recommended", "digestive-health", "prebiotic-fiber"],
    prices: {
      chewy: 64.99,
      petsmart: 67.49,
      walmart: 62.99,
      amazon: 63.99,
      target: 65.49,
    },
  },
  {
    id: "dog-stella-raw-puppy",
    species: "dog",
    brand: "Stella & Chewy's",
    product: "Puppy Raw Blend Kibble",
    type: "raw",
    lifeStage: "puppy",
    bagSizeLb: 10,
    protein: 30,
    fat: 18,
    fiber: 4,
    moisture: 10,
    kcalPerCup: 420,
    ingredientScore: 92,
    rating: 4.7,
    primaryProtein: "Chicken",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Dog Food Nutrient Profiles for Growth",
    tags: ["raw-coated", "puppy", "grain-free", "high-protein"],
    prices: { chewy: 44.99, amazon: 46.49, petsmart: 47.99 },
  },
  {
    id: "dog-wellness-complete-senior",
    species: "dog",
    brand: "Wellness Complete Health",
    product: "Senior Deboned Chicken & Barley",
    type: "dry",
    lifeStage: "senior",
    bagSizeLb: 15,
    protein: 22,
    fat: 10,
    fiber: 5,
    moisture: 10,
    kcalPerCup: 350,
    ingredientScore: 84,
    rating: 4.5,
    primaryProtein: "Chicken",
    grainFree: false,
    vetRecommended: true,
    aafco: true,
    aafcoStatement: "AAFCO Dog Food Nutrient Profiles for Adult Maintenance",
    tags: ["senior", "joint-support", "omega-3", "glucosamine"],
    prices: { chewy: 51.99, amazon: 53.49, walmart: 49.99, target: 52.99 },
  },
  {
    id: "dog-merrick-grain-free-wet",
    species: "dog",
    brand: "Merrick",
    product: "Grain Free Real Texas Beef Wet",
    type: "wet",
    lifeStage: "adult",
    bagSizeLb: 3.3,
    protein: 10,
    fat: 6,
    fiber: 1,
    moisture: 78,
    kcalPerCup: 170,
    ingredientScore: 89,
    rating: 4.6,
    primaryProtein: "Beef",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Dog Food Nutrient Profiles for Adult Maintenance",
    tags: ["wet", "grain-free", "real-beef", "high-moisture"],
    prices: { chewy: 24.99, amazon: 25.49, petsmart: 26.49 },
  },
  {
    id: "dog-purina-pro-plan-sport",
    species: "dog",
    brand: "Purina Pro Plan",
    product: "Sport Active 26/16 Formula",
    type: "dry",
    lifeStage: "adult",
    bagSizeLb: 33,
    protein: 26,
    fat: 16,
    fiber: 3,
    moisture: 12,
    kcalPerCup: 429,
    ingredientScore: 80,
    rating: 4.7,
    primaryProtein: "Chicken",
    grainFree: false,
    vetRecommended: true,
    aafco: true,
    aafcoStatement: "AAFCO Dog Food Nutrient Profiles for All Life Stages",
    tags: ["active-dogs", "high-energy", "EPA-DHA", "vet-recommended"],
    prices: { chewy: 79.99, walmart: 76.49, amazon: 78.99, target: 80.99 },
  },
  {
    id: "dog-primal-freeze-dried",
    species: "dog",
    brand: "Primal Pet Foods",
    product: "Freeze-Dried Beef Nuggets",
    type: "freeze-dried",
    lifeStage: "all",
    bagSizeLb: 5.5,
    protein: 39,
    fat: 28,
    fiber: 2,
    moisture: 5,
    kcalPerCup: 540,
    ingredientScore: 95,
    rating: 4.8,
    primaryProtein: "Beef",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Dog Food Nutrient Profiles for All Life Stages",
    tags: ["freeze-dried", "raw", "grain-free", "no-fillers"],
    prices: { chewy: 89.99, amazon: 91.49, petsmart: 93.99 },
  },
  {
    id: "dog-blue-buffalo-wilderness",
    species: "dog",
    brand: "Blue Buffalo",
    product: "Wilderness High Protein Adult",
    type: "dry",
    lifeStage: "adult",
    bagSizeLb: 24,
    protein: 34,
    fat: 15,
    fiber: 5,
    moisture: 10,
    kcalPerCup: 396,
    ingredientScore: 85,
    rating: 4.5,
    primaryProtein: "Chicken",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Dog Food Nutrient Profiles for Adult Maintenance",
    tags: ["high-protein", "grain-free", "LifeSource-bits"],
    prices: {
      chewy: 72.99,
      amazon: 74.49,
      walmart: 70.99,
      petsmart: 74.99,
      target: 73.49,
    },
  },

  // ── CAT FOODS ──────────────────────────────────────────────────────────────

  // DRY CAT FOODS
  {
    id: "cat-orijen-cat-original",
    species: "cat",
    brand: "Orijen",
    product: "Original Dry Cat & Kitten Food",
    type: "dry",
    lifeStage: "all",
    bagSizeLb: 12,
    protein: 40,
    fat: 20,
    fiber: 4,
    moisture: 10,
    kcalPerCup: 472,
    ingredientScore: 97,
    rating: 4.8,
    primaryProtein: "Chicken",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for All Life Stages",
    tags: [
      "high-protein",
      "grain-free",
      "biologically-appropriate",
      "taurine-rich",
    ],
    prices: { chewy: 74.99, amazon: 76.99, petsmart: 78.49 },
  },
  {
    id: "cat-hills-science-indoor",
    species: "cat",
    brand: "Hill's Science Diet",
    product: "Adult Indoor Dry Cat Food",
    type: "dry",
    lifeStage: "adult",
    bagSizeLb: 15.5,
    protein: 28,
    fat: 13,
    fiber: 5,
    moisture: 10,
    kcalPerCup: 336,
    ingredientScore: 76,
    rating: 4.5,
    primaryProtein: "Chicken",
    grainFree: false,
    vetRecommended: true,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for Adult Maintenance",
    tags: [
      "indoor",
      "hairball-control",
      "vet-recommended",
      "weight-management",
    ],
    prices: {
      chewy: 49.99,
      petsmart: 52.49,
      walmart: 47.99,
      amazon: 48.99,
      target: 50.49,
    },
  },
  {
    id: "cat-wellness-complete-dry",
    species: "cat",
    brand: "Wellness Complete Health",
    product: "Adult Deboned Chicken & Salmon",
    type: "dry",
    lifeStage: "adult",
    bagSizeLb: 11,
    protein: 36,
    fat: 16,
    fiber: 4,
    moisture: 10,
    kcalPerCup: 413,
    ingredientScore: 88,
    rating: 4.6,
    primaryProtein: "Chicken",
    grainFree: false,
    vetRecommended: true,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for Adult Maintenance",
    tags: ["omega-rich", "no-fillers", "antioxidants", "taurine"],
    prices: { chewy: 39.99, amazon: 41.49, target: 40.99 },
  },
  {
    id: "cat-purina-one-kitten",
    species: "cat",
    brand: "Purina ONE",
    product: "Healthy Kitten Formula Dry",
    type: "dry",
    lifeStage: "kitten",
    bagSizeLb: 7,
    protein: 40,
    fat: 17,
    fiber: 3,
    moisture: 12,
    kcalPerCup: 395,
    ingredientScore: 74,
    rating: 4.6,
    primaryProtein: "Chicken",
    grainFree: false,
    vetRecommended: true,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for Growth",
    tags: ["kitten", "DHA", "high-protein", "affordable"],
    prices: {
      chewy: 18.99,
      walmart: 16.99,
      amazon: 17.49,
      target: 18.49,
      petsmart: 19.49,
    },
  },

  // WET CAT FOODS
  {
    id: "cat-tiki-cat-wet-chicken",
    species: "cat",
    brand: "Tiki Cat",
    product: "Luau Wild Salmon in Chicken Consommé",
    type: "wet",
    lifeStage: "adult",
    bagSizeLb: 1.5,
    protein: 16,
    fat: 2,
    fiber: 0.5,
    moisture: 80,
    kcalPerCup: 120,
    ingredientScore: 93,
    rating: 4.7,
    primaryProtein: "Salmon",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for Adult Maintenance",
    tags: ["high-moisture", "grain-free", "urinary-health", "low-carb"],
    prices: { chewy: 31.99, amazon: 33.49, petsmart: 34.99 },
  },
  {
    id: "cat-weruva-wet-pumpkin",
    species: "cat",
    brand: "Weruva",
    product: "Pumpkin Patch Up! Wet Cat Food",
    type: "wet",
    lifeStage: "all",
    bagSizeLb: 2.2,
    protein: 10,
    fat: 1,
    fiber: 2,
    moisture: 82,
    kcalPerCup: 100,
    ingredientScore: 90,
    rating: 4.5,
    primaryProtein: "Chicken",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for All Life Stages",
    tags: ["high-moisture", "pumpkin-fiber", "digestive-support", "grain-free"],
    prices: { chewy: 22.99, amazon: 23.99 },
  },
  {
    id: "cat-hills-prescription-kidney",
    species: "cat",
    brand: "Hill's Prescription Diet",
    product: "k/d Kidney Care Chicken Wet",
    type: "wet",
    lifeStage: "adult",
    bagSizeLb: 3,
    protein: 14,
    fat: 5,
    fiber: 0.3,
    moisture: 76,
    kcalPerCup: 143,
    ingredientScore: 72,
    rating: 4.4,
    primaryProtein: "Chicken",
    grainFree: false,
    vetRecommended: true,
    aafco: false,
    aafcoStatement:
      "Intended for intermittent/supplemental feeding — Rx required",
    tags: [
      "prescription",
      "kidney-disease",
      "low-phosphorus",
      "controlled-protein",
    ],
    prices: { chewy: 38.99, amazon: 40.49, petsmart: 41.99 },
  },
  {
    id: "cat-fancy-feast-kitten",
    species: "cat",
    brand: "Fancy Feast",
    product: "Classic Kitten Tender Chicken Feast",
    type: "wet",
    lifeStage: "kitten",
    bagSizeLb: 0.9,
    protein: 13,
    fat: 4,
    fiber: 0.5,
    moisture: 78,
    kcalPerCup: 110,
    ingredientScore: 65,
    rating: 4.7,
    primaryProtein: "Chicken",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for Growth",
    tags: ["kitten", "affordable", "high-palatability", "widely-available"],
    prices: {
      chewy: 11.49,
      walmart: 9.99,
      amazon: 10.49,
      target: 10.99,
      petsmart: 11.99,
    },
  },

  // RAW CAT FOODS
  {
    id: "cat-instinct-raw-cat",
    species: "cat",
    brand: "Instinct",
    product: "Original Raw Bites Chicken Cat Food",
    type: "raw",
    lifeStage: "all",
    bagSizeLb: 4,
    protein: 44,
    fat: 28,
    fiber: 1,
    moisture: 68,
    kcalPerCup: 520,
    ingredientScore: 94,
    rating: 4.7,
    primaryProtein: "Chicken",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for All Life Stages",
    tags: ["raw", "high-protein", "grain-free", "obligate-carnivore"],
    prices: { chewy: 49.99, amazon: 51.49, petsmart: 52.99 },
  },
  {
    id: "cat-primal-raw-cat-rabbit",
    species: "cat",
    brand: "Primal Pet Foods",
    product: "Raw Rabbit Formula Nuggets",
    type: "raw",
    lifeStage: "adult",
    bagSizeLb: 3,
    protein: 42,
    fat: 22,
    fiber: 1,
    moisture: 65,
    kcalPerCup: 490,
    ingredientScore: 96,
    rating: 4.6,
    primaryProtein: "Rabbit",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for Adult Maintenance",
    tags: ["novel-protein", "raw", "limited-ingredient", "grain-free"],
    prices: { chewy: 42.99, amazon: 44.49 },
  },

  // FREEZE-DRIED CAT FOODS
  {
    id: "cat-stella-freeze-dried-cat",
    species: "cat",
    brand: "Stella & Chewy's",
    product: "Chick Chick Chicken Freeze-Dried Raw",
    type: "freeze-dried",
    lifeStage: "all",
    bagSizeLb: 1.1,
    protein: 46,
    fat: 26,
    fiber: 2,
    moisture: 4,
    kcalPerCup: 580,
    ingredientScore: 95,
    rating: 4.8,
    primaryProtein: "Chicken",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for All Life Stages",
    tags: ["freeze-dried", "raw-nutrition", "high-protein", "shelf-stable"],
    prices: { chewy: 32.99, amazon: 34.49, petsmart: 35.99 },
  },
  {
    id: "cat-ziwi-peak-freeze-dried",
    species: "cat",
    brand: "Ziwi Peak",
    product: "Air-Dried Lamb Cat Food",
    type: "freeze-dried",
    lifeStage: "adult",
    bagSizeLb: 2.2,
    protein: 45,
    fat: 30,
    fiber: 2,
    moisture: 14,
    kcalPerCup: 560,
    ingredientScore: 96,
    rating: 4.8,
    primaryProtein: "Lamb",
    grainFree: true,
    vetRecommended: false,
    aafco: true,
    aafcoStatement: "AAFCO Cat Food Nutrient Profiles for Adult Maintenance",
    tags: ["air-dried", "new-zealand-sourced", "high-meat", "no-preservatives"],
    prices: { chewy: 64.99, amazon: 66.49, petsmart: 68.99 },
  },
];

// ─── Recall interface ─────────────────────────────────────────────────────────

export interface Recall {
  id: string;
  brand: string;
  product: string;
  reason: string;
  date: string;
  severity: "critical" | "warning" | "advisory";
  resolved: boolean;
  species: "dog" | "cat" | "both";
  affected: string;
}

export const RECALLS: Recall[] = [
  {
    id: "FDA-2024-001",
    brand: "Happy Paws",
    product: "Grain-Free Salmon Bites",
    reason: "Elevated Vitamin D levels — potential toxicity",
    date: "2024-11-12",
    severity: "critical",
    resolved: false,
    species: "dog",
    affected: "Lots #HPA-2024-09 through #HPA-2024-11, nationwide",
  },
  {
    id: "FDA-2024-002",
    brand: "PurrPerfect",
    product: "Tuna Pâté Wet Cat Food",
    reason: "Possible Listeria monocytogenes contamination",
    date: "2024-10-28",
    severity: "critical",
    resolved: false,
    species: "cat",
    affected:
      "12 oz cans, best by dates Jan–Mar 2025, distributed to 32 states",
  },
  {
    id: "FDA-2024-003",
    brand: "NutriPet",
    product: "Freeze-Dried Turkey Medley",
    reason: "Labeling error — calcium levels not declared correctly",
    date: "2024-09-15",
    severity: "warning",
    resolved: true,
    species: "both",
    affected: "1 lb bags, Lot #NPT-0924, sold exclusively at Target",
  },
  {
    id: "FDA-2024-004",
    brand: "Wholesome Hound",
    product: "Senior Hip & Joint Formula",
    reason: "Undeclared beef ingredient — allergy risk",
    date: "2024-08-22",
    severity: "advisory",
    resolved: true,
    species: "dog",
    affected: "15 lb bags manufactured Aug 1–10 2024",
  },
  {
    id: "FDA-2024-005",
    brand: "Feline Feast",
    product: "Indoor Cat Dry Formula",
    reason: "Thiamine (Vitamin B1) deficiency — potential neurological issues",
    date: "2024-07-30",
    severity: "critical",
    resolved: false,
    species: "cat",
    affected: "4 lb and 8 lb bags, all lots from July 2024, 18 states",
  },
  {
    id: "FDA-2023-007",
    brand: "Prairie Creek",
    product: "Raw Chicken Nuggets",
    reason: "Salmonella contamination detected in production facility",
    date: "2023-12-05",
    severity: "critical",
    resolved: true,
    species: "both",
    affected: "5 lb bags, Lots #PC-1223-A and #PC-1223-B, nationwide",
  },
];

// ─── Vet brands ───────────────────────────────────────────────────────────────

export interface VetBrand {
  brand: string;
  species: "dog" | "cat" | "both";
  ingredientScore: number;
  reason: string;
  noteByVet: string;
  vetName: string;
  vetCredentials: string;
}

export const VET_BRANDS: VetBrand[] = [
  {
    brand: "Hill's Science Diet",
    species: "both",
    ingredientScore: 78,
    reason: "30+ years of nutritional research, WSAVA-aligned formulation",
    noteByVet:
      "I recommend Hills because every formula is backed by feeding trials, not just nutrient analysis. That distinction matters clinically.",
    vetName: "Dr. Priya Nair",
    vetCredentials: "DVM, DACVIM — Internal Medicine",
  },
  {
    brand: "Royal Canin",
    species: "both",
    ingredientScore: 76,
    reason:
      "Breed- and condition-specific formulas backed by veterinary research",
    noteByVet:
      "When I have a patient with a complex condition — renal disease, IBD, skin issues — Royal Canin gives me the precision I need.",
    vetName: "Dr. James Okonkwo",
    vetCredentials: "DVM, MS — Nutrition",
  },
  {
    brand: "Purina Pro Plan",
    species: "both",
    ingredientScore: 80,
    reason: "WSAVA-compliant, extensive feeding trials, widely accessible",
    noteByVet:
      "Pro Plan is my go-to for healthy adult pets. Strong research base, consistent formulation, and my own dogs eat it.",
    vetName: "Dr. Sarah Chen",
    vetCredentials: "DVM — General Practice",
  },
  {
    brand: "Orijen",
    species: "both",
    ingredientScore: 97,
    reason:
      "Highest ingredient quality, biologically appropriate protein ratios",
    noteByVet:
      "For owners who want premium nutrition and can manage the cost, Orijen is genuinely impressive. Watch portion sizes — it is very calorie-dense.",
    vetName: "Dr. Alejandro Vásquez",
    vetCredentials: "DVM, CVA — Integrative Medicine",
  },
  {
    brand: "Tiki Cat",
    species: "cat",
    ingredientScore: 93,
    reason:
      "Exceptional moisture content for obligate carnivores; low carb, high protein",
    noteByVet:
      "Cats evolved on prey with 70%+ moisture. Tiki Cat's wet formulas address the chronic dehydration I see in cats fed exclusively dry food.",
    vetName: "Dr. Monica Patel",
    vetCredentials: "DVM — Feline Medicine & Surgery",
  },
];
