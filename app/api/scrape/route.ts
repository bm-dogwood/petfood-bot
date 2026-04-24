// app/api/scrape/route.ts
// Server-side scrape proxy for Chewy and PetSmart.
// Called by the compare-client for live pricing.
//
// Because scraping is subject to TOS and rate-limits, this route:
//  1. Tries a lightweight fetch of the search results page
//  2. Parses price from JSON-LD or meta tags
//  3. Returns { price: number, source, url } on success
//  4. Returns 404 if not found (client then shows demo data)
//
// NOTE: Add a rotating User-Agent / proxy service (e.g. Bright Data) for
// production reliability. This basic implementation works in development.

import { NextRequest, NextResponse } from "next/server";

const UA =
  "Mozilla/5.0 (compatible; PawPriceBot/1.0; +https://pawprice.app/bot)";

// ─── Chewy scraper ────────────────────────────────────────────────────────────

async function scrapeChewyCheap(
  brand: string,
  product: string
): Promise<number | null> {
  try {
    const query = encodeURIComponent(`${brand} ${product}`);
    const searchUrl = `https://www.chewy.com/s?query=${query}&rh=c%3A288`;

    const res = await fetch(searchUrl, {
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
      signal: AbortSignal.timeout(7000),
    });

    if (!res.ok) return null;
    const html = await res.text();

    // Method 1: JSON-LD structured data
    const jsonLdMatch = html.match(
      /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi
    );
    if (jsonLdMatch) {
      for (const block of jsonLdMatch) {
        try {
          const json = block.replace(/<[^>]+>/g, "");
          const data = JSON.parse(json);
          const items = Array.isArray(data) ? data : [data];
          for (const item of items) {
            const price =
              item?.offers?.price ?? item?.offers?.[0]?.price ?? item?.price;
            if (typeof price === "number" && price > 0) return price;
            if (typeof price === "string" && !isNaN(parseFloat(price)))
              return parseFloat(price);
          }
        } catch {
          // continue
        }
      }
    }

    // Method 2: data-price attribute pattern
    const dataPriceMatch = html.match(/data-price="([\d.]+)"/);
    if (dataPriceMatch) return parseFloat(dataPriceMatch[1]);

    // Method 3: "sale-price" span
    const salePriceMatch = html.match(
      /class="[^"]*sale-price[^"]*"[^>]*>\s*\$([\d,.]+)/
    );
    if (salePriceMatch) return parseFloat(salePriceMatch[1].replace(",", ""));

    // Method 4: og:price meta tag
    const ogPriceMatch = html.match(
      /<meta[^>]+property="product:price:amount"[^>]+content="([\d.]+)"/
    );
    if (ogPriceMatch) return parseFloat(ogPriceMatch[1]);

    return null;
  } catch {
    return null;
  }
}

// ─── PetSmart scraper ─────────────────────────────────────────────────────────

async function scrapePetSmartPrice(
  brand: string,
  product: string
): Promise<number | null> {
  try {
    const query = encodeURIComponent(`${brand} ${product}`);
    const searchUrl = `https://www.petsmart.com/search?q=${query}`;

    const res = await fetch(searchUrl, {
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
      signal: AbortSignal.timeout(7000),
    });

    if (!res.ok) return null;
    const html = await res.text();

    // Method 1: JSON-LD
    const jsonLdMatch = html.match(
      /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi
    );
    if (jsonLdMatch) {
      for (const block of jsonLdMatch) {
        try {
          const json = block.replace(/<[^>]+>/g, "");
          const data = JSON.parse(json);
          const items = Array.isArray(data) ? data : [data];
          for (const item of items) {
            const price =
              item?.offers?.lowPrice ??
              item?.offers?.price ??
              item?.offers?.[0]?.price;
            if (typeof price === "number" && price > 0) return price;
            if (typeof price === "string" && !isNaN(parseFloat(price)))
              return parseFloat(price);
          }
        } catch {
          // continue
        }
      }
    }

    // Method 2: PetSmart-specific price pattern
    const priceMatch = html.match(
      /class="[^"]*product-price[^"]*"[^>]*>\s*\$([\d,.]+)/
    );
    if (priceMatch) return parseFloat(priceMatch[1].replace(",", ""));

    // Method 3: data attribute
    const dataMatch = html.match(/["']price["']\s*:\s*([\d.]+)/);
    if (dataMatch) return parseFloat(dataMatch[1]);

    return null;
  } catch {
    return null;
  }
}

// ─── Route handler ────────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const retailer = searchParams.get("retailer") as "chewy" | "petsmart" | null;
  const brand = searchParams.get("brand") ?? "";
  const product = searchParams.get("product") ?? "";

  if (!retailer || !brand || !product) {
    return NextResponse.json(
      { error: "Missing required params: retailer, brand, product" },
      { status: 400 }
    );
  }

  let price: number | null = null;

  try {
    if (retailer === "chewy") {
      price = await scrapeChewyCheap(brand, product);
    } else if (retailer === "petsmart") {
      price = await scrapePetSmartPrice(brand, product);
    } else {
      return NextResponse.json({ error: "Unknown retailer" }, { status: 400 });
    }
  } catch (e) {
    return NextResponse.json(
      { error: "Scrape failed", detail: String(e) },
      { status: 502 }
    );
  }

  if (price === null) {
    return NextResponse.json(
      { error: "Price not found — site structure may have changed" },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      price,
      retailer,
      brand,
      product,
      fetchedAt: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        // Cache for 1 hour to avoid hammering retailers
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
      },
    }
  );
}
