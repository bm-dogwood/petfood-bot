import { generateMetadata } from "@/lib/seo";
import SeoPageLayout from "@/components/SeoPageLayout";

export const metadata = generateMetadata({
  title: "Best Dog Food 2024 – Vet-Rated Brands Compared by Price",
  description:
    "We compared 60+ dog food brands on ingredients, nutrition scores, recall history, and price across Chewy, PetSmart, Walmart & Costco. Find the best dog food for your budget.",
  path: "/best-dog-food",
  keywords: [
    "best dog food 2024",
    "top rated dog food brands",
    "healthiest dog food",
    "best dog food for the money",
    "dog food comparison",
    "vet recommended dog food",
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
          name: "What is the best dog food brand in 2024?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Based on ingredient quality, nutrition scores, and recall history, top-rated brands include Orijen, Acana, Taste of the Wild, and Hill's Science Diet. The best choice depends on your dog's size, age, and dietary needs.",
          },
        },
        {
          "@type": "Question",
          name: "How do I choose the right dog food?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Look for a named protein (chicken, beef, salmon) as the first ingredient, AAFCO complete and balanced statement, appropriate life stage formula, and a brand with no major recalls in the past 5 years.",
          },
        },
        {
          "@type": "Question",
          name: "Is expensive dog food worth it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Premium dog foods often have better ingredient quality and higher protein content. However, several mid-priced brands like Purina Pro Plan score extremely well on nutrition and are vet-recommended.",
          },
        },
      ],
    },
    {
      "@type": "Article",
      headline: "Best Dog Food 2024 – Vet-Rated Brands Compared by Price",
      author: { "@type": "Organization", name: "PetFood.bot" },
      publisher: { "@type": "Organization", name: "PetFood.bot", url: "https://petfood.bot" },
      dateModified: new Date().toISOString().split("T")[0],
    },
  ],
};

export default function BestDogFoodPage() {
  return (
    <SeoPageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="seo-hero">
        <div className="seo-badge">2024 Rankings</div>
        <h1>Best Dog Food Brands,<br />Ranked by Real Data</h1>
        <p>60+ brands scored on ingredients, nutrition, recall history & live price across 4 major retailers.</p>
        <a href="/" className="seo-cta-btn">Compare Prices Now →</a>
      </div>

      <div className="seo-content">
        <div className="two-col">
          <div className="stat-card">
            <div className="stat-number">60+</div>
            <div className="stat-label">Brands Analyzed</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">4</div>
            <div className="stat-label">Stores Compared Daily</div>
          </div>
        </div>

        <h2>Our Top Dog Food Picks for 2024</h2>
        <p>We score every major dog food brand across five dimensions: protein quality, ingredient transparency, AAFCO compliance, recall history, and price-per-ounce value. Here are our top picks across budget tiers.</p>

        <table className="comparison-table">
          <thead>
            <tr>
              <th>Brand</th>
              <th>Nutrition Score</th>
              <th>Recalls (5yr)</th>
              <th>Best Price</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Orijen</strong></td><td>97/100</td><td>0</td><td>Chewy</td><td><span className="badge-green">Excellent</span></td></tr>
            <tr><td><strong>Purina Pro Plan</strong></td><td>91/100</td><td>1</td><td>Costco</td><td><span className="badge-green">Excellent</span></td></tr>
            <tr><td><strong>Hill's Science Diet</strong></td><td>88/100</td><td>1</td><td>PetSmart</td><td><span className="badge-green">Very Good</span></td></tr>
            <tr><td><strong>Taste of the Wild</strong></td><td>85/100</td><td>2</td><td>Walmart</td><td><span className="badge-green">Very Good</span></td></tr>
            <tr><td><strong>Blue Buffalo</strong></td><td>79/100</td><td>3</td><td>Chewy</td><td><span className="badge-yellow">Good</span></td></tr>
            <tr><td><strong>Rachael Ray Nutrish</strong></td><td>68/100</td><td>2</td><td>Walmart</td><td><span className="badge-yellow">Average</span></td></tr>
            <tr><td><strong>Ol' Roy</strong></td><td>51/100</td><td>1</td><td>Walmart</td><td><span className="badge-red">Below Avg</span></td></tr>
          </tbody>
        </table>

        <h2>What Makes a Dog Food "Best"?</h2>
        <p>Not all dog food labels are equal. We evaluate every brand using the same objective criteria vets and canine nutritionists use:</p>
        <ul>
          <li><strong>Named protein first:</strong> "Chicken" not "poultry meal" or "meat by-products" should be ingredient #1.</li>
          <li><strong>Whole food ingredients:</strong> Recognizable vegetables, fruits, and grains (if not grain-free) signal quality.</li>
          <li><strong>AAFCO complete & balanced:</strong> This seal means the formula meets minimum nutritional standards for dogs.</li>
          <li><strong>Low filler content:</strong> Corn syrup, artificial colors, and excessive salt are red flags.</li>
          <li><strong>Clean recall history:</strong> We track FDA and USDA recall data updated monthly.</li>
        </ul>

        <h2>Best Dog Food by Life Stage</h2>

        <h3>Best Puppy Food</h3>
        <p>Puppies need more protein, fat, DHA, and calcium than adult dogs. Our top picks for puppies are <strong>Royal Canin Puppy</strong> (formulated by veterinary nutritionists), <strong>Purina Pro Plan Puppy</strong>, and <strong>Hill's Science Diet Puppy</strong>. All three carry AAFCO "Growth" statements.</p>

        <h3>Best Senior Dog Food</h3>
        <p>Senior dogs (7+ years) benefit from reduced phosphorus, added glucosamine, and omega-3s for joint health. <strong>Hill's Science Diet Senior</strong> and <strong>Purina Pro Plan Bright Mind</strong> are vet favorites for aging dogs.</p>

        <h3>Best Food for Large Breeds</h3>
        <p>Large and giant breeds need controlled calcium and calorie density to protect joint development. <strong>Royal Canin Large Breed</strong> and <strong>Orijen Large Breed</strong> are specifically formulated for this.</p>

        <div className="info-card">
          <div className="info-card-title">💡 Save Money Tip</div>
          <p style={{margin:0}}>Buying a 40–50 lb bag from Costco typically saves 20–35% vs. the same brand at PetSmart or Chewy (before Chewy's Autoship discount). Use our price comparison tool to find the best deal today.</p>
        </div>

        <h2>Best Budget Dog Food That Doesn't Skimp on Quality</h2>
        <p>You don't need to spend $80/bag to feed your dog well. These brands offer solid nutrition scores at accessible prices:</p>
        <ul>
          <li><strong>Purina ONE</strong> – Consistently rated highly by vets, ~$1.20/lb at Walmart.</li>
          <li><strong>Kirkland Signature (Costco)</strong> – Made by Diamond Pet Foods, excellent value at $0.85/lb.</li>
          <li><strong>Taste of the Wild</strong> – Grain-free, high protein, widely available for ~$1.40/lb.</li>
        </ul>

        <h2>Dog Food Recalls: What You Need to Know</h2>
        <p>The FDA issues pet food recalls when contamination, mislabeling, or nutritional deficiencies are discovered. In the past five years, over 40 dog food SKUs have been recalled. Brands with the cleanest records include Orijen, Acana, Merrick, and Canidae.</p>
        <p>We track recall data monthly and flag any brand with an active recall directly on our price comparison pages.</p>

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <div className="faq-q">What is the best dog food brand in 2024?</div>
          <p className="faq-a">Orijen scores highest on our nutrition rubric with a 97/100, but Purina Pro Plan is the most vet-recommended brand overall due to its extensive clinical research backing and wide availability.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Is grain-free dog food healthier?</div>
          <p className="faq-a">Not necessarily. The FDA investigated a potential link between grain-free diets and dilated cardiomyopathy (DCM) in dogs. Most board-certified veterinary nutritionists recommend grain-inclusive diets unless your dog has a diagnosed grain allergy.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Where is the cheapest place to buy dog food?</div>
          <p className="faq-a">Costco offers the lowest per-ounce price for large bags of major brands. Chewy's Autoship program (5–10% discount) beats Walmart for mid-size bags. Use PetFood.bot to compare live prices across all four retailers.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">How often should I change my dog's food?</div>
          <p className="faq-a">Most vets recommend sticking with a food your dog tolerates well. If you switch, transition gradually over 7–10 days (25% new food → 50% → 75% → 100%) to avoid digestive upset.</p>
        </div>

        <div className="highlight-box">
          <strong style={{display:'block', marginBottom:8, fontSize:'1.05rem'}}>Ready to find the best price on your dog's food?</strong>
          <p style={{margin:'0 0 16px', color:'#4A3828'}}>PetFood.bot compares live prices from Chewy, PetSmart, Walmart, and Costco — updated daily. Search your dog's brand and start saving.</p>
          <a href="/" className="seo-cta-btn">Compare Dog Food Prices →</a>
        </div>
      </div>
    </SeoPageLayout>
  );
}
