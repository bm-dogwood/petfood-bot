// app/compare/compare-client.tsx
"use client";

import { useMemo, useState } from "react";
import {
  FOODS,
  STORES,
  type Food,
  type StoreKey,
  minPrice,
  pricePerLb,
} from "@/lib/data";

export default function CompareClient() {
  const [aId, setAId] = useState(FOODS[0].id);
  const [bId, setBId] = useState(FOODS[8].id);
  const a = useMemo(() => FOODS.find((f) => f.id === aId)!, [aId]);
  const b = useMemo(() => FOODS.find((f) => f.id === bId)!, [bId]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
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
          spread.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <PickerColumn
          label="Bag A"
          color="primary"
          foods={FOODS}
          valueId={aId}
          onChange={setAId}
        />
        <PickerColumn
          label="Bag B"
          color="clay"
          foods={FOODS}
          valueId={bId}
          onChange={setBId}
        />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <FoodCard food={a} other={b} accent="primary" />
        <FoodCard food={b} other={a} accent="clay" />
      </div>

      {/* Macro head-to-head */}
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
        {foods.map((f) => (
          <option key={f.id} value={f.id}>
            {f.species === "dog" ? "🐕 " : "🐈 "}
            {f.brand} — {f.product}
          </option>
        ))}
      </select>
    </div>
  );
}

function FoodCard({
  food,
  other,
  accent,
}: {
  food: Food;
  other: Food;
  accent: "primary" | "clay";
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
            {food.species === "dog" ? "Dog" : "Cat"} · {food.type} ·{" "}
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
