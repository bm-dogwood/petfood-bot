import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Link from "next/link";

export const metadata: Metadata = {
  metadataBase: new URL("https://petfood.bot"),
  title: {
    default: "Petfood.bot — Honest pet food prices, ingredients & recalls",
    template: "%s — Petfood.bot",
  },
  description:
    "Compare dog and cat food across major retailers. Side-by-side brands, ingredient quality scores, recall history, and vet-recommended picks.",
  authors: [{ name: "Petfood.bot" }],
  openGraph: {
    title: "Petfood.bot — Pet food, decoded.",
    description:
      "Honest dog & cat food comparison. Ingredient scores, retailer pricing, recall history, vet picks.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="bg-background text-foreground">
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-pill text-primary-foreground shadow-glow transition-transform group-hover:rotate-12">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M7.5 8.5c1.1 0 2-1.3 2-3s-.9-3-2-3-2 1.3-2 3 .9 3 2 3Zm9 0c1.1 0 2-1.3 2-3s-.9-3-2-3-2 1.3-2 3 .9 3 2 3Zm-12 5c1.1 0 2-1.3 2-3s-.9-3-2-3-2 1.3-2 3 .9 3 2 3Zm15 0c1.1 0 2-1.3 2-3s-.9-3-2-3-2 1.3-2 3 .9 3 2 3ZM12 22c3 0 6-2 6-5 0-2.5-1.7-4-3-5.5-.7-.8-1.4-2-3-2s-2.3 1.2-3 2c-1.3 1.5-3 3-3 5.5 0 3 3 5 6 5Z" />
            </svg>
          </span>
          <span className="flex items-baseline gap-1">
            <span className="font-display text-xl tracking-tight">petfood</span>
            <span className="font-mono text-xs text-primary">.bot</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/compare">Compare</Link>
          <Link href="/recalls">Recalls</Link>
          <Link href="/vet-picks">Vet picks</Link>
        </nav>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          Open dashboard
          <span aria-hidden>→</span>
        </Link>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-card/40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="flex items-baseline gap-1">
            <span className="font-display text-2xl">petfood</span>
            <span className="font-mono text-sm text-primary">.bot</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Independent pet food intelligence. Built by people who believe a
            label should mean something.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/dashboard" className="hover:text-primary">
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/compare" className="hover:text-primary">
                Compare brands
              </Link>
            </li>
            <li>
              <Link href="/recalls" className="hover:text-primary">
                Recall history
              </Link>
            </li>
            <li>
              <Link href="/vet-picks" className="hover:text-primary">
                Vet-recommended
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            About
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>Data sourced from public retailer feeds.</li>
            <li>Not affiliated with any retailer or brand.</li>
            <li>Recalls cross-checked against FDA notices.</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-5 py-5 text-xs text-muted-foreground md:flex-row md:items-center md:px-8">
          <span>
            © {new Date().getFullYear()} Petfood.bot — kibble & care, decoded.
          </span>
          <span className="font-mono">v1.0 · build 2025-q2</span>
        </div>
      </div>
    </footer>
  );
}
