// app/vet-picks/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { VET_BRANDS } from "@/lib/data";
import vetScene from "@/public/vet.jpeg";
import { useState } from "react";

export default function VetPicksPage() {
  const [tab, setTab] = useState<"all" | "dog" | "cat">("all");
  const list = VET_BRANDS.filter((v) =>
    tab === "all" ? true : v.species === tab || v.species === "both"
  );

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-12 pt-14 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              Vet picks
            </p>
            <h1 className="mt-2 font-display text-5xl md:text-6xl">
              What the vets <span className="italic">actually</span> stock.
            </h1>
            <p className="mt-4 max-w-xl text-muted-foreground">
              These are not influencer picks. We collect notes from practicing
              veterinarians across small-animal, internal medicine, and
              dermatology — then publish their reasoning, in their words.
            </p>
            <div className="mt-6 flex gap-2 rounded-full border border-border bg-card p-1">
              {(["all", "dog", "cat"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`rounded-full px-4 py-1.5 text-sm capitalize transition-colors ${
                    tab === t
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t === "all" ? "All pets" : t}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <Image
                src={vetScene}
                width={1280}
                height={800}
                alt="Veterinarian holding a happy dog"
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {list.map((v) => (
            <li
              key={v.brand}
              className="group rounded-3xl border border-border bg-card p-6 transition-transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-2xl">{v.brand}</h2>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest ${
                        v.species === "dog"
                          ? "bg-primary/15 text-primary"
                          : v.species === "cat"
                          ? "bg-clay/15 text-clay"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {v.species === "both" ? "Dog & Cat" : v.species}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {v.reason}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Score
                  </p>
                  <p className="font-display text-3xl text-primary tabular-nums">
                    {v.ingredientScore}
                  </p>
                </div>
              </div>

              <p className="mt-5 border-l-2 border-primary/40 pl-4 text-sm italic">
                &ldquo;{v.noteByVet}&rdquo;
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                — {v.vetName} · {v.vetCredentials}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 rounded-3xl border border-border bg-card p-6 text-sm text-muted-foreground">
          <p>
            Want the full ranked list with prices?{" "}
            <Link href="/dashboard" className="text-primary hover:underline">
              Open the dashboard
            </Link>{" "}
            and toggle &quot;Vet-recommended&quot; under filters.
          </p>
        </div>
      </section>
    </div>
  );
}
