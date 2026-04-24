// app/dashboard/dashboard-client.tsx
"use client";

import { useMemo, useState } from "react";
import {
  FOODS,
  STORES,
  type Species,
  type StoreKey,
  type Food,
  minPrice,
  maxPrice,
  pricePerLb,
  priceSpread,
} from "@/lib/data";

type SortKey = "score" | "ppl" | "price" | "spread" | "rating";

export default function DashboardClient() {
  const [species, setSpecies] = useState<Species | "all">("all");
  const [type, setType] = useState<"all" | Food["type"]>("all");
  const [stage, setStage] = useState<"all" | Food["lifeStage"]>("all");
  const [grainFreeOnly, setGrainFreeOnly] = useState(false);
  const [vetOnly, setVetOnly] = useState(false);
  const [minProtein, setMinProtein] = useState(20);
  const [activeStores, setActiveStores] = useState<Record<StoreKey, boolean>>({
    chewy: true,
    petsmart: true,
    walmart: true,
    amazon: true,
    target: true,
  });
  const [sort, setSort] = useState<SortKey>("score");
  const [selectedId, setSelectedId] = useState<string>(FOODS[0].id);

  const stores = useMemo(
    () =>
      (Object.keys(activeStores) as StoreKey[]).filter((k) => activeStores[k]),
    [activeStores]
  );

  const filtered = useMemo(() => {
    const list = FOODS.filter((f) =>
      species === "all" ? true : f.species === species
    )
      .filter((f) => (type === "all" ? true : f.type === type))
      .filter((f) =>
        stage === "all" ? true : f.lifeStage === stage || f.lifeStage === "all"
      )
      .filter((f) => (grainFreeOnly ? f.grainFree : true))
      .filter((f) => (vetOnly ? f.vetRecommended : true))
      .filter((f) => f.protein >= minProtein)
      .filter((f) => stores.some((s) => f.prices[s] != null));

    const sorted = [...list];
    sorted.sort((a, b) => {
      switch (sort) {
        case "ppl":
          return pricePerLb(a) - pricePerLb(b);
        case "price":
          return minPrice(a) - minPrice(b);
        case "spread":
          return priceSpread(b) - priceSpread(a);
        case "rating":
          return b.rating - a.rating;
        case "score":
        default:
          return b.ingredientScore - a.ingredientScore;
      }
    });
    return sorted;
  }, [species, type, stage, grainFreeOnly, vetOnly, minProtein, stores, sort]);

  const selected =
    filtered.find((f) => f.id === selectedId) ?? filtered[0] ?? FOODS[0];

  // Aggregate stats
  const allPrices = filtered.flatMap((f) =>
    stores
      .map((s) => f.prices[s])
      .filter((p): p is number => typeof p === "number")
  );
  const cheapest = allPrices.length ? Math.min(...allPrices) : 0;
  const avgScore =
    filtered.reduce((acc, f) => acc + f.ingredientScore, 0) /
    Math.max(filtered.length, 1);
  const avgPpl =
    filtered.reduce((acc, f) => acc + pricePerLb(f), 0) /
    Math.max(filtered.length, 1);
  const dogN = filtered.filter((f) => f.species === "dog").length;
  const catN = filtered.filter((f) => f.species === "cat").length;

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-7xl px-5 pt-10 md:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              Live dashboard
            </p>
            <h1 className="mt-2 font-display text-4xl md:text-5xl">
              The bowl, in numbers.
            </h1>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              {filtered.length} SKUs match your filters across {stores.length}{" "}
              retailers. Click any row to open ingredient & store breakdown.
            </p>
          </div>
          <div className="flex gap-2 rounded-full border border-border bg-card p-1">
            {(["all", "dog", "cat"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSpecies(s)}
                className={`rounded-full px-4 py-1.5 text-sm capitalize transition-colors ${
                  species === s
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s === "all" ? "All pets" : s}
              </button>
            ))}
          </div>
        </div>

        {/* Stat row */}
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
          {[
            {
              k: "Matches",
              v: String(filtered.length),
              sub: `${dogN} dog · ${catN} cat`,
            },
            {
              k: "Avg score",
              v: avgScore.toFixed(0),
              sub: "ingredient quality",
            },
            {
              k: "Avg $/lb",
              v: `$${avgPpl.toFixed(2)}`,
              sub: "across results",
            },
            {
              k: "Cheapest tag",
              v: `$${cheapest.toFixed(2)}`,
              sub: "lowest sticker",
            },
            { k: "Stores", v: String(stores.length), sub: "active retailers" },
          ].map((s) => (
            <div
              key={s.k}
              className="rounded-2xl border border-border bg-card p-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {s.k}
              </p>
              <p className="mt-1 font-display text-2xl tabular-nums">{s.v}</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {s.sub}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-6 px-5 pb-20 md:px-8 lg:grid-cols-12">
        {/* Filters */}
        <aside className="lg:col-span-3">
          <FiltersSidebar
            type={type}
            setType={setType}
            stage={stage}
            setStage={setStage}
            minProtein={minProtein}
            setMinProtein={setMinProtein}
            grainFreeOnly={grainFreeOnly}
            setGrainFreeOnly={setGrainFreeOnly}
            vetOnly={vetOnly}
            setVetOnly={setVetOnly}
            activeStores={activeStores}
            setActiveStores={setActiveStores}
          />
        </aside>

        {/* Main */}
        <main className="lg:col-span-9 space-y-6">
          {/* Sort bar */}
          <SortBar
            sort={sort}
            setSort={setSort}
            resultCount={filtered.length}
          />

          {/* Price matrix */}
          <PriceTable
            filtered={filtered}
            stores={stores}
            selected={selected}
            setSelectedId={setSelectedId}
          />

          {/* Detail */}
          {selected && <FoodDetail food={selected} stores={stores} />}
        </main>
      </div>
    </div>
  );
}

function FiltersSidebar({
  type,
  setType,
  stage,
  setStage,
  minProtein,
  setMinProtein,
  grainFreeOnly,
  setGrainFreeOnly,
  vetOnly,
  setVetOnly,
  activeStores,
  setActiveStores,
}: {
  type: "all" | Food["type"];
  setType: (type: "all" | Food["type"]) => void;
  stage: "all" | Food["lifeStage"];
  setStage: (stage: "all" | Food["lifeStage"]) => void;
  minProtein: number;
  setMinProtein: (value: number) => void;
  grainFreeOnly: boolean;
  setGrainFreeOnly: (value: boolean) => void;
  vetOnly: boolean;
  setVetOnly: (value: boolean) => void;
  activeStores: Record<StoreKey, boolean>;
  setActiveStores: (stores: Record<StoreKey, boolean>) => void;
}) {
  return (
    <div className="sticky top-24 space-y-5 rounded-3xl border border-border bg-card p-5">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Type
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(["all", "dry", "wet", "raw", "freeze-dried"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`rounded-full border px-3 py-1 text-xs capitalize transition-colors ${
                type === t
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Life stage
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(["all", "kitten", "puppy", "adult", "senior"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setStage(t)}
              className={`rounded-full border px-3 py-1 text-xs capitalize transition-colors ${
                stage === t
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Min. protein · {minProtein}%
        </p>
        <input
          type="range"
          min={10}
          max={45}
          value={minProtein}
          onChange={(e) => setMinProtein(Number(e.target.value))}
          className="mt-2 w-full accent-primary"
        />
      </div>

      <div className="space-y-2">
        <label className="flex items-center justify-between text-sm">
          <span>Grain-free only</span>
          <input
            type="checkbox"
            checked={grainFreeOnly}
            onChange={(e) => setGrainFreeOnly(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
        </label>
        <label className="flex items-center justify-between text-sm">
          <span>Vet-recommended</span>
          <input
            type="checkbox"
            checked={vetOnly}
            onChange={(e) => setVetOnly(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
        </label>
      </div>

      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Retailers
        </p>
        <div className="mt-2 space-y-1.5">
          {(Object.keys(STORES) as StoreKey[]).map((s) => (
            <label
              key={s}
              className="flex items-center justify-between rounded-lg px-2 py-1 text-sm hover:bg-muted"
            >
              <span className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-muted-foreground">
                  {STORES[s].code}
                </span>
                {STORES[s].name}
              </span>
              <input
                type="checkbox"
                checked={activeStores[s]}
                onChange={(e) =>
                  setActiveStores({ ...activeStores, [s]: e.target.checked })
                }
                className="h-4 w-4 accent-primary"
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

function SortBar({
  sort,
  setSort,
  resultCount,
}: {
  sort: SortKey;
  setSort: (sort: SortKey) => void;
  resultCount: number;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Sort
        </span>
        {(
          [
            ["score", "Top score"],
            ["ppl", "$/lb low → high"],
            ["price", "Sticker price"],
            ["spread", "Best deal spread"],
            ["rating", "User rating"],
          ] as [SortKey, string][]
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setSort(k)}
            className={`rounded-full px-3 py-1 text-xs transition-colors ${
              sort === k
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {resultCount} results
      </span>
    </div>
  );
}

function PriceTable({
  filtered,
  stores,
  selected,
  setSelectedId,
}: {
  filtered: Food[];
  stores: StoreKey[];
  selected: Food;
  setSelectedId: (id: string) => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="grid grid-cols-12 border-b border-border bg-muted/40 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        <span className="col-span-4">Brand · product</span>
        <span className="col-span-1 text-right">Score</span>
        <span className="col-span-1 text-right">Bag</span>
        <span className="col-span-1 text-right">$/lb</span>
        <span className="col-span-4 text-right">Retailer prices</span>
        <span className="col-span-1 text-right">Spread</span>
      </div>
      <ul className="divide-y divide-border">
        {filtered.map((f) => {
          const ps = stores
            .map((s) => ({ s, v: f.prices[s] }))
            .filter(
              (p): p is { s: StoreKey; v: number } => typeof p.v === "number"
            );
          const cheap = ps.length ? Math.min(...ps.map((p) => p.v)) : 0;
          const isOpen = selected.id === f.id;
          return (
            <li key={f.id}>
              <button
                onClick={() => setSelectedId(f.id)}
                className={`grid w-full grid-cols-12 items-center gap-2 px-4 py-3 text-left transition-colors ${
                  isOpen ? "bg-primary/5" : "hover:bg-muted/40"
                }`}
              >
                <div className="col-span-4">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        f.species === "dog" ? "bg-primary" : "bg-clay"
                      }`}
                    />
                    <p className="font-display text-base leading-tight">
                      {f.brand}
                    </p>
                    {f.vetRecommended && (
                      <span className="rounded-full bg-primary/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-primary">
                        vet
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{f.product}</p>
                </div>
                <div className="col-span-1 text-right">
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 font-mono text-xs tabular-nums ${
                      f.ingredientScore >= 90
                        ? "bg-good/20 text-good"
                        : f.ingredientScore >= 80
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {f.ingredientScore}
                  </span>
                </div>
                <div className="col-span-1 text-right font-mono text-xs tabular-nums text-muted-foreground">
                  {f.bagSizeLb}lb
                </div>
                <div className="col-span-1 text-right font-mono text-sm tabular-nums">
                  ${pricePerLb(f).toFixed(2)}
                </div>
                <div className="col-span-4">
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    {ps.map(({ s, v }) => (
                      <span
                        key={s}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] tabular-nums ${
                          v === cheap
                            ? "border-primary bg-primary/15 text-primary"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {STORES[s].code} ${v.toFixed(2)}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-span-1 text-right font-mono text-xs tabular-nums text-clay">
                  {priceSpread(f).toFixed(0)}%
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FoodDetail({ food, stores }: { food: Food; stores: StoreKey[] }) {
  const ps = stores
    .map((s) => ({ s, v: food.prices[s] }))
    .filter((p): p is { s: StoreKey; v: number } => typeof p.v === "number");
  const cheap = Math.min(...ps.map((p) => p.v));
  const expensive = Math.max(...ps.map((p) => p.v));
  const macros = [
    { k: "Protein", v: food.protein, max: 50, color: "bg-primary" },
    { k: "Fat", v: food.fat, max: 30, color: "bg-clay" },
    { k: "Fiber", v: food.fiber, max: 12, color: "bg-leaf" },
    { k: "Moisture", v: food.moisture, max: 80, color: "bg-muted-foreground" },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 rounded-3xl border border-border bg-card p-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="flex items-center gap-2">
          <span
            className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
              food.species === "dog"
                ? "bg-primary/15 text-primary"
                : "bg-clay/15 text-clay"
            }`}
          >
            {food.species === "dog" ? "Dog · " : "Cat · "}
            {food.type}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {food.lifeStage}
          </span>
        </div>
        <h2 className="mt-3 font-display text-3xl leading-tight">
          {food.brand}
        </h2>
        <p className="text-muted-foreground">{food.product}</p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-border bg-background p-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Score
            </p>
            <p className="font-display text-2xl text-primary tabular-nums">
              {food.ingredientScore}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Rating
            </p>
            <p className="font-display text-2xl tabular-nums">
              {food.rating.toFixed(1)}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Kcal/cup
            </p>
            <p className="font-display text-2xl tabular-nums">
              {food.kcalPerCup}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {food.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="lg:col-span-4">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Guaranteed analysis
        </p>
        <ul className="mt-4 space-y-3">
          {macros.map((m) => (
            <li key={m.k}>
              <div className="flex items-baseline justify-between">
                <span className="text-sm">{m.k}</span>
                <span className="font-mono text-sm tabular-nums">{m.v}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full ${m.color}`}
                  style={{ width: `${(m.v / m.max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 rounded-2xl border border-border bg-background p-3 text-xs text-muted-foreground">
          Primary protein:{" "}
          <span className="text-foreground">{food.primaryProtein}</span>
          {food.aafco && (
            <span className="ml-2 rounded-full bg-good/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-good">
              AAFCO complete
            </span>
          )}
        </div>
      </div>

      <div className="lg:col-span-3">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Retailer breakdown
        </p>
        <ul className="mt-4 space-y-2">
          {ps.map(({ s, v }) => (
            <li
              key={s}
              className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                v === cheap
                  ? "border-primary bg-primary/10"
                  : "border-border bg-background"
              }`}
            >
              <span className="text-sm">{STORES[s].name}</span>
              <span className="flex items-center gap-2">
                <span className="font-mono text-sm tabular-nums">
                  ${v.toFixed(2)}
                </span>
                {v === cheap && (
                  <span className="rounded-full bg-primary px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-primary-foreground">
                    Best
                  </span>
                )}
                {v === expensive && ps.length > 1 && (
                  <span className="rounded-full bg-bad/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-bad">
                    High
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Save up to ${(expensive - cheap).toFixed(2)} per bag
        </p>
      </div>
    </section>
  );
}
