// app/recalls/page.tsx
"use client";
import { useMemo, useState, useEffect } from "react";
import { RECALLS, type Recall } from "@/lib/data";

// ─── FDA API types ────────────────────────────────────────────────────────────

interface FdaRecallResult {
  recall_number: string;
  product_description: string;
  recalling_firm: string;
  reason_for_recall: string;
  status: string;
  recall_initiation_date: string;
  product_type: string;
  classification: string; // "Class I" | "Class II" | "Class III"
  voluntary_mandated: string;
  distribution_pattern: string;
}

interface NormalizedRecall {
  id: string;
  brand: string;
  product: string;
  reason: string;
  date: string;
  severity: Recall["severity"];
  resolved: boolean;
  species: Recall["species"];
  affected: string;
  source: "fda" | "local" | "demo";
  classification?: string;
}

// ─── FDA severity mapping ─────────────────────────────────────────────────────

function fdaClassToSeverity(classification: string): Recall["severity"] {
  if (classification.includes("I")) return "critical";
  if (classification.includes("II")) return "warning";
  return "advisory";
}

function guessSpecies(description: string, reason: string): Recall["species"] {
  const text = (description + " " + reason).toLowerCase();
  const hasCat = /cat|feline|kitten/.test(text);
  const hasDog = /dog|canine|puppy/.test(text);
  if (hasCat && hasDog) return "both";
  if (hasCat) return "cat";
  if (hasDog) return "dog";
  return "both";
}

function extractBrand(productDescription: string, firm: string): string {
  // Try firm name first, then first word of product
  if (firm && firm.length < 40) return firm.split(/[,.(]/)[0].trim();
  return productDescription.split(" ").slice(0, 2).join(" ");
}

// ─── Fetch from FDA open API ──────────────────────────────────────────────────

async function fetchFdaRecalls(): Promise<NormalizedRecall[]> {
  try {
    // FDA OpenFDA animal & veterinary enforcement endpoint
    const url =
      "https://api.fda.gov/animalandveterinary/event.json?" +
      new URLSearchParams({
        search: 'animal.species:"dog" OR animal.species:"cat"',
        limit: "20",
        sort: "date_received:desc",
      });

    // Primary: try animal & vet events
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });

    if (!res.ok) throw new Error("FDA animal events failed");
    // This endpoint returns adverse events, not recalls. Use enforcement instead:
    throw new Error("Use enforcement endpoint");
  } catch {
    // Use the enforcement/recall endpoint filtered to animal food
    try {
      const enfUrl =
        "https://api.fda.gov/food/enforcement.json?" +
        new URLSearchParams({
          search:
            'product_description:"pet" OR product_description:"dog" OR product_description:"cat"',
          limit: "25",
          sort: "recall_initiation_date:desc",
        });

      const enfRes = await fetch(enfUrl, { signal: AbortSignal.timeout(8000) });
      if (!enfRes.ok) throw new Error("FDA enforcement failed");

      const data = await enfRes.json();
      const results: FdaRecallResult[] = data.results ?? [];

      return results.map(
        (r): NormalizedRecall => ({
          id:
            r.recall_number ?? `FDA-${Math.random().toString(36).slice(2, 8)}`,
          brand: extractBrand(r.product_description, r.recalling_firm),
          product: r.product_description?.slice(0, 80) ?? "Unknown product",
          reason: r.reason_for_recall ?? "No reason specified",
          date: r.recall_initiation_date
            ? r.recall_initiation_date.replace(
                /(\d{4})(\d{2})(\d{2})/,
                "$1-$2-$3"
              )
            : "Unknown",
          severity: fdaClassToSeverity(r.classification ?? "Class III"),
          resolved:
            r.status?.toLowerCase().includes("terminat") ||
            r.status?.toLowerCase().includes("complet") ||
            false,
          species: guessSpecies(
            r.product_description ?? "",
            r.reason_for_recall ?? ""
          ),
          affected:
            r.distribution_pattern ?? "Distribution pattern not specified",
          source: "fda",
          classification: r.classification,
        })
      );
    } catch {
      return [];
    }
  }
}

// ─── Merge FDA + local recalls ────────────────────────────────────────────────

function mergeRecalls(
  local: Recall[],
  fda: NormalizedRecall[]
): NormalizedRecall[] {
  const localNormalized: NormalizedRecall[] = local.map((r) => ({
    ...r,
    source: "local" as const,
  }));

  // Dedupe by brand+date
  const seen = new Set(localNormalized.map((r) => `${r.brand}:${r.date}`));
  const newFda = fda.filter((r) => !seen.has(`${r.brand}:${r.date}`));

  return [
    ...localNormalized.filter((r) => !r.resolved), // active local first
    ...newFda.filter((r) => !r.resolved), // active FDA
    ...localNormalized.filter((r) => r.resolved), // resolved local
    ...newFda.filter((r) => r.resolved), // resolved FDA
  ];
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function RecallsPage() {
  const [filter, setFilter] = useState<"all" | "dog" | "cat" | "active">("all");
  const [sev, setSev] = useState<"all" | Recall["severity"]>("all");
  const [sourceFilter, setSourceFilter] = useState<"all" | "fda" | "local">(
    "all"
  );

  const [fdaState, setFdaState] = useState<{
    loading: boolean;
    isDemo: boolean;
    recalls: NormalizedRecall[];
    error: string | null;
    lastFetched: string | null;
  }>({
    loading: true,
    isDemo: false,
    recalls: [],
    error: null,
    lastFetched: null,
  });

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setFdaState((s) => ({ ...s, loading: true, error: null }));
      const fda = await fetchFdaRecalls();
      if (cancelled) return;

      if (fda.length === 0) {
        // Fallback: use local data as "demo"
        const demo = RECALLS.map(
          (r): NormalizedRecall => ({ ...r, source: "demo" as const })
        );
        setFdaState({
          loading: false,
          isDemo: true,
          recalls: demo,
          error: null,
          lastFetched: new Date().toLocaleTimeString(),
        });
      } else {
        setFdaState({
          loading: false,
          isDemo: false,
          recalls: mergeRecalls(RECALLS, fda),
          error: null,
          lastFetched: new Date().toLocaleTimeString(),
        });
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const allRecalls = fdaState.recalls;

  const list = useMemo(() => {
    return allRecalls
      .filter((r) => {
        if (filter === "active") return !r.resolved;
        if (filter === "dog")
          return r.species === "dog" || r.species === "both";
        if (filter === "cat")
          return r.species === "cat" || r.species === "both";
        return true;
      })
      .filter((r) => (sev === "all" ? true : r.severity === sev))
      .filter((r) =>
        sourceFilter === "all" ? true : r.source === sourceFilter
      );
  }, [allRecalls, filter, sev, sourceFilter]);

  const active = allRecalls.filter((r) => !r.resolved).length;
  const critical = allRecalls.filter((r) => r.severity === "critical").length;
  const fdaCount = allRecalls.filter((r) => r.source === "fda").length;

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
      {/* API status banner */}
      <div
        className={`mb-8 flex items-center gap-3 rounded-2xl border px-4 py-3 ${
          fdaState.loading
            ? "border-border bg-muted/30"
            : fdaState.isDemo
            ? "border-warn/40 bg-warn/10"
            : "border-good/40 bg-good/10"
        }`}
      >
        {fdaState.loading ? (
          <>
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Fetching FDA recall data…
            </span>
          </>
        ) : fdaState.isDemo ? (
          <>
            <span className="text-warn text-lg">⚠</span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-warn">
                Demo data — FDA API unavailable
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Showing local seed data. Live data pulls from
                api.fda.gov/food/enforcement.json nightly.
              </p>
            </div>
          </>
        ) : (
          <>
            <span className="text-good text-lg">✓</span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-good">
                Live FDA data — {fdaCount} records from api.fda.gov
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Last fetched at {fdaState.lastFetched} · Source: FDA Food
                Enforcement Endpoint
              </p>
            </div>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-clay">
            Recall room
          </p>
          <h1 className="mt-2 font-display text-5xl md:text-6xl">
            What got pulled.{" "}
            <span className="italic text-clay">When. Why.</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            We pull the FDA enforcement feed and cross-reference against every
            brand we track. Active recalls float to the top.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <Stat k="Total" v={String(allRecalls.length)} />
            <Stat k="Active" v={String(active)} accent="bad" />
            <Stat k="Critical" v={String(critical)} accent="warn" />
          </div>

          {/* Source breakdown */}
          <div className="mt-6 rounded-2xl border border-border bg-card p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
              Data sources
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      fdaState.isDemo ? "bg-warn" : "bg-good"
                    }`}
                  />
                  FDA api.fda.gov
                </span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {fdaCount} records
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Local / verified
                </span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {RECALLS.length} records
                </span>
              </div>
            </div>
          </div>

          {/* FDA Classification guide */}
          <div className="mt-6 rounded-2xl border border-border bg-card p-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
              FDA classification guide
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex gap-2">
                <span className="rounded-full bg-bad/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-bad shrink-0">
                  Class I
                </span>
                <span className="text-muted-foreground">
                  Serious adverse health consequences or death likely
                </span>
              </li>
              <li className="flex gap-2">
                <span className="rounded-full bg-warn/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-warn shrink-0">
                  Class II
                </span>
                <span className="text-muted-foreground">
                  May cause temporary adverse health, probability of serious
                  consequences is remote
                </span>
              </li>
              <li className="flex gap-2">
                <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground shrink-0">
                  Class III
                </span>
                <span className="text-muted-foreground">
                  Not likely to cause adverse health consequences
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          {/* Filters */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Species
              </span>
              {(["all", "dog", "cat", "active"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-3 py-1 text-xs capitalize transition-colors ${
                    filter === f
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f === "dog"
                    ? "🐕 Dog"
                    : f === "cat"
                    ? "🐈 Cat"
                    : f === "active"
                    ? "⚡ Active"
                    : "All"}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Severity
              </span>
              {(["all", "critical", "warning", "advisory"] as const).map(
                (f) => (
                  <button
                    key={f}
                    onClick={() => setSev(f)}
                    className={`rounded-full px-3 py-1 text-xs capitalize transition-colors ${
                      sev === f
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {f}
                  </button>
                )
              )}
              <span className="mx-1 text-muted-foreground">·</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Source
              </span>
              {(["all", "fda", "local"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setSourceFilter(f)}
                  className={`rounded-full px-3 py-1 text-xs uppercase transition-colors ${
                    sourceFilter === f
                      ? "bg-primary/80 text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-4 space-y-3">
            {fdaState.loading &&
              Array.from({ length: 4 }).map((_, i) => (
                <li
                  key={i}
                  className="h-24 animate-pulse rounded-2xl border border-border bg-card"
                />
              ))}

            {!fdaState.loading &&
              list.map((r) => <RecallCard key={r.id} recall={r} />)}
          </ul>

          {!fdaState.loading && list.length === 0 && (
            <p className="mt-6 rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
              No recalls match your filters. That&apos;s a good thing. 🎉
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Recall card ──────────────────────────────────────────────────────────────

function RecallCard({ recall: r }: { recall: NormalizedRecall }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <li className="rounded-2xl border border-border bg-card transition-colors hover:border-primary/40">
      <button
        onClick={() => setExpanded((o) => !o)}
        className="w-full p-5 text-left"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
                  r.severity === "critical"
                    ? "bg-bad/20 text-bad"
                    : r.severity === "warning"
                    ? "bg-warn/20 text-warn"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {r.severity}
              </span>
              {r.classification && (
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {r.classification}
                </span>
              )}
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {r.date} · {r.id}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {r.species === "dog" ? "🐕" : r.species === "cat" ? "🐈" : "🐾"}{" "}
                {r.species}
              </span>
              {/* Source badge */}
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest ${
                  r.source === "fda"
                    ? "bg-primary/10 text-primary"
                    : r.source === "demo"
                    ? "bg-warn/10 text-warn"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {r.source === "fda"
                  ? "FDA live"
                  : r.source === "demo"
                  ? "demo"
                  : "verified"}
              </span>
            </div>
            <h3 className="mt-2 font-display text-xl">
              {r.brand}{" "}
              <span className="text-muted-foreground">
                —{" "}
                {r.product.length > 60
                  ? r.product.slice(0, 60) + "…"
                  : r.product}
              </span>
            </h3>
            <p className="mt-1 text-sm line-clamp-2">{r.reason}</p>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <span
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
                r.resolved ? "bg-good/15 text-good" : "bg-bad/15 text-bad"
              }`}
            >
              {r.resolved ? "Resolved" : "Active"}
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              {expanded ? "▲" : "▼"}
            </span>
          </div>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-border px-5 pb-5 pt-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                Full reason
              </p>
              <p className="text-sm">{r.reason}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                Affected distribution
              </p>
              <p className="text-sm text-muted-foreground">{r.affected}</p>
            </div>
          </div>
          {r.source === "fda" && (
            <a
              href={`https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-primary hover:underline"
            >
              View on FDA.gov ↗
            </a>
          )}
        </div>
      )}
    </li>
  );
}

// ─── Stat ─────────────────────────────────────────────────────────────────────

function Stat({
  k,
  v,
  accent,
}: {
  k: string;
  v: string;
  accent?: "bad" | "warn";
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {k}
      </p>
      <p
        className={`mt-1 font-display text-3xl tabular-nums ${
          accent === "bad" ? "text-bad" : accent === "warn" ? "text-warn" : ""
        }`}
      >
        {v}
      </p>
    </div>
  );
}
