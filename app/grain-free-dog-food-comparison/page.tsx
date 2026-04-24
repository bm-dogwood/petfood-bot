import { generateMetadata } from "@/lib/seo";
import SeoPageLayout from "@/components/SeoPageLayout";

export const metadata = generateMetadata({
  title: "Grain-Free Dog Food: Is It Safe? Best Brands Compared 2024",
  description:
    "The truth about grain-free dog food and the FDA DCM investigation. We compare the best grain-free brands by ingredients, safety, and price across major retailers.",
  path: "/grain-free-dog-food-comparison",
  keywords: [
    "grain free dog food",
    "best grain free dog food",
    "grain free dog food DCM",
    "is grain free dog food safe",
    "grain free dog food comparison",
    "grain free vs grain inclusive dog food",
    "FDA grain free dog food warning",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is grain-free dog food dangerous?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The FDA investigated a potential link between grain-free diets high in peas, lentils, and potatoes and dilated cardiomyopathy (DCM) in dogs. The investigation is ongoing and the link has not been definitively proven, but many veterinary cardiologists recommend caution. Most vet nutritionists recommend grain-inclusive diets for most dogs unless a grain allergy has been diagnosed.",
      },
    },
    {
      "@type": "Question",
      name: "What is the safest grain-free dog food?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If feeding grain-free, choose brands with high meat content, limited legumes (peas, lentils) as main carb sources, added taurine, and a clean recall history. Brands like Merrick Grain-Free and Nulo Freestyle are considered safer options within the grain-free category.",
      },
    },
  ],
};

export default function GrainFreeComparisonPage() {
  return (
    <SeoPageLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="seo-hero">
        <div className="seo-badge">Safety Analysis + Price Comparison</div>
        <h1>Grain-Free Dog Food:<br />Is It Worth It?</h1>
        <p>An honest look at the grain-free debate, the FDA DCM investigation, and which brands are safest if you choose to go grain-free.</p>
        <a href="/" className="seo-cta-btn">Compare Grain-Free Prices →</a>
      </div>

      <div className="seo-content">
        <div className="info-card" style={{borderLeft: '4px solid #D97B3A'}}>
          <div className="info-card-title">⚕️ The FDA DCM Investigation — What You Need to Know</div>
          <p style={{margin:0}}>In 2018, the FDA began investigating a potential link between grain-free diets and dilated cardiomyopathy (DCM), a serious heart disease, in dogs. The investigation is ongoing. The FDA has not issued a formal recall or ban. Most veterinary cardiologists recommend transitioning to grain-inclusive diets as a precaution, especially for breeds with existing DCM risk.</p>
        </div>

        <h2>Grain-Free vs. Grain-Inclusive: What the Research Says</h2>
        <p>The grain-free debate is more nuanced than most marketing would have you believe. Here's a balanced look at what we know:</p>

        <table className="comparison-table">
          <thead>
            <tr><th>Factor</th><th>Grain-Free</th><th>Grain-Inclusive</th></tr>
          </thead>
          <tbody>
            <tr><td>DCM Risk</td><td><span className="badge-red">Under Investigation</span></td><td><span className="badge-green">Lower Risk</span></td></tr>
            <tr><td>Protein Content</td><td><span className="badge-green">Often Higher</span></td><td><span className="badge-yellow">Varies</span></td></tr>
            <tr><td>Carb Sources</td><td>Peas, lentils, potatoes</td><td>Rice, barley, oats</td></tr>
            <tr><td>Taurine</td><td><span className="badge-yellow">Often lower</span></td><td><span className="badge-green">Often higher</span></td></tr>
            <tr><td>Allergy Management</td><td><span className="badge-yellow">Helps some dogs</span></td><td><span className="badge-yellow">Depends on grains used</span></td></tr>
            <tr><td>Vet Recommendation</td><td><span className="badge-red">Mostly not recommended</span></td><td><span className="badge-green">Standard recommendation</span></td></tr>
            <tr><td>Average Price</td><td>$1.80–$4.00/lb</td><td>$1.00–$2.50/lb</td></tr>
          </tbody>
        </table>

        <h2>When Grain-Free Might Be Appropriate</h2>
        <p>Despite the concerns, there are legitimate reasons some dogs benefit from grain-free diets:</p>
        <ul>
          <li><strong>Diagnosed grain allergy:</strong> True grain allergies exist, though they're less common than food marketers imply. (Most dog allergies are to proteins, not grains.)</li>
          <li><strong>Wheat/gluten sensitivity:</strong> A small number of dogs have true gluten intolerance.</li>
          <li><strong>Inflammatory bowel disease:</strong> Some IBD dogs do better on grain-free under veterinary supervision.</li>
          <li><strong>Breeds with grain sensitivity:</strong> Some individual dogs with confirmed reactions to specific grains.</li>
        </ul>

        <h2>Safest Grain-Free Dog Food Brands (2024)</h2>
        <p>If your vet has recommended grain-free or your dog has a confirmed grain sensitivity, these brands are considered safer options within the grain-free category:</p>

        <table className="comparison-table">
          <thead>
            <tr><th>Brand</th><th>Legume Content</th><th>Taurine Added</th><th>Recall History</th><th>Price/lb</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Merrick Grain-Free</strong></td><td><span className="badge-yellow">Moderate</span></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Clean</span></td><td>$2.10</td></tr>
            <tr><td><strong>Nulo Freestyle</strong></td><td><span className="badge-green">Low</span></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Clean</span></td><td>$2.40</td></tr>
            <tr><td><strong>Zignature</strong></td><td><span className="badge-yellow">Moderate</span></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Clean</span></td><td>$2.20</td></tr>
            <tr><td><strong>Taste of the Wild</strong></td><td><span className="badge-yellow">Moderate</span></td><td><span className="badge-green">Yes</span></td><td><span className="badge-yellow">2 recalls</span></td><td>$1.85</td></tr>
            <tr><td><strong>Canidae Pure</strong></td><td><span className="badge-green">Low</span></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Clean</span></td><td>$2.30</td></tr>
            <tr><td><strong>Acana Singles</strong></td><td><span className="badge-green">Very Low</span></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Clean</span></td><td>$3.20</td></tr>
          </tbody>
        </table>

        <h2>Best Grain-Inclusive Alternatives</h2>
        <p>If you want high protein and quality ingredients without the DCM concern, these grain-inclusive options often match or beat grain-free on every metric that matters:</p>

        <ul>
          <li><strong>Purina Pro Plan with Probiotics</strong> — 30% protein, rice-based, vet favorite, $1.40/lb</li>
          <li><strong>Orijen Original</strong> — 38% protein, uses whole oat groats as minimal grain, $3.80/lb</li>
          <li><strong>Hill's Science Diet Sport</strong> — 30% protein, barley-based, excellent for active dogs, $1.60/lb</li>
          <li><strong>Royal Canin Breed Health Nutrition</strong> — tailored formulas with whole grains, $2.00–3.00/lb</li>
        </ul>

        <div className="info-card">
          <div className="info-card-title">🐕 High-Risk Breeds for DCM</div>
          <p style={{margin:0}}>Breeds with elevated genetic DCM risk include Doberman Pinschers, Great Danes, Boxers, Cocker Spaniels, Newfoundlands, and Dilated Cardiomyopathy-prone breeds. Owners of these breeds should be especially cautious about grain-free diets and consult their veterinarian.</p>
        </div>

        <h2>If You're Transitioning Away From Grain-Free</h2>
        <p>If your vet has recommended switching from grain-free to grain-inclusive, do it gradually:</p>
        <ol>
          <li><strong>Days 1–3:</strong> 75% old food, 25% new food</li>
          <li><strong>Days 4–6:</strong> 50/50 mix</li>
          <li><strong>Days 7–9:</strong> 25% old food, 75% new food</li>
          <li><strong>Day 10+:</strong> 100% new food</li>
        </ol>
        <p>Abrupt changes cause digestive upset. Slow transitions protect your dog's gut microbiome.</p>

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <div className="faq-q">Should I switch my dog off grain-free food?</div>
          <p className="faq-a">Discuss it with your vet. If your dog has no diagnosed grain allergy and is eating a diet high in peas, lentils, or legumes as primary carbohydrate sources (especially in boutique or exotic protein brands), your vet may recommend switching to a grain-inclusive diet from one of the WSAVA-compliant brands (Purina, Hill's, Royal Canin).</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Is Taste of the Wild safe to feed?</div>
          <p className="faq-a">Taste of the Wild is one of the most popular grain-free brands and has added taurine to their formulas since 2019. It has a relatively good recall record for a grain-free brand. However, it's made by Diamond Pet Foods, which has had contamination issues in the past. It's a reasonable option but not the top choice of most veterinary nutritionists.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Can grain-free food cause DCM in cats?</div>
          <p className="faq-a">The FDA DCM investigation focused primarily on dogs, not cats. Cats as obligate carnivores do best on low-carbohydrate diets anyway, and grain-free is less of a concern in cats. Taurine deficiency was the primary cause of feline DCM, and reputable cat foods now add taurine regardless of whether they contain grain.</p>
        </div>

        <div className="highlight-box">
          <strong style={{display:'block', marginBottom:8, fontSize:'1.05rem'}}>Compare grain-free and grain-inclusive prices side by side</strong>
          <p style={{margin:'0 0 16px', color:'#4A3828'}}>PetFood.bot lets you filter by grain-free vs. grain-inclusive and compare prices across all four major retailers instantly.</p>
          <a href="/" className="seo-cta-btn">Compare Dog Food Prices →</a>
        </div>
      </div>
    </SeoPageLayout>
  );
}
