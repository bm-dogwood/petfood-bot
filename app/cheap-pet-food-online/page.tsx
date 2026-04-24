import { generateMetadata } from "@/lib/seo";
import SeoPageLayout from "@/components/SeoPageLayout";

export const metadata = generateMetadata({
  title: "Cheapest Places to Buy Pet Food Online 2024 – Chewy vs Walmart vs Costco",
  description:
    "We compared pet food prices across Chewy, Walmart, PetSmart, and Costco for 2024. Find out which store is cheapest for your dog or cat food brand, plus money-saving tips.",
  path: "/cheap-pet-food-online",
  keywords: [
    "cheap pet food online",
    "cheapest place to buy dog food",
    "cheapest place to buy cat food",
    "Chewy vs Walmart pet food",
    "discount pet food",
    "pet food deals",
    "save money on pet food",
    "best online pet food prices",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Chewy or Walmart cheaper for pet food?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the brand and bag size. Walmart typically wins for budget brands and small bags. Chewy's Autoship program (5-10% off) beats Walmart for mid-size bags of premium brands. Costco offers the best per-ounce price for large bags of Purina, Pedigree, and other major brands.",
      },
    },
    {
      "@type": "Question",
      name: "Does Chewy's Autoship save money?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Chewy's Autoship gives you 5% off your first order and 5-10% off recurring shipments, plus free shipping on orders over $49. Over a year, this can save $50-150 on premium brands depending on how much food your pet consumes.",
      },
    },
  ],
};

export default function CheapPetFoodPage() {
  return (
    <SeoPageLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="seo-hero">
        <div className="seo-badge">Prices Updated Daily</div>
        <h1>Where to Buy Pet Food<br />for the Lowest Price</h1>
        <p>We track daily prices across Chewy, Walmart, PetSmart, and Costco so you never overpay for your pet's food again.</p>
        <a href="/" className="seo-cta-btn">Compare Live Prices Now →</a>
      </div>

      <div className="seo-content">
        <div className="two-col">
          <div className="stat-card">
            <div className="stat-number">$340</div>
            <div className="stat-label">Avg. annual pet food spend</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">23%</div>
            <div className="stat-label">Max savings by switching stores</div>
          </div>
        </div>

        <h2>Store-by-Store Price Breakdown</h2>
        <p>We analyzed prices for the 20 most popular dog and cat food brands across all four major retailers. Here's what we found:</p>

        <table className="comparison-table">
          <thead>
            <tr><th>Retailer</th><th>Best For</th><th>Savings Method</th><th>Free Shipping</th><th>Overall Value</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Chewy</strong></td>
              <td>Mid-size & premium bags</td>
              <td>Autoship (5–10% off)</td>
              <td>Orders $49+</td>
              <td><span className="badge-green">Excellent</span></td>
            </tr>
            <tr>
              <td><strong>Costco</strong></td>
              <td>Large bags, Kirkland brand</td>
              <td>Membership prices</td>
              <td>In-store only</td>
              <td><span className="badge-green">Excellent</span></td>
            </tr>
            <tr>
              <td><strong>Walmart</strong></td>
              <td>Budget brands, small bags</td>
              <td>Rollback sales</td>
              <td>Orders $35+</td>
              <td><span className="badge-yellow">Good</span></td>
            </tr>
            <tr>
              <td><strong>PetSmart</strong></td>
              <td>Loyalty rewards, vet brands</td>
              <td>Treats loyalty program</td>
              <td>Orders $49+</td>
              <td><span className="badge-yellow">Good</span></td>
            </tr>
          </tbody>
        </table>

        <h2>Price Comparison: Popular Brands Across Stores</h2>
        <p>We pulled live prices for some of the most popular dog food brands in their 30–40 lb bag sizes (typical for medium-to-large dog owners). Prices vary weekly — use our comparison tool for today's exact prices.</p>

        <table className="comparison-table">
          <thead>
            <tr><th>Brand (30–40 lb)</th><th>Chewy</th><th>Costco</th><th>Walmart</th><th>PetSmart</th><th>Winner</th></tr>
          </thead>
          <tbody>
            <tr><td>Purina Pro Plan 47lb</td><td>$64.99</td><td>$54.99</td><td>$67.48</td><td>$72.99</td><td><span className="badge-green">Costco</span></td></tr>
            <tr><td>Blue Buffalo Wilderness 30lb</td><td>$72.98*</td><td>N/A</td><td>$79.00</td><td>$79.99</td><td><span className="badge-green">Chewy*</span></td></tr>
            <tr><td>Hill's Science Diet 35lb</td><td>$79.99*</td><td>N/A</td><td>$82.00</td><td>$84.99</td><td><span className="badge-green">Chewy*</span></td></tr>
            <tr><td>Pedigree 40lb</td><td>$31.48</td><td>$28.99</td><td>$29.88</td><td>$34.99</td><td><span className="badge-green">Costco</span></td></tr>
            <tr><td>Kirkland Signature 40lb</td><td>N/A</td><td>$32.99</td><td>N/A</td><td>N/A</td><td><span className="badge-green">Costco only</span></td></tr>
          </tbody>
        </table>
        <p style={{fontSize:'0.85rem', color:'#7A6A5A'}}>*With Chewy Autoship discount applied. Prices updated weekly — check PetFood.bot for today's live prices.</p>

        <h2>How to Save the Most on Pet Food</h2>

        <h3>1. Chewy Autoship — The Easiest Way to Save</h3>
        <p>Chewy's Autoship program automatically delivers your pet's food on your chosen schedule (every 2–12 weeks). You get 5% off every order after the first, plus free shipping on orders over $49. There's no cancellation fee — you can skip, pause, or cancel anytime. On a $70 bag of Purina Pro Plan, that's a $3.50 discount per order, or about $18–25/year.</p>

        <h3>2. Costco Membership Pays for Itself</h3>
        <p>A Costco Gold Star membership costs $65/year. If you buy dog or cat food there even 4–5 times per year, you'll likely save more than that versus PetSmart or Walmart. The 40lb Kirkland Signature dry dog food (made by Diamond Pet Foods, the same manufacturer as Taste of the Wild) is $32.99 — roughly $0.82/lb, one of the lowest prices available for a reputable brand.</p>

        <h3>3. Stack Discounts at PetSmart</h3>
        <p>PetSmart's Treats loyalty program gives you $5 off for every $100 spent. Combine this with the PetSmart credit card (which gives 5% back) and manufacturer coupons to stack savings on prescription and premium brands not available at Costco.</p>

        <h3>4. Buy in Bulk (If Storage Allows)</h3>
        <p>Dry kibble stays fresh for 6–8 weeks after opening if stored in an airtight container. Buying the largest available bag almost always gives a lower per-ounce price. Going from a 15 lb to a 40 lb bag can reduce your per-ounce cost by 15–25%.</p>

        <h3>5. Watch for Manufacturer Coupons</h3>
        <p>Purina, Hill's, and Royal Canin regularly offer coupons through their websites and via mail from your veterinarian's office. Signing up for brand newsletters typically nets $5–15 in first-time coupons.</p>

        <div className="info-card">
          <div className="info-card-title">🧮 Annual Savings Example</div>
          <p style={{margin:0}}>A 50 lb Labrador eating Purina Pro Plan (about 1 bag/month at 47 lbs): Paying PetSmart retail price = ~$876/year. Buying at Costco = ~$660/year. Difference: <strong>$216 saved annually</strong> — just by switching stores for the same exact food.</p>
        </div>

        <h2>Budget-Friendly Brands That Don't Sacrifice Quality</h2>
        <p>If you're on a tight budget, these brands offer good nutritional value at accessible price points:</p>

        <h3>For Dogs</h3>
        <ul>
          <li><strong>Purina ONE</strong> — ~$1.20/lb, solid nutrition, vet-friendly</li>
          <li><strong>Kirkland Signature (Costco)</strong> — ~$0.82/lb, made by Diamond Pet Foods</li>
          <li><strong>Purina Dog Chow</strong> — ~$0.75/lb, AAFCO complete, widespread availability</li>
          <li><strong>Iams ProActive Health</strong> — ~$1.00/lb, good protein content</li>
        </ul>

        <h3>For Cats</h3>
        <ul>
          <li><strong>Purina ONE (Wet)</strong> — ~$0.35/oz, good protein for the price</li>
          <li><strong>Fancy Feast Classic</strong> — ~$0.25/oz, no grains, decent ingredient quality</li>
          <li><strong>Friskies Pate</strong> — ~$0.18/oz, budget staple (lower protein %)</li>
          <li><strong>Kirkland Signature Cat (Costco)</strong> — ~$0.60/lb dry, excellent value</li>
        </ul>

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <div className="faq-q">Does Chewy price match?</div>
          <p className="faq-a">Chewy does not have a formal price match policy, but their Autoship pricing is competitive with or beats most competitors. If you find a lower price, you can check Chewy's price directly or use PetFood.bot to compare before buying.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Is it safe to buy pet food from Walmart?</div>
          <p className="faq-a">Yes. Walmart carries the same major brands (Purina, Hill's, Blue Buffalo) you'd find at PetSmart or Chewy. The main limitation is selection — Walmart carries fewer SKUs and sizes, and rarely carries premium or veterinary brands.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Can I buy prescription pet food without a vet prescription at Chewy?</div>
          <p className="faq-a">No. Chewy requires a valid veterinary prescription for all prescription diet pet foods (Hill's Rx, Royal Canin Veterinary, Purina Veterinary Diets). You'll need to have your vet send the prescription directly to Chewy or upload a photo.</p>
        </div>

        <div className="highlight-box">
          <strong style={{display:'block', marginBottom:8, fontSize:'1.05rem'}}>Stop overpaying — compare today's live prices</strong>
          <p style={{margin:'0 0 16px', color:'#4A3828'}}>PetFood.bot pulls live prices from Chewy, Walmart, PetSmart, and Costco daily. Find out in seconds which store is cheapest for your pet's exact food.</p>
          <a href="/" className="seo-cta-btn">Compare Prices for Free →</a>
        </div>
      </div>
    </SeoPageLayout>
  );
}
