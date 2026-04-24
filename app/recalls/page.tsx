// app/recalls/page.tsx
"use client";
import { useMemo, useState } from "react";
import { RECALLS, type Recall } from "@/lib/data";

export default function RecallsPage() {
  const [filter, setFilter] = useState<"all" | "dog" | "cat" | "active">("all");
  const [sev, setSev] = useState<"all" | Recall["severity"]>("all");

  const list = useMemo(() => {
    return RECALLS.filter((r) => {
      if (filter === "active") return !r.resolved;
      if (filter === "dog") return r.species === "dog" || r.species === "both";
      if (filter === "cat") return r.species === "cat" || r.species === "both";
      return true;
    }).filter((r) => (sev === "all" ? true : r.severity === sev));
  }, [filter, sev]);

  const active = RECALLS.filter((r) => !r.resolved).length;
  const critical = RECALLS.filter((r) => r.severity === "critical").length;

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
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
            We pull the FDA / CFIA feeds nightly and cross-reference them
            against every brand we track. Active recalls float to the top.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <Stat k="Total" v={String(RECALLS.length)} />
            <Stat k="Active" v={String(active)} accent="bad" />
            <Stat k="Critical" v={String(critical)} accent="warn" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Filter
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
                {f}
              </button>
            ))}
            <span className="mx-2 text-muted-foreground">·</span>
            {(["all", "critical", "warning", "advisory"] as const).map((f) => (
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
            ))}
          </div>

          <ul className="mt-4 space-y-3">
            {list.map((r) => (
              <li
                key={r.id}
                className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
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
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {r.date} · {r.id} · {r.species}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl">
                      {r.brand}{" "}
                      <span className="text-muted-foreground">
                        — {r.product}
                      </span>
                    </h3>
                    <p className="mt-1 text-sm">{r.reason}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {r.affected}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
                      r.resolved ? "bg-good/15 text-good" : "bg-bad/15 text-bad"
                    }`}
                  >
                    {r.resolved ? "Resolved" : "Active"}
                  </span>
                </div>
              </li>
            ))}
          </ul>
          {list.length === 0 && (
            <p className="mt-6 rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
              No recalls match your filters. That&apos;s a good thing.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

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
