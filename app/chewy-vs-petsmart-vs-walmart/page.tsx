import { generateMetadata } from "@/lib/seo";
import SeoPageLayout from "@/components/SeoPageLayout";

export const metadata = generateMetadata({
  title: "Chewy vs PetSmart vs Walmart vs Costco – Pet Food Price Comparison 2024",
  description:
    "Side-by-side comparison of Chewy, PetSmart, Walmart, and Costco for pet food. We compare prices, selection, shipping, returns, and loyalty programs to find the best place to buy pet food.",
  path: "/chewy-vs-petsmart-vs-walmart",
  keywords: [
    "Chewy vs PetSmart",
    "Chewy vs Walmart pet food",
    "best place to buy pet food",
    "Chewy vs Costco dog food",
    "PetSmart vs Chewy prices",
    "where to buy pet food online",
    "Chewy Autoship discount",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Chewy cheaper than PetSmart?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Chewy is often cheaper than PetSmart, especially with the Autoship discount (5-10% off). PetSmart's Treats loyalty program can close the gap for frequent shoppers. For large bags of major brands, Costco typically beats both.",
      },
    },
    {
      "@type": "Question",
      name: "Does Chewy have better prices than Amazon for pet food?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Chewy typically matches or beats Amazon for most pet food brands, and Chewy's Autoship is often more competitive than Amazon's Subscribe & Save for pet-specific items. Chewy also offers free shipping at a lower threshold ($49 vs Amazon's $25-35).",
      },
    },
  ],
};

export default function StoreComparisonPage() {
  return (
    <SeoPageLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="seo-hero">
        <div className="seo-badge">2024 Store Showdown</div>
        <h1>Chewy vs PetSmart vs<br />Walmart vs Costco</h1>
        <p>We compared all four major pet food retailers across price, selection, shipping, and loyalty programs. Here's who wins.</p>
        <a href="/" className="seo-cta-btn">See Today's Prices →</a>
      </div>

      <div className="seo-content">
        <h2>Overall Winner by Category</h2>

        <table className="comparison-table">
          <thead>
            <tr><th>Category</th><th>Winner</th><th>Runner-Up</th></tr>
          </thead>
          <tbody>
            <tr><td>Lowest Base Price</td><td><span className="badge-green">Costco</span></td><td>Walmart</td></tr>
            <tr><td>Best Subscription Price</td><td><span className="badge-green">Chewy (Autoship)</span></td><td>PetSmart (Repeat Delivery)</td></tr>
            <tr><td>Best Selection</td><td><span className="badge-green">Chewy</span></td><td>PetSmart</td></tr>
            <tr><td>Best for Prescription Food</td><td><span className="badge-green">Chewy / PetSmart</span></td><td>—</td></tr>
            <tr><td>Fastest Delivery</td><td><span className="badge-green">Chewy (1-2 days)</span></td><td>Walmart (same day+)</td></tr>
            <tr><td>Best Return Policy</td><td><span className="badge-green">Chewy</span></td><td>Costco</td></tr>
            <tr><td>Best Loyalty Program</td><td><span className="badge-green">PetSmart Treats</span></td><td>Chewy Autoship</td></tr>
          </tbody>
        </table>

        <h2>Chewy — The Online Pet Food Leader</h2>

        <h3>What Makes Chewy Stand Out</h3>
        <ul>
          <li><strong>Selection:</strong> 2,000+ pet food SKUs — the largest online selection</li>
          <li><strong>Autoship:</strong> 5% off first order, 5–10% off recurring orders; skip or cancel anytime</li>
          <li><strong>Free shipping:</strong> On all orders $49+ (most pet food qualifies)</li>
          <li><strong>Returns:</strong> Industry-leading 365-day return policy; often doesn't even require returning the product</li>
          <li><strong>Pharmacy:</strong> Prescription food and medications available with vet script</li>
          <li><strong>Customer service:</strong> 24/7 phone and chat, consistently rated #1 in pet retail</li>
        </ul>

        <h3>Chewy Drawbacks</h3>
        <ul>
          <li>No physical stores (can't pick up same day)</li>
          <li>Pricing without Autoship can be higher than Costco</li>
          <li>Some brands exclusive to physical retail</li>
        </ul>

        <h2>PetSmart — Best for In-Store Experience</h2>

        <h3>What Makes PetSmart Stand Out</h3>
        <ul>
          <li><strong>Treats loyalty program:</strong> Earn points on every purchase; $5 reward per 100 points</li>
          <li><strong>Physical locations:</strong> 1,650+ stores in the US and Canada</li>
          <li><strong>Vet clinics:</strong> Banfield Pet Hospital locations inside many stores</li>
          <li><strong>Repeat Delivery:</strong> 5% off subscription orders, stacks with Treats rewards</li>
          <li><strong>Same-day pickup:</strong> Available at most locations via app</li>
        </ul>

        <h3>PetSmart Drawbacks</h3>
        <ul>
          <li>Retail prices are typically the highest of the four retailers</li>
          <li>Smaller online selection than Chewy</li>
          <li>Loyalty rewards take time to accumulate</li>
        </ul>

        <h2>Walmart — Best for Budget Brands</h2>

        <h3>What Makes Walmart Stand Out</h3>
        <ul>
          <li><strong>Lowest prices on budget brands:</strong> Ol' Roy, Alpo, Friskies, Meow Mix</li>
          <li><strong>Free shipping:</strong> On orders $35+ (or Walmart+)</li>
          <li><strong>Same-day delivery:</strong> Available in most metro areas</li>
          <li><strong>Rollback sales:</strong> Regular temporary price reductions on major brands</li>
          <li><strong>No membership required</strong></li>
        </ul>

        <h3>Walmart Drawbacks</h3>
        <ul>
          <li>Limited premium brand selection online</li>
          <li>No prescription food</li>
          <li>No meaningful loyalty program for pet food</li>
          <li>In-store selection varies significantly by location</li>
        </ul>

        <h2>Costco — Best Price-Per-Pound</h2>

        <h3>What Makes Costco Stand Out</h3>
        <ul>
          <li><strong>Lowest per-ounce price</strong> on large bags of Purina, Pedigree, and Kirkland brands</li>
          <li><strong>Kirkland Signature pet food</strong> — made by Diamond Pet Foods, excellent value</li>
          <li><strong>Return policy:</strong> 100% satisfaction guarantee, no time limit</li>
          <li><strong>Instacart delivery</strong> available for same-day from Costco</li>
        </ul>

        <h3>Costco Drawbacks</h3>
        <ul>
          <li><strong>Membership required</strong> ($65/year for Gold Star)</li>
          <li>Limited brand selection — primarily major brands in large sizes only</li>
          <li>No prescription food, no specialty diets</li>
          <li>Must buy very large bags (30–50 lbs) to get best prices</li>
          <li>Online Costco.com selection is smaller than in-warehouse</li>
        </ul>

        <div className="info-card">
          <div className="info-card-title">🏆 Our Recommendation</div>
          <p style={{margin:0}}>For most pet owners, the winning combo is: <strong>Costco for large bags of mainstream brands</strong> (Purina, Pedigree, Kirkland) + <strong>Chewy Autoship for premium or specialty brands</strong> (Hill's, Royal Canin, prescription diets). This combination covers the best price for most situations.</p>
        </div>

        <h2>Side-by-Side Policy Comparison</h2>

        <table className="comparison-table">
          <thead>
            <tr><th>Policy</th><th>Chewy</th><th>PetSmart</th><th>Walmart</th><th>Costco</th></tr>
          </thead>
          <tbody>
            <tr><td>Free Shipping Threshold</td><td>$49</td><td>$49</td><td>$35</td><td>Members only</td></tr>
            <tr><td>Return Window</td><td>365 days</td><td>60 days</td><td>90 days</td><td>No limit</td></tr>
            <tr><td>Subscription Discount</td><td>5–10%</td><td>5%</td><td>5% (W+)</td><td>None</td></tr>
            <tr><td>Rx Food Available</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td></tr>
            <tr><td>Loyalty Program</td><td>Limited</td><td>Treats (strong)</td><td>None</td><td>None</td></tr>
            <tr><td>Price Match</td><td>No</td><td>No</td><td>Yes (limited)</td><td>No</td></tr>
          </tbody>
        </table>

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <div className="faq-q">Is Chewy reliable for pet food delivery?</div>
          <p className="faq-a">Chewy consistently earns top marks for delivery speed and reliability. Most standard orders ship in 1–2 business days. Autoship orders are very reliable — you'll get an email 3–5 days before shipping and can easily skip or change your order.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Can I return opened pet food?</div>
          <p className="faq-a">Yes at most retailers. Chewy's 365-day return policy covers opened food if your pet didn't like it — they often tell you to donate it to a local shelter and still issue the refund. PetSmart accepts returns of opened food within 60 days. Costco accepts returns with no time limit.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Does Chewy sell expired pet food?</div>
          <p className="faq-a">Chewy maintains strict quality controls and has a good reputation for freshness. If you ever receive expired product, Chewy's 24/7 customer service will replace it immediately. This is rare — their high volume means fast turnover.</p>
        </div>

        <div className="highlight-box">
          <strong style={{display:'block', marginBottom:8, fontSize:'1.05rem'}}>Compare all four stores in one click</strong>
          <p style={{margin:'0 0 16px', color:'#4A3828'}}>PetFood.bot pulls live prices from Chewy, PetSmart, Walmart, and Costco daily. Search your pet's brand and see instantly where the cheapest price is today.</p>
          <a href="/" className="seo-cta-btn">Compare Prices Now →</a>
        </div>
      </div>
    </SeoPageLayout>
  );
}
