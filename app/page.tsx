"use client";

import Image from "next/image";
import Link from "next/link";
import heroPets from "@/public/hero.jpeg";
import dogPortrait from "@/public/dog.jpeg";
import catPortrait from "@/public/cat.jpeg";
import kibbleMacro from "@/public/kibble.jpeg";
import {
  FOODS,
  RECALLS,
  VET_BRANDS,
  minPrice,
  pricePerLb,
  type Food,
  type Recall,
  type VetBrand,
} from "@/lib/data";
import { JSX } from "react";

const dogCount: number = FOODS.filter((f: Food) => f.species === "dog").length;
const catCount: number = FOODS.filter((f: Food) => f.species === "cat").length;
const brandCount: number = new Set(FOODS.map((f: Food) => f.brand)).size;
const avgPpl: number =
  FOODS.reduce((acc: number, f: Food) => acc + pricePerLb(f), 0) / FOODS.length;

interface StatItem {
  k: string;
  v: string;
}

interface FeatureItem {
  num: string;
  title: string;
  body: string;
}

interface NutritionRow {
  k: string;
  v: number;
  max: number;
}

export default function HomePage(): JSX.Element {
  const featured: Food[] = [...FOODS]
    .sort((a: Food, b: Food) => b.ingredientScore - a.ingredientScore)
    .slice(0, 6);

  const cheapestDog: Food = FOODS.filter((f: Food) => f.species === "dog").sort(
    (a: Food, b: Food) => pricePerLb(a) - pricePerLb(b)
  )[0];

  const cheapestCat: Food = FOODS.filter((f: Food) => f.species === "cat").sort(
    (a: Food, b: Food) => pricePerLb(a) - pricePerLb(b)
  )[0];

  const dogStats: StatItem[] = [
    { k: "SKUs", v: `${dogCount}+` },
    { k: "Best $/lb", v: `$${pricePerLb(cheapestDog).toFixed(2)}` },
    { k: "Top score", v: "96" },
  ];

  const catStats: StatItem[] = [
    { k: "SKUs", v: `${catCount}+` },
    { k: "Best $/lb", v: `$${pricePerLb(cheapestCat).toFixed(2)}` },
    { k: "Top score", v: "97" },
  ];

  const features: FeatureItem[] = [
    {
      num: "01",
      title: "Side-by-side comparison",
      body: "Stack any two bags against each other — protein, fat, fiber, kcal, and price-per-pound across every store that carries them.",
    },
    {
      num: "02",
      title: "Ingredient quality score",
      body: "A 0–100 score weighing protein source, ingredient transparency, novel proteins, and fillers. Updated whenever a label changes.",
    },
    {
      num: "03",
      title: "Recall history by brand",
      body: "Cross-checked against FDA and CFIA notices. See severity, scope, and whether the issue was resolved or is still active.",
    },
    {
      num: "04",
      title: "Vet-recommended list",
      body: "Notes from practicing vets — not influencers. Why each brand makes the list, and which animal it&apos;s actually for.",
    },
  ];

  const nutritionRows: NutritionRow[] = [
    { k: "Protein", v: 0, max: 50 },
    { k: "Fat", v: 0, max: 30 },
    { k: "Fiber", v: 0, max: 10 },
  ];

  const marqueeItems: JSX.Element[] = [...Array(2)].flatMap((_, i: number) => [
    <span key={`a${i}`}>Chewy ↘ -3.2%</span>,
    <span key={`b${i}`} className="text-primary">
      PetSmart ↗ +1.1%
    </span>,
    <span key={`c${i}`}>Walmart ↘ -0.8%</span>,
    <span key={`d${i}`} className="text-clay">
      Amazon ↗ +2.4%
    </span>,
    <span key={`e${i}`}>Target ↘ -1.5%</span>,
    <span key={`f${i}`} className="text-primary">
      FDA recall feed · sync ok
    </span>,
    <span key={`g${i}`}>
      {brandCount} brands · {FOODS.length} live SKUs
    </span>,
    <span key={`h${i}`} className="text-clay">
      vet picks updated weekly
    </span>,
  ]);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero grain">
        {/* decorative blobs */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-32 h-72 w-72 bg-leaf/40 blob blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 bg-lime/20 blob blur-3xl"
          style={{ animationDelay: "-6s" }}
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pt-14 pb-24 md:px-8 lg:grid-cols-12 lg:pt-20 lg:pb-32">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Live · {brandCount} brands tracked
            </div>

            <h1 className="mt-6 font-display text-5xl leading-[0.95] text-balance md:text-7xl lg:text-[88px]">
              Pet food,{" "}
              <span className="relative inline-block">
                <span className="relative z-10 italic text-primary">
                  decoded.
                </span>
                <span
                  aria-hidden
                  className="absolute -bottom-2 left-0 right-0 h-3 -skew-x-6 bg-primary/20"
                />
              </span>
              <br />
              For the dogs.{" "}
              <span className="font-display italic text-clay">
                For the cats.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
              We compare every bag, every can, every pouch — across the
              retailers your pet&apos;s food actually ships from. Then we score
              the ingredients, surface the recalls, and tell you what the vets
              quietly buy.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
              >
                Open the dashboard
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="/compare"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-sm text-foreground hover:bg-card"
              >
                Compare two brands
              </Link>
            </div>

            {/* Quick stats */}
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border/60 pt-8">
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Dog SKUs
                </dt>
                <dd className="mt-1 font-display text-3xl tabular-nums">
                  {dogCount}+
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Cat SKUs
                </dt>
                <dd className="mt-1 font-display text-3xl tabular-nums">
                  {catCount}+
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Avg $/lb
                </dt>
                <dd className="mt-1 font-display text-3xl tabular-nums">
                  ${avgPpl.toFixed(2)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Hero image collage */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
              <div
                aria-hidden
                className="absolute inset-0 -rotate-3 rounded-[3rem] border border-border/60 bg-card/40"
              />
              <Image
                src={heroPets}
                width={1536}
                height={1024}
                alt="A golden retriever and a tabby cat side by side"
                className="relative h-full w-full rotate-1 rounded-[3rem] object-cover shadow-card"
              />
              {/* floating badges */}
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="ticker-pause border-y border-border/60 bg-card/30 py-4">
          <div className="flex overflow-hidden">
            <div className="marquee flex shrink-0 items-center gap-10 whitespace-nowrap pr-10 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {marqueeItems}
            </div>
          </div>
        </div>
      </section>

      {/* SPECIES SPLIT */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              02 / pick a species
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">
              Two animals. <span className="italic">Very different</span> bowls.
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Cats are obligate carnivores; dogs are opportunistic omnivores. Our
            scoring engine knows the difference — so the rankings change when
            you flip the switch.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Dog card */}
          <Link
            href="/dashboard?species=dog"
            className="group relative overflow-hidden rounded-3xl border border-border bg-card transition-transform hover:-translate-y-1"
          >
            <div className="relative aspect-[5/4] w-full overflow-hidden">
              <Image
                src={dogPortrait}
                width={1024}
                height={1280}
                loading="lazy"
                alt="Beagle puppy portrait"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              <div className="absolute left-5 top-5 rounded-full bg-primary px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary-foreground">
                For dogs
              </div>
            </div>
            <div className="grid grid-cols-3 gap-px border-t border-border bg-border">
              {dogStats.map((s: StatItem) => (
                <div key={s.k} className="bg-card px-4 py-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {s.k}
                  </p>
                  <p className="mt-1 font-display text-xl">{s.v}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between p-6">
              <div>
                <h3 className="font-display text-2xl">Dogfood, sorted</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Puppy · adult · senior · raw · sensitive stomachs
                </p>
              </div>
              <span className="text-2xl text-primary transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>

          {/* Cat card */}
          <Link
            href="/dashboard?species=cat"
            className="group relative overflow-hidden rounded-3xl border border-border bg-card transition-transform hover:-translate-y-1"
          >
            <div className="relative aspect-[5/4] w-full overflow-hidden">
              <Image
                src={catPortrait}
                width={1024}
                height={1280}
                loading="lazy"
                alt="Orange tabby cat portrait"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              <div className="absolute left-5 top-5 rounded-full bg-clay px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent-foreground">
                For cats
              </div>
            </div>
            <div className="grid grid-cols-3 gap-px border-t border-border bg-border">
              {catStats.map((s: StatItem) => (
                <div key={s.k} className="bg-card px-4 py-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {s.k}
                  </p>
                  <p className="mt-1 font-display text-xl">{s.v}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between p-6">
              <div>
                <h3 className="font-display text-2xl">Catfood, ranked</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Kitten · indoor · urinary · senior · freeze-dried
                </p>
              </div>
              <span className="text-2xl text-clay transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* FEATURES STRIP */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
          {features.map((f: FeatureItem) => (
            <div key={f.num} className="bg-background p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                {f.num}
              </p>
              <h3 className="mt-3 font-display text-2xl">{f.title}</h3>
              <p
                className="mt-3 text-sm text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: f.body }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* TOP RATED CAROUSEL-ish */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              03 / top of the bowl
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">
              Highest ingredient scores
            </h2>
          </div>
          <Link
            href="/dashboard"
            className="hidden text-sm text-muted-foreground hover:text-foreground md:inline-flex"
          >
            See all rankings →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((f: Food, i: number) => (
            <article
              key={f.id}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 transition-transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Rank #{i + 1} · {f.species === "dog" ? "Dog" : "Cat"}
                  </p>
                  <h3 className="mt-2 font-display text-xl leading-tight">
                    {f.brand}
                  </h3>
                  <p className="text-sm text-muted-foreground">{f.product}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Score
                  </p>
                  <p className="font-display text-3xl text-primary tabular-nums">
                    {f.ingredientScore}
                  </p>
                </div>
              </div>

              {/* mini bar */}
              <div className="mt-5 space-y-2">
                {nutritionRows.map((r: NutritionRow) => {
                  let value: number = 0;
                  if (r.k === "Protein") value = f.protein;
                  else if (r.k === "Fat") value = f.fat;
                  else if (r.k === "Fiber") value = f.fiber;

                  return (
                    <div key={r.k} className="flex items-center gap-3">
                      <span className="w-14 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {r.k}
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${(value / r.max) * 100}%` }}
                        />
                      </div>
                      <span className="w-10 text-right font-mono text-xs tabular-nums">
                        {value}%
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    From
                  </p>
                  <p className="font-display text-lg">
                    ${minPrice(f).toFixed(2)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    $/lb
                  </p>
                  <p className="font-display text-lg">
                    ${pricePerLb(f).toFixed(2)}
                  </p>
                </div>
                {f.vetRecommended && (
                  <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                    Vet pick
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* RECALL SPOTLIGHT */}
      <section className="bg-card/30 border-y border-border/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-24 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-clay">
              04 / recall room
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">
              We watch the bag{" "}
              <span className="italic text-clay">
                so you don&apos;t have to.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Every FDA notice, CFIA alert, and voluntary withdrawal — sorted by
              severity and cross-referenced against the brands you actually buy.
            </p>
            <Link
              href="/recalls"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm hover:bg-card"
            >
              Open the recall room →
            </Link>
          </div>

          <ul className="lg:col-span-7 space-y-3">
            {RECALLS.slice(0, 4).map((r: Recall) => (
              <li
                key={r.id}
                className="grid grid-cols-12 items-center gap-3 rounded-2xl border border-border bg-background p-4 transition-colors hover:border-primary/40"
              >
                <div className="col-span-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {r.date}
                </div>
                <div className="col-span-2">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
                      r.severity === "critical"
                        ? "bg-bad/20 text-bad"
                        : r.severity === "warning"
                        ? "bg-warn/20 text-warn"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {r.severity}
                  </span>
                </div>
                <div className="col-span-6">
                  <p className="font-display text-lg leading-tight">
                    {r.brand}
                  </p>
                  <p className="text-xs text-muted-foreground">{r.reason}</p>
                </div>
                <div className="col-span-2 text-right font-mono text-[10px] uppercase tracking-widest">
                  {r.resolved ? (
                    <span className="text-good">Resolved</span>
                  ) : (
                    <span className="text-bad">Active</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* VET PICKS PREVIEW */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <Image
                src={kibbleMacro}
                width={1280}
                height={800}
                loading="lazy"
                alt="Macro photograph of premium dry kibble"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
                  Fig. 04 — Kibble morphology
                </p>
                <p className="mt-1 font-display text-xl">
                  What&apos;s actually in the bowl.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              05 / vet picks
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">
              The brands vets <span className="italic">actually</span> stock.
            </h2>

            <ul className="mt-8 space-y-4">
              {VET_BRANDS.slice(0, 3).map((v: VetBrand) => (
                <li
                  key={v.brand}
                  className="rounded-2xl border border-border bg-card p-5 transition-transform hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-xl">{v.brand}</h3>
                        <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          {v.species === "both" ? "Dog & Cat" : v.species}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {v.reason}
                      </p>
                    </div>
                    <p className="font-display text-2xl text-primary tabular-nums">
                      {v.ingredientScore}
                    </p>
                  </div>
                  <p className="mt-3 border-l-2 border-primary/40 pl-3 text-sm italic text-foreground/90">
                    &ldquo;{v.noteByVet}&rdquo;
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    — {v.vetName} · {v.vetCredentials}
                  </p>
                </li>
              ))}
            </ul>

            <Link
              href="/vet-picks"
              className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline"
            >
              Read the full list →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-pill p-10 text-primary-foreground md:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cream/20 blob"
          />
          <div className="relative max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest opacity-70">
              Ready when you are
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-6xl">
              Open the dashboard.{" "}
              <span className="italic">See what&apos;s really in the bag.</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5"
              >
                Launch dashboard →
              </Link>
              <Link
                href="/compare"
                className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3 text-sm font-semibold text-ink hover:bg-ink/10"
              >
                Compare two brands
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
