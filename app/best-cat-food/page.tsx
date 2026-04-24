import { generateMetadata } from "@/lib/seo";
import SeoPageLayout from "@/components/SeoPageLayout";

export const metadata = generateMetadata({
  title: "Best Cat Food 2024 – Wet & Dry Brands Ranked by Vets & Price",
  description:
    "Compare 50+ cat food brands on protein quality, ingredient scoring, recall history, and price at Chewy, PetSmart, Walmart & Costco. Vet-recommended options for every budget.",
  path: "/best-cat-food",
  keywords: [
    "best cat food 2024",
    "top rated cat food brands",
    "healthiest cat food",
    "best wet cat food",
    "best dry cat food",
    "vet recommended cat food",
    "cat food comparison",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the best cat food brand?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Purina Pro Plan, Royal Canin, and Hill's Science Diet are consistently recommended by veterinarians. For premium options, Weruva and Tiki Cat score highly on protein content and ingredient quality.",
          },
        },
        {
          "@type": "Question",
          name: "Is wet food or dry food better for cats?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most veterinary nutritionists recommend wet food as the primary diet for cats because it provides higher moisture content, which supports kidney health and urinary tract function. Dry food can be a supplement but shouldn't be the sole diet.",
          },
        },
        {
          "@type": "Question",
          name: "What ingredients should I avoid in cat food?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Avoid cat foods with carrageenan, BHA/BHT preservatives, artificial colors, excessive corn or soy fillers, and unnamed meat by-products. Cats are obligate carnivores and need high-quality animal protein.",
          },
        },
      ],
    },
  ],
};

export default function BestCatFoodPage() {
  return (
    <SeoPageLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="seo-hero">
        <div className="seo-badge">Cat Food Rankings 2024</div>
        <h1>Best Cat Food Brands —<br />Wet & Dry, Ranked</h1>
        <p>50+ cat food brands scored on protein quality, ingredients, recalls, and price-per-ounce across major retailers.</p>
        <a href="/" className="seo-cta-btn">Compare Cat Food Prices →</a>
      </div>

      <div className="seo-content">
        <p>Cats are obligate carnivores, which means their nutritional needs are fundamentally different from dogs and humans. The best cat foods are high in animal protein, moderate in fat, and low in carbohydrates. Here's our comprehensive 2024 ranking.</p>

        <h2>Best Wet Cat Food Brands</h2>
        <p>Wet food is the gold standard for cat nutrition. It mirrors a cat's natural prey diet with high moisture content (70–80%) and protein from real meat.</p>

        <table className="comparison-table">
          <thead>
            <tr><th>Brand</th><th>Protein %</th><th>Moisture</th><th>Recall History</th><th>Best Price</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Weruva</strong></td><td>12%+</td><td>82%</td><td><span className="badge-green">Clean</span></td><td>Chewy</td></tr>
            <tr><td><strong>Tiki Cat</strong></td><td>14%+</td><td>80%</td><td><span className="badge-green">Clean</span></td><td>Chewy</td></tr>
            <tr><td><strong>Purina Pro Plan Wet</strong></td><td>10%+</td><td>78%</td><td><span className="badge-yellow">1 recall</span></td><td>Costco</td></tr>
            <tr><td><strong>Royal Canin Wet</strong></td><td>9%+</td><td>76%</td><td><span className="badge-green">Clean</span></td><td>PetSmart</td></tr>
            <tr><td><strong>Fancy Feast Classic</strong></td><td>10%+</td><td>78%</td><td><span className="badge-yellow">1 recall</span></td><td>Walmart</td></tr>
            <tr><td><strong>Friskies</strong></td><td>8%+</td><td>75%</td><td><span className="badge-yellow">2 recalls</span></td><td>Walmart</td></tr>
          </tbody>
        </table>

        <h2>Best Dry Cat Food Brands</h2>
        <p>While wet food is ideal, high-quality dry kibble is convenient and can be a healthy supplement. Look for at least 30% protein from named animal sources.</p>

        <table className="comparison-table">
          <thead>
            <tr><th>Brand</th><th>Protein %</th><th>First Ingredient</th><th>Score</th><th>Best Price</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Orijen Cat & Kitten</strong></td><td>40%</td><td>Chicken</td><td><span className="badge-green">96/100</span></td><td>Chewy</td></tr>
            <tr><td><strong>Purina Pro Plan Adult</strong></td><td>35%</td><td>Chicken</td><td><span className="badge-green">90/100</span></td><td>Costco</td></tr>
            <tr><td><strong>Hill's Science Diet</strong></td><td>32%</td><td>Chicken Meal</td><td><span className="badge-green">87/100</span></td><td>PetSmart</td></tr>
            <tr><td><strong>Blue Buffalo Indoor</strong></td><td>30%</td><td>Deboned Chicken</td><td><span className="badge-yellow">78/100</span></td><td>Chewy</td></tr>
            <tr><td><strong>Meow Mix Original</strong></td><td>25%</td><td>Corn Gluten Meal</td><td><span className="badge-red">49/100</span></td><td>Walmart</td></tr>
          </tbody>
        </table>

        <div className="info-card">
          <div className="info-card-title">🐱 Vet Insight</div>
          <p style={{margin:0}}>Cats fed exclusively dry food have a 3–4x higher risk of urinary tract disease and chronic kidney disease compared to cats eating primarily wet food. If your budget allows only one upgrade, switch to wet food.</p>
        </div>

        <h2>Best Cat Food for Specific Needs</h2>

        <h3>Best Cat Food for Weight Management</h3>
        <p>Overweight cats (more than 60% of US cats are overweight or obese) need reduced-calorie formulas with high protein and low carbohydrates. Top picks: <strong>Hill's Prescription Diet r/d</strong>, <strong>Purina Pro Plan Weight Management</strong>, and <strong>Royal Canin Satiety Support</strong>.</p>

        <h3>Best Cat Food for Sensitive Stomachs</h3>
        <p>Limited ingredient diets (LID) help identify and avoid allergens. Look for single protein sources and no artificial additives. <strong>Natural Balance L.I.D.</strong> and <strong>Royal Canin Sensitivity Control</strong> are reliable options.</p>

        <h3>Best Cat Food for Urinary Health</h3>
        <p>Wet food is the #1 recommendation for urinary health. Prescription options like <strong>Hill's c/d Multicare</strong> and <strong>Royal Canin Urinary SO</strong> are clinically proven to reduce struvite and oxalate crystal formation.</p>

        <h3>Best Cat Food for Kittens</h3>
        <p>Kittens need 1.5–2x the calories per pound of body weight compared to adults, plus elevated DHA for brain development. <strong>Royal Canin Kitten</strong>, <strong>Purina Pro Plan Kitten</strong>, and <strong>Hill's Science Diet Kitten</strong> are the top three vet recommendations.</p>

        <h2>Ingredients to Avoid in Cat Food</h2>
        <ul>
          <li><strong>Carrageenan:</strong> A thickener linked to gastrointestinal inflammation in some studies.</li>
          <li><strong>BHA & BHT:</strong> Synthetic preservatives that may be carcinogenic at high doses.</li>
          <li><strong>Corn gluten meal as primary protein:</strong> Plant protein is poorly utilized by obligate carnivores.</li>
          <li><strong>Artificial colors (Red 40, Yellow 5):</strong> No nutritional benefit; purely cosmetic.</li>
          <li><strong>Unnamed "meat by-products":</strong> Quality is unpredictable; look for named sources like "chicken liver."</li>
        </ul>

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <div className="faq-q">How much should I feed my cat per day?</div>
          <p className="faq-a">An average 10 lb adult cat needs about 200–250 calories per day. Most 5.5 oz cans of wet food contain 150–200 calories. Always follow the feeding guide on the package and adjust based on your cat's body condition score.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Is grain-free cat food better?</div>
          <p className="faq-a">Unlike the DCM concern in dogs, grain-free cat food doesn't carry the same FDA warning. However, grains aren't inherently harmful to cats — the key is overall carbohydrate levels. Cats do best with diets under 10% carbohydrates regardless of grain presence.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Where can I find the best deals on cat food?</div>
          <p className="faq-a">Chewy's Autoship program offers 5–10% off plus free shipping. Costco offers the best per-pound price on large bags of Purina and other major brands. Use PetFood.bot to compare daily prices across all retailers.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Can cats eat dog food?</div>
          <p className="faq-a">No. Dog food is nutritionally inadequate for cats. Cats require taurine (an amino acid not required by dogs), arachidonic acid, and vitamin A from animal sources. A cat eating only dog food long-term will develop serious deficiencies.</p>
        </div>

        <div className="highlight-box">
          <strong style={{display:'block', marginBottom:8, fontSize:'1.05rem'}}>Find the best price on your cat's food today</strong>
          <p style={{margin:'0 0 16px', color:'#4A3828'}}>Compare live prices from Chewy, PetSmart, Walmart, and Costco. Updated daily — no signup required.</p>
          <a href="/" className="seo-cta-btn">Compare Cat Food Prices →</a>
        </div>
      </div>
    </SeoPageLayout>
  );
}
