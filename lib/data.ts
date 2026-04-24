// Petfood.bot — sample dataset for dogs + cats
// All numbers are illustrative; sourced from a fictional aggregator.

export type Species = "dog" | "cat";
export type StoreKey = "chewy" | "petsmart" | "walmart" | "amazon" | "target";

export const STORES: Record<StoreKey, { code: string; name: string }> = {
  chewy: { code: "CHWY", name: "Chewy" },
  petsmart: { code: "PSMT", name: "PetSmart" },
  walmart: { code: "WMT", name: "Walmart" },
  amazon: { code: "AMZN", name: "Amazon" },
  target: { code: "TGT", name: "Target" },
};

export type FoodType = "dry" | "wet" | "raw" | "freeze-dried";
export type LifeStage = "kitten" | "puppy" | "adult" | "senior" | "all";

export type Food = {
  id: string;
  species: Species;
  brand: string;
  product: string;
  bagSizeLb: number;
  type: FoodType;
  lifeStage: LifeStage;
  grainFree: boolean;
  primaryProtein: string;
  protein: number; // %
  fat: number; // %
  fiber: number; // %
  moisture: number; // %
  kcalPerCup: number;
  prices: Partial<Record<StoreKey, number>>;
  ingredientScore: number; // 0–100
  vetRecommended: boolean;
  aafco: boolean;
  rating: number; // 0–5
  tags: string[];
};

export const FOODS: Food[] = [
  // Dogs
  {
    id: "d-001",
    species: "dog",
    brand: "Open Pasture Co.",
    product: "Free-Range Beef & Sweet Potato",
    bagSizeLb: 30,
    type: "dry",
    lifeStage: "adult",
    grainFree: true,
    primaryProtein: "Beef",
    protein: 32,
    fat: 16,
    fiber: 4,
    moisture: 10,
    kcalPerCup: 412,
    prices: {
      chewy: 64.99,
      petsmart: 69.99,
      walmart: 62.5,
      amazon: 65.5,
      target: 67.0,
    },
    ingredientScore: 92,
    vetRecommended: true,
    aafco: true,
    rating: 4.7,
    tags: ["high-protein", "no-fillers", "single-source"],
  },
  {
    id: "d-002",
    species: "dog",
    brand: "Hearth & Hound",
    product: "Sensitive Stomach Whitefish",
    bagSizeLb: 24,
    type: "dry",
    lifeStage: "adult",
    grainFree: false,
    primaryProtein: "Whitefish",
    protein: 26,
    fat: 14,
    fiber: 6,
    moisture: 10,
    kcalPerCup: 365,
    prices: { chewy: 54.8, petsmart: 56.5, walmart: 52.99, amazon: 55.9 },
    ingredientScore: 84,
    vetRecommended: true,
    aafco: true,
    rating: 4.5,
    tags: ["sensitive", "novel-protein"],
  },
  {
    id: "d-003",
    species: "dog",
    brand: "Pup Yard",
    product: "Puppy Growth — Chicken & Rice",
    bagSizeLb: 22,
    type: "dry",
    lifeStage: "puppy",
    grainFree: false,
    primaryProtein: "Chicken",
    protein: 28,
    fat: 18,
    fiber: 3.5,
    moisture: 10,
    kcalPerCup: 405,
    prices: { chewy: 41.5, petsmart: 44.99, walmart: 39.88, target: 40.5 },
    ingredientScore: 78,
    vetRecommended: false,
    aafco: true,
    rating: 4.4,
    tags: ["puppy", "DHA"],
  },
  {
    id: "d-004",
    species: "dog",
    brand: "Ancestral Bite",
    product: "Freeze-Dried Wild Boar",
    bagSizeLb: 10,
    type: "freeze-dried",
    lifeStage: "all",
    grainFree: true,
    primaryProtein: "Wild Boar",
    protein: 38,
    fat: 22,
    fiber: 3,
    moisture: 4,
    kcalPerCup: 580,
    prices: { petsmart: 89.99, walmart: 92.5, amazon: 87.5 },
    ingredientScore: 96,
    vetRecommended: true,
    aafco: true,
    rating: 4.8,
    tags: ["raw", "novel-protein", "premium"],
  },
  {
    id: "d-005",
    species: "dog",
    brand: "Iron Paw",
    product: "Working Breed Performance",
    bagSizeLb: 50,
    type: "dry",
    lifeStage: "adult",
    grainFree: false,
    primaryProtein: "Chicken Meal",
    protein: 30,
    fat: 20,
    fiber: 3.5,
    moisture: 10,
    kcalPerCup: 445,
    prices: { chewy: 62.99, petsmart: 67.5, walmart: 59.95, amazon: 61.0 },
    ingredientScore: 71,
    vetRecommended: false,
    aafco: true,
    rating: 4.2,
    tags: ["high-energy", "large-breed"],
  },
  {
    id: "d-006",
    species: "dog",
    brand: "Verdant Hound",
    product: "Limited Ingredient Duck & Sweet Potato",
    bagSizeLb: 26,
    type: "dry",
    lifeStage: "adult",
    grainFree: true,
    primaryProtein: "Duck",
    protein: 27,
    fat: 15,
    fiber: 4.5,
    moisture: 10,
    kcalPerCup: 372,
    prices: { chewy: 67.5, petsmart: 71.0, walmart: 64.9 },
    ingredientScore: 88,
    vetRecommended: true,
    aafco: true,
    rating: 4.6,
    tags: ["limited-ingredient", "allergy-friendly"],
  },
  {
    id: "d-007",
    species: "dog",
    brand: "Lupine Protocol",
    product: "Wet Pâté Chicken & Liver",
    bagSizeLb: 12,
    type: "wet",
    lifeStage: "all",
    grainFree: true,
    primaryProtein: "Chicken",
    protein: 10,
    fat: 7,
    fiber: 1.5,
    moisture: 78,
    kcalPerCup: 195,
    prices: { chewy: 38.25, petsmart: 42.0, walmart: 36.99 },
    ingredientScore: 74,
    vetRecommended: false,
    aafco: true,
    rating: 4.1,
    tags: ["wet", "topper"],
  },
  {
    id: "d-008",
    species: "dog",
    brand: "Synapse Science",
    product: "Cognitive Support Salmon",
    bagSizeLb: 30,
    type: "dry",
    lifeStage: "senior",
    grainFree: false,
    primaryProtein: "Salmon",
    protein: 28,
    fat: 16,
    fiber: 4.5,
    moisture: 10,
    kcalPerCup: 380,
    prices: { chewy: 68.45, petsmart: 72.99, walmart: 69.98, amazon: 70.0 },
    ingredientScore: 90,
    vetRecommended: true,
    aafco: true,
    rating: 4.6,
    tags: ["senior", "omega-3", "brain-health"],
  },

  // Cats
  {
    id: "c-001",
    species: "cat",
    brand: "Velvet Whisker",
    product: "Indoor Adult — Salmon & Pea",
    bagSizeLb: 12,
    type: "dry",
    lifeStage: "adult",
    grainFree: true,
    primaryProtein: "Salmon",
    protein: 38,
    fat: 14,
    fiber: 5,
    moisture: 10,
    kcalPerCup: 388,
    prices: {
      chewy: 36.99,
      petsmart: 39.5,
      walmart: 34.99,
      amazon: 35.5,
      target: 36.0,
    },
    ingredientScore: 89,
    vetRecommended: true,
    aafco: true,
    rating: 4.7,
    tags: ["indoor", "hairball"],
  },
  {
    id: "c-002",
    species: "cat",
    brand: "Nocturne Feline",
    product: "Wild Caught Tuna Pâté",
    bagSizeLb: 5.5,
    type: "wet",
    lifeStage: "all",
    grainFree: true,
    primaryProtein: "Tuna",
    protein: 12,
    fat: 5.5,
    fiber: 1,
    moisture: 78,
    kcalPerCup: 165,
    prices: { chewy: 28.99, petsmart: 31.0, walmart: 27.5, amazon: 28.5 },
    ingredientScore: 86,
    vetRecommended: true,
    aafco: true,
    rating: 4.6,
    tags: ["wet", "high-moisture"],
  },
  {
    id: "c-003",
    species: "cat",
    brand: "Kitten Quarry",
    product: "Kitten Growth — Chicken",
    bagSizeLb: 7,
    type: "dry",
    lifeStage: "kitten",
    grainFree: false,
    primaryProtein: "Chicken",
    protein: 40,
    fat: 20,
    fiber: 3,
    moisture: 10,
    kcalPerCup: 432,
    prices: { chewy: 24.99, petsmart: 27.5, walmart: 22.99, target: 23.5 },
    ingredientScore: 81,
    vetRecommended: true,
    aafco: true,
    rating: 4.5,
    tags: ["kitten", "DHA"],
  },
  {
    id: "c-004",
    species: "cat",
    brand: "Prairie Hunter",
    product: "Freeze-Dried Rabbit",
    bagSizeLb: 4,
    type: "freeze-dried",
    lifeStage: "all",
    grainFree: true,
    primaryProtein: "Rabbit",
    protein: 44,
    fat: 26,
    fiber: 2,
    moisture: 5,
    kcalPerCup: 612,
    prices: { petsmart: 54.99, amazon: 49.99 },
    ingredientScore: 97,
    vetRecommended: true,
    aafco: true,
    rating: 4.9,
    tags: ["raw", "novel-protein", "premium"],
  },
  {
    id: "c-005",
    species: "cat",
    brand: "Hearth & Hound",
    product: "Senior Cat — Whitefish",
    bagSizeLb: 10,
    type: "dry",
    lifeStage: "senior",
    grainFree: false,
    primaryProtein: "Whitefish",
    protein: 34,
    fat: 12,
    fiber: 5,
    moisture: 10,
    kcalPerCup: 360,
    prices: { chewy: 32.5, petsmart: 35.0, walmart: 30.99, amazon: 31.5 },
    ingredientScore: 83,
    vetRecommended: true,
    aafco: true,
    rating: 4.4,
    tags: ["senior", "joint"],
  },
  {
    id: "c-006",
    species: "cat",
    brand: "Velvet Whisker",
    product: "Urinary Care Chicken",
    bagSizeLb: 12,
    type: "dry",
    lifeStage: "adult",
    grainFree: false,
    primaryProtein: "Chicken",
    protein: 36,
    fat: 13,
    fiber: 6,
    moisture: 10,
    kcalPerCup: 372,
    prices: { chewy: 39.99, petsmart: 42.5, walmart: 37.99 },
    ingredientScore: 85,
    vetRecommended: true,
    aafco: true,
    rating: 4.5,
    tags: ["urinary", "vet-formulated"],
  },
  {
    id: "c-007",
    species: "cat",
    brand: "Nocturne Feline",
    product: "Grain-Free Duck & Cranberry",
    bagSizeLb: 11,
    type: "dry",
    lifeStage: "adult",
    grainFree: true,
    primaryProtein: "Duck",
    protein: 39,
    fat: 17,
    fiber: 4,
    moisture: 10,
    kcalPerCup: 402,
    prices: { chewy: 41.5, petsmart: 44.0, walmart: 39.99, amazon: 40.5 },
    ingredientScore: 90,
    vetRecommended: true,
    aafco: true,
    rating: 4.6,
    tags: ["grain-free", "novel-protein"],
  },
];

export type Recall = {
  id: string;
  date: string;
  species: Species | "both";
  severity: "critical" | "warning" | "advisory";
  brand: string;
  product: string;
  reason: string;
  affected: string;
  resolved: boolean;
};

export const RECALLS: Recall[] = [
  {
    id: "REC-2025-04A",
    date: "2025-04-12",
    species: "dog",
    severity: "critical",
    brand: "Apex Predator",
    product: "All-Life-Stages Beef 40lb",
    reason: "Salmonella detected in routine FDA sampling.",
    affected: "Lots #994-A through #994-D, distributed CA / NV / AZ.",
    resolved: false,
  },
  {
    id: "REC-2025-03Z",
    date: "2025-03-28",
    species: "dog",
    severity: "warning",
    brand: "Lupine Protocol",
    product: "Wet Pâté (all flavors)",
    reason: "Elevated Vitamin D levels above safe canine threshold.",
    affected: "12oz cans, batches 4451–4488.",
    resolved: true,
  },
  {
    id: "REC-2025-03Q",
    date: "2025-03-19",
    species: "cat",
    severity: "critical",
    brand: "Stray Star",
    product: "Wild Tuna Wet 3oz",
    reason: "Histamine levels exceeding action limit.",
    affected: "Batches HT-1129 to HT-1188, eastern distribution.",
    resolved: false,
  },
  {
    id: "REC-2025-02Y",
    date: "2025-02-22",
    species: "dog",
    severity: "advisory",
    brand: "Pasture Reserve",
    product: "Open Range Turkey 35lb",
    reason: "Voluntary withdrawal — possible plastic fragments.",
    affected: "Single batch (~2,400 units).",
    resolved: true,
  },
  {
    id: "REC-2025-02L",
    date: "2025-02-08",
    species: "cat",
    severity: "warning",
    brand: "Mewsli Kitchen",
    product: "Kitten Pâté Chicken 5.5oz",
    reason: "Mislabeled — undeclared dairy ingredient.",
    affected: "All UPCs ending 0042, nationwide.",
    resolved: true,
  },
  {
    id: "REC-2025-01H",
    date: "2025-01-15",
    species: "both",
    severity: "advisory",
    brand: "Heritage Bowl Co.",
    product: "Mixed dry kibble line",
    reason: "Possible mold contamination after warehouse leak.",
    affected: "Limited Pacific Northwest distribution.",
    resolved: true,
  },
];

export type VetBrand = {
  brand: string;
  species: Species | "both";
  reason: string;
  noteByVet: string;
  vetName: string;
  vetCredentials: string;
  ingredientScore: number;
};

export const VET_BRANDS: VetBrand[] = [
  {
    brand: "Open Pasture Co.",
    species: "dog",
    reason: "Single-source protein, transparent sourcing, AAFCO-balanced",
    noteByVet:
      "Consistently clean ingredient panels and predictable digestibility. A go-to for adult dogs without specific medical needs.",
    vetName: "Dr. Mara Lin",
    vetCredentials: "DVM, Small Animal Nutrition",
    ingredientScore: 92,
  },
  {
    brand: "Velvet Whisker",
    species: "cat",
    reason: "High animal-protein, urinary-friendly mineral profile",
    noteByVet:
      "Indoor formulas keep ash and magnesium in check — important for crystal-prone cats. Palatability is high even with picky seniors.",
    vetName: "Dr. Idris Okafor",
    vetCredentials: "DVM, DACVIM (Internal Medicine)",
    ingredientScore: 89,
  },
  {
    brand: "Hearth & Hound",
    species: "both",
    reason: "Limited-ingredient lines for sensitive systems",
    noteByVet:
      "When working through an elimination diet, their whitefish line is one of the few we trust for clean novel-protein labeling.",
    vetName: "Dr. Priya Raman",
    vetCredentials: "DVM, Dermatology Resident",
    ingredientScore: 84,
  },
  {
    brand: "Ancestral Bite",
    species: "dog",
    reason: "Minimally processed, complete-and-balanced raw",
    noteByVet:
      "If clients want raw without home-prep risk, freeze-dried is the safest middle ground. Wild boar is a great novel option.",
    vetName: "Dr. Sam Kowalski",
    vetCredentials: "DVM, CVA",
    ingredientScore: 96,
  },
  {
    brand: "Prairie Hunter",
    species: "cat",
    reason: "Highest ingredient transparency in the freeze-dried cat space",
    noteByVet:
      "Excellent for obligate carnivore physiology — protein density mirrors what cats actually evolved to eat.",
    vetName: "Dr. Idris Okafor",
    vetCredentials: "DVM, DACVIM (Internal Medicine)",
    ingredientScore: 97,
  },
  {
    brand: "Synapse Science",
    species: "dog",
    reason: "Senior cognitive support backed by published trials",
    noteByVet:
      "Rare to see actual peer-reviewed work behind a senior formula. Worth the price for dogs over 8.",
    vetName: "Dr. Mara Lin",
    vetCredentials: "DVM, Small Animal Nutrition",
    ingredientScore: 90,
  },
];

// Helpers
export const minPrice = (f: Food) => {
  const ps = Object.values(f.prices).filter(
    (p): p is number => typeof p === "number"
  );
  return ps.length ? Math.min(...ps) : Infinity;
};
export const maxPrice = (f: Food) => {
  const ps = Object.values(f.prices).filter(
    (p): p is number => typeof p === "number"
  );
  return ps.length ? Math.max(...ps) : 0;
};
export const pricePerLb = (f: Food) => minPrice(f) / f.bagSizeLb;
export const priceSpread = (f: Food) => {
  const ps = Object.values(f.prices).filter(
    (p): p is number => typeof p === "number"
  );
  if (ps.length < 2) return 0;
  const mn = Math.min(...ps);
  const mx = Math.max(...ps);
  return ((mx - mn) / mx) * 100;
};
