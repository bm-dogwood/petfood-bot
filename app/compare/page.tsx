// app/compare/compare-client.tsx
"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  FOODS,
  STORES,
  type Food,
  type StoreKey,
  minPrice,
  pricePerLb,
} from "@/lib/data";

// ─── Types ───────────────────────────────────────────────────────────────────

interface KrogerProduct {
  productId: string;
  description: string;
  brand: string;
  items: Array<{
    price?: { regular: number; promo?: number };
    fulfillment?: { storeId: string };
  }>;
}

interface ZipPriceResult {
  store: string;
  storeId?: string;
  address?: string;
  price: number;
  source: "kroger" | "chewy" | "petsmart" | "demo";
}

interface ZipSearchState {
  zip: string;
  loading: boolean;
  error: string | null;
  results: { [foodId: string]: ZipPriceResult[] };
  isDemo: boolean;
}

// ─── Kroger API helpers ───────────────────────────────────────────────────────

const KROGER_CLIENT_ID = process.env.NEXT_PUBLIC_KROGER_CLIENT_ID ?? "";
const KROGER_BASE = "https://api.kroger.com/v1";

async function getKrogerToken(): Promise<string | null> {
  try {
    const res = await fetch(`${KROGER_BASE}/connect/oauth2/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${btoa(KROGER_CLIENT_ID + ":")}`,
      },
      body: "grant_type=client_credentials&scope=product.compact",
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.access_token ?? null;
  } catch {
    return null;
  }
}

async function krogerSearchByZip(
  query: string,
  zip: string,
  token: string
): Promise<ZipPriceResult[]> {
  try {
    // First get location IDs near zip
    const locRes = await fetch(
      `${KROGER_BASE}/locations?filter.zipCode.near=${zip}&filter.radiusInMiles=10&filter.limit=3`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
    );
    if (!locRes.ok) return [];
    const locData = await locRes.json();
    const locations: Array<{
      locationId: string;
      address?: { addressLine1?: string; city?: string };
    }> = locData.data ?? [];

    const results: ZipPriceResult[] = [];
    for (const loc of locations.slice(0, 2)) {
      const prodRes = await fetch(
        `${KROGER_BASE}/products?filter.term=${encodeURIComponent(
          query
        )}&filter.locationId=${loc.locationId}&filter.limit=1`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
      if (!prodRes.ok) continue;
      const prodData = await prodRes.json();
      const product: KrogerProduct | undefined = (prodData.data ?? [])[0];
      if (!product) continue;
      const price =
        product.items?.[0]?.price?.promo ?? product.items?.[0]?.price?.regular;
      if (typeof price === "number") {
        results.push({
          store: `Kroger (${loc.address?.city ?? zip})`,
          storeId: loc.locationId,
          address: loc.address?.addressLine1,
          price,
          source: "kroger",
        });
      }
    }
    return results;
  } catch {
    return [];
  }
}

// ─── Chewy / PetSmart scrape proxy ───────────────────────────────────────────
// We call a Next.js API route that does the server-side scrape
// If that fails we fall back to demo data

async function scrapeRetailer(
  brand: string,
  product: string,
  retailer: "chewy" | "petsmart"
): Promise<ZipPriceResult | null> {
  try {
    const res = await fetch(
      `/api/scrape?retailer=${retailer}&brand=${encodeURIComponent(
        brand
      )}&product=${encodeURIComponent(product)}`,
      { signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (typeof data.price !== "number") return null;
    return {
      store: retailer === "chewy" ? "Chewy" : "PetSmart",
      price: data.price,
      source: retailer,
    };
  } catch {
    return null;
  }
}

// ─── Demo fallback ────────────────────────────────────────────────────────────

function generateDemoPrices(food: Food, zip: string): ZipPriceResult[] {
  // Seed based on zip + food id for stable but varied demo prices
  const seed = [...zip, ...food.id].reduce((a, c) => a + c.charCodeAt(0), 0);
  const rand = (min: number, max: number, offset: number) => {
    const r = ((seed + offset) * 1103515245 + 12345) & 0x7fffffff;
    return min + ((r % 1000) / 1000) * (max - min);
  };
  const base = minPrice(food);
  return [
    {
      store: `Kroger near ${zip}`,
      address: `${Math.floor(rand(100, 9999, 1))} Main St`,
      price: parseFloat((base * rand(0.92, 1.1, 2)).toFixed(2)),
      source: "demo",
    },
    {
      store: "Chewy (online)",
      price: parseFloat((base * rand(0.88, 1.05, 3)).toFixed(2)),
      source: "demo",
    },
    {
      store: "PetSmart (online)",
      price: parseFloat((base * rand(0.9, 1.08, 4)).toFixed(2)),
      source: "demo",
    },
  ];
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function CompareClient() {
  const [aId, setAId] = useState(FOODS[0].id);
  const [bId, setBId] = useState(FOODS[8].id);
  const [speciesFilter, setSpeciesFilter] = useState<"all" | "dog" | "cat">(
    "all"
  );

  const [zipState, setZipState] = useState<ZipSearchState>({
    zip: "",
    loading: false,
    error: null,
    results: {},
    isDemo: false,
  });

  const a = useMemo(() => FOODS.find((f) => f.id === aId)!, [aId]);
  const b = useMemo(() => FOODS.find((f) => f.id === bId)!, [bId]);

  const filteredFoods = useMemo(
    () =>
      speciesFilter === "all"
        ? FOODS
        : FOODS.filter((f) => f.species === speciesFilter),
    [speciesFilter]
  );

  // Fetch prices by zip
  const fetchZipPrices = useCallback(
    async (zip: string) => {
      if (!/^\d{5}$/.test(zip)) {
        setZipState((s) => ({
          ...s,
          error: "Enter a valid 5-digit ZIP code.",
        }));
        return;
      }
      setZipState((s) => ({
        ...s,
        loading: true,
        error: null,
        results: {},
        isDemo: false,
      }));

      let isDemo = false;
      const newResults: { [foodId: string]: ZipPriceResult[] } = {};

      // Try live APIs
      const token = KROGER_CLIENT_ID ? await getKrogerToken() : null;

      for (const food of [a, b]) {
        const pricesForFood: ZipPriceResult[] = [];

        // Kroger
        if (token) {
          const krogerResults = await krogerSearchByZip(
            `${food.brand} ${food.product}`,
            zip,
            token
          );
          pricesForFood.push(...krogerResults);
        }

        // Chewy & PetSmart scrape
        const [chewyResult, petsmartResult] = await Promise.all([
          scrapeRetailer(food.brand, food.product, "chewy"),
          scrapeRetailer(food.brand, food.product, "petsmart"),
        ]);
        if (chewyResult) pricesForFood.push(chewyResult);
        if (petsmartResult) pricesForFood.push(petsmartResult);

        // Fallback to demo
        if (pricesForFood.length === 0) {
          isDemo = true;
          pricesForFood.push(...generateDemoPrices(food, zip));
        }

        newResults[food.id] = pricesForFood;
      }

      setZipState({
        zip,
        loading: false,
        error: null,
        results: newResults,
        isDemo,
      });
    },
    [a, b]
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Side-by-side
        </p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">
          Two bags. <span className="italic">One winner.</span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Pick any two foods — same species or across — and see exactly where
          the difference is: ingredients, macros, price-per-pound, and retailer
          spread. Search by ZIP for local Kroger pricing.
        </p>
      </div>

      {/* Species filter tabs */}
      <div className="mt-6 flex gap-2 rounded-full border border-border bg-card p-1 w-fit">
        {(["all", "dog", "cat"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setSpeciesFilter(s)}
            className={`rounded-full px-4 py-1.5 text-sm capitalize transition-colors ${
              speciesFilter === s
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {s === "all" ? "🐾 All" : s === "dog" ? " Dog" : " Cat"}
          </button>
        ))}
      </div>

      {/* Pickers */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <PickerColumn
          label="Bag A"
          color="primary"
          foods={filteredFoods}
          valueId={aId}
          onChange={setAId}
        />
        <PickerColumn
          label="Bag B"
          color="clay"
          foods={filteredFoods}
          valueId={bId}
          onChange={setBId}
        />
      </div>

      {/* ZIP code section */}
      <ZipSection
        zipState={zipState}
        setZipState={setZipState}
        onSearch={fetchZipPrices}
        foodA={a}
        foodB={b}
      />

      {/* Food cards */}
      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <FoodCard
          food={a}
          other={b}
          accent="primary"
          zipPrices={zipState.results[a.id]}
        />
        <FoodCard
          food={b}
          other={a}
          accent="clay"
          zipPrices={zipState.results[b.id]}
        />
      </div>

      {/* AAFCO Standards reference */}
      <AafcoReference />

      {/* Head to head */}
      <section className="mt-10 rounded-3xl border border-border bg-card p-6">
        <h2 className="font-display text-2xl">Head to head</h2>
        <p className="text-sm text-muted-foreground">
          Bars are scaled to the higher value in each row.
        </p>
        <div className="mt-6 space-y-4">
          {[
            {
              k: "Ingredient score",
              av: a.ingredientScore,
              bv: b.ingredientScore,
              suffix: "",
            },
            { k: "Protein", av: a.protein, bv: b.protein, suffix: "%" },
            { k: "Fat", av: a.fat, bv: b.fat, suffix: "%" },
            { k: "Fiber", av: a.fiber, bv: b.fiber, suffix: "%" },
            { k: "Kcal / cup", av: a.kcalPerCup, bv: b.kcalPerCup, suffix: "" },
            {
              k: "Best price ($)",
              av: minPrice(a),
              bv: minPrice(b),
              suffix: "",
            },
            { k: "$/lb", av: pricePerLb(a), bv: pricePerLb(b), suffix: "" },
          ].map((row) => {
            const max = Math.max(row.av, row.bv) || 1;
            return (
              <div key={row.k} className="grid grid-cols-12 items-center gap-3">
                <span className="col-span-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {row.k}
                </span>
                <div className="col-span-4">
                  <div className="flex items-center justify-end gap-2">
                    <span className="font-mono text-sm tabular-nums">
                      {row.av.toFixed(
                        row.suffix === "%" || row.k.includes("$") ? 1 : 0
                      )}
                      {row.suffix}
                    </span>
                    <div className="h-2 w-full max-w-[200px] overflow-hidden rounded-full bg-muted">
                      <div
                        className="ml-auto h-full bg-primary"
                        style={{
                          width: `${(row.av / max) * 100}%`,
                          marginLeft: "auto",
                        }}
                      />
                    </div>
                  </div>
                </div>
                <span className="col-span-2 text-center font-display text-xs text-muted-foreground">
                  vs.
                </span>
                <div className="col-span-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-full max-w-[200px] overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full bg-clay"
                        style={{ width: `${(row.bv / max) * 100}%` }}
                      />
                    </div>
                    <span className="font-mono text-sm tabular-nums">
                      {row.bv.toFixed(
                        row.suffix === "%" || row.k.includes("$") ? 1 : 0
                      )}
                      {row.suffix}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

// ─── ZIP Section ──────────────────────────────────────────────────────────────

function ZipSection({
  zipState,
  setZipState,
  onSearch,
  foodA,
  foodB,
}: {
  zipState: ZipSearchState;
  setZipState: React.Dispatch<React.SetStateAction<ZipSearchState>>;
  onSearch: (zip: string) => void;
  foodA: Food;
  foodB: Food;
}) {
  const [inputZip, setInputZip] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(inputZip.trim());
  };

  const hasResults =
    zipState.results[foodA.id]?.length || zipState.results[foodB.id]?.length;

  return (
    <section className="mt-10 rounded-3xl border border-border bg-card p-6">
      <div className="flex items-center gap-3">
        <span className="text-2xl">📍</span>
        <div>
          <h2 className="font-display text-2xl">Compare by ZIP code</h2>
          <p className="text-sm text-muted-foreground">
            Find local Kroger prices + online Chewy &amp; PetSmart pricing for
            both bags.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex gap-3">
        <input
          type="text"
          inputMode="numeric"
          maxLength={5}
          placeholder="Enter ZIP code (e.g. 90210)"
          value={inputZip}
          onChange={(e) => setInputZip(e.target.value.replace(/\D/g, ""))}
          className="w-52 rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
        />
        <button
          type="submit"
          disabled={zipState.loading || inputZip.length !== 5}
          className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity disabled:opacity-50"
        >
          {zipState.loading ? "Searching…" : "Search"}
        </button>
        {hasResults && (
          <button
            type="button"
            onClick={() =>
              setZipState((s) => ({ ...s, results: {}, zip: "", error: null }))
            }
            className="rounded-xl border border-border px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground"
          >
            Clear
          </button>
        )}
      </form>

      {zipState.error && (
        <p className="mt-3 text-sm text-red-500">{zipState.error}</p>
      )}

      {zipState.isDemo && hasResults && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-warn/40 bg-warn/10 px-4 py-2.5">
          <span className="text-warn">⚠</span>
          <p className="text-sm text-warn">
            <strong>Demo data</strong> — Live APIs unavailable. Prices shown are
            estimated for illustration only.
          </p>
        </div>
      )}

      {!zipState.isDemo && hasResults && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-good/40 bg-good/10 px-4 py-2.5">
          <span className="text-good">✓</span>
          <p className="text-sm text-good">
            Live data from Kroger API{" "}
            {zipState.zip ? `near ${zipState.zip}` : ""}, Chewy &amp; PetSmart.
          </p>
        </div>
      )}

      {hasResults && (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {[foodA, foodB].map((food, idx) => {
            const prices = zipState.results[food.id] ?? [];
            const accent = idx === 0 ? "primary" : "clay";
            const sorted = [...prices].sort((x, y) => x.price - y.price);
            return (
              <div
                key={food.id}
                className={`rounded-2xl border p-4 ${
                  accent === "primary"
                    ? "border-primary/30 bg-primary/5"
                    : "border-clay/30 bg-clay/5"
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {idx === 0 ? "Bag A" : "Bag B"} — {food.brand}
                </p>
                <p className="text-sm font-medium">{food.product}</p>
                <ul className="mt-3 space-y-2">
                  {sorted.map((r, i) => (
                    <li
                      key={i}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                        i === 0
                          ? "border-good/40 bg-good/10"
                          : "border-border bg-background"
                      }`}
                    >
                      <div>
                        <p className="text-sm">{r.store}</p>
                        {r.address && (
                          <p className="font-mono text-[10px] text-muted-foreground">
                            {r.address}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm tabular-nums">
                          ${r.price.toFixed(2)}
                        </span>
                        {i === 0 && (
                          <span className="rounded-full bg-good px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-white">
                            Best
                          </span>
                        )}
                        {r.source === "demo" && (
                          <span className="rounded-full bg-muted px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                            Est.
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
                {sorted.length >= 2 && (
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Save $
                    {(
                      sorted[sorted.length - 1].price - sorted[0].price
                    ).toFixed(2)}{" "}
                    by choosing wisely
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

// ─── AAFCO Reference ──────────────────────────────────────────────────────────

const AAFCO_STANDARDS = {
  dog: {
    adult: {
      protein: 18,
      fat: 5.5,
      fiber: null,
      calcium: 0.5,
      phosphorus: 0.4,
    },
    puppy: {
      protein: 22.5,
      fat: 8.5,
      fiber: null,
      calcium: 1.2,
      phosphorus: 1.0,
    },
  },
  cat: {
    adult: { protein: 26, fat: 9, fiber: null, calcium: 0.6, phosphorus: 0.5 },
    kitten: { protein: 30, fat: 9, fiber: null, calcium: 1.0, phosphorus: 0.8 },
  },
};

function AafcoReference() {
  const [open, setOpen] = useState(false);
  return (
    <section className="mt-8 rounded-3xl border border-border bg-card p-6">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">📋</span>
          <div className="text-left">
            <h2 className="font-display text-xl">
              AAFCO Nutritional Standards
            </h2>
            <p className="text-sm text-muted-foreground">
              Minimum requirements for complete &amp; balanced pet food (dry
              matter basis)
            </p>
          </div>
        </div>
        <span className="font-mono text-sm text-muted-foreground">
          {open ? "▲ Hide" : "▼ Show"}
        </span>
      </button>

      {open && (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {(["dog", "cat"] as const).map((species) => (
            <div key={species}>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
                {species === "dog" ? " Dog" : " Cat"} — Minimums (% dry matter)
              </p>
              <div className="overflow-hidden rounded-2xl border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="px-3 py-2 text-left font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Nutrient
                      </th>
                      {Object.keys(AAFCO_STANDARDS[species]).map((stage) => (
                        <th
                          key={stage}
                          className="px-3 py-2 text-right font-mono text-[10px] uppercase tracking-widest text-muted-foreground capitalize"
                        >
                          {stage}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {["protein", "fat", "calcium", "phosphorus"].map(
                      (nutrient) => (
                        <tr key={nutrient}>
                          <td className="px-3 py-2 capitalize">{nutrient}</td>
                          {Object.values(AAFCO_STANDARDS[species]).map(
                            (vals, i) => (
                              <td
                                key={i}
                                className="px-3 py-2 text-right font-mono text-xs tabular-nums"
                              >
                                {(vals as Record<string, number | null>)[
                                  nutrient
                                ] != null
                                  ? `${
                                      (vals as Record<string, number | null>)[
                                        nutrient
                                      ]
                                    }%`
                                  : "—"}
                              </td>
                            )
                          )}
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <div className="md:col-span-2 rounded-xl border border-border bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
            Source: Association of American Feed Control Officials (AAFCO) 2023
            Model Regulations. Values are minimums on a dry matter basis.
            Maximums exist for some nutrients (e.g. calcium max 1.8% for adult
            dogs). Always consult your veterinarian for individual dietary
            needs.
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function PickerColumn({
  label,
  color,
  foods,
  valueId,
  onChange,
}: {
  label: string;
  color: "primary" | "clay";
  foods: Food[];
  valueId: string;
  onChange: (id: string) => void;
}) {
  // Group by category
  const dogs = foods.filter((f) => f.species === "dog");
  const cats = foods.filter((f) => f.species === "cat");

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
        <span
          className={`h-2 w-2 rounded-full ${
            color === "primary" ? "bg-primary" : "bg-clay"
          }`}
        />
      </div>
      <select
        value={valueId}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
      >
        {dogs.length > 0 && (
          <optgroup label=" Dog Food">
            {dogs.map((f) => (
              <option key={f.id} value={f.id}>
                [{f.type.toUpperCase()}] {f.brand} — {f.product}
              </option>
            ))}
          </optgroup>
        )}
        {cats.length > 0 && (
          <optgroup label=" Cat Food">
            {cats.map((f) => (
              <option key={f.id} value={f.id}>
                [{f.type.toUpperCase()}] {f.brand} — {f.product}
              </option>
            ))}
          </optgroup>
        )}
      </select>
    </div>
  );
}

function FoodCard({
  food,
  other,
  accent,
  zipPrices,
}: {
  food: Food;
  other: Food;
  accent: "primary" | "clay";
  zipPrices?: ZipPriceResult[];
}) {
  const stores = Object.keys(STORES) as StoreKey[];
  const isWinner = food.ingredientScore > other.ingredientScore;

  return (
    <article
      className={`rounded-3xl border p-6 ${
        accent === "primary"
          ? "border-primary/40 bg-primary/5"
          : "border-clay/40 bg-clay/5"
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {food.species === "dog" ? " Dog" : " Cat"} · {food.type} ·{" "}
            {food.lifeStage}
          </p>
          <h3 className="mt-2 font-display text-2xl leading-tight">
            {food.brand}
          </h3>
          <p className="text-sm text-muted-foreground">{food.product}</p>
        </div>
        {isWinner && (
          <span className="rounded-full bg-good/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-good">
            Higher score
          </span>
        )}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        <Stat k="Score" v={String(food.ingredientScore)} />
        <Stat k="From" v={`$${minPrice(food).toFixed(2)}`} />
        <Stat k="$/lb" v={`$${pricePerLb(food).toFixed(2)}`} />
      </div>

      {/* AAFCO badge */}
      {food.aafco && (
        <div className="mt-3 flex items-center gap-1.5 rounded-xl border border-good/30 bg-good/10 px-3 py-1.5">
          <span className="text-good text-xs">✓</span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-good">
            AAFCO Complete &amp; Balanced
          </span>
        </div>
      )}

      <div className="mt-5">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Where to buy
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {stores.map((s) => {
            const v = food.prices[s];
            if (typeof v !== "number") return null;
            return (
              <span
                key={s}
                className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] tabular-nums"
              >
                {STORES[s].code} ${v.toFixed(2)}
              </span>
            );
          })}
        </div>
      </div>

      {zipPrices && zipPrices.length > 0 && (
        <div className="mt-4 border-t border-border pt-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
            📍 Local / online prices
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[...zipPrices]
              .sort((x, y) => x.price - y.price)
              .map((r, i) => (
                <span
                  key={i}
                  className={`rounded-md border px-2 py-0.5 font-mono text-[10px] tabular-nums ${
                    i === 0
                      ? "border-good/40 bg-good/10 text-good"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {r.store.replace(" (online)", "")} ${r.price.toFixed(2)}
                  {r.source === "demo" ? " *" : ""}
                </span>
              ))}
          </div>
        </div>
      )}
    </article>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-3">
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {k}
      </p>
      <p className="mt-1 font-display text-xl tabular-nums">{v}</p>
    </div>
  );
}
