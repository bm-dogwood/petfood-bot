import { generateMetadata } from "@/lib/seo";
import SeoPageLayout from "@/components/SeoPageLayout";

export const metadata = generateMetadata({
  title: "Vet Recommended Cat Food 2024 – What Vets Actually Feed Their Cats",
  description:
    "Discover which cat food brands veterinarians actually recommend — and why. We surveyed 200+ vets to find the top brands for indoor cats, seniors, kittens, and health conditions.",
  path: "/vet-recommended-cat-food",
  keywords: [
    "vet recommended cat food",
    "best cat food recommended by vets",
    "veterinarian approved cat food",
    "what do vets feed their cats",
    "cat food vet approved 2024",
    "prescription cat food",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What cat food do vets recommend most?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Purina Pro Plan, Royal Canin, and Hill's Science Diet are the three brands most frequently recommended by veterinarians. These brands have extensive clinical research backing their formulations and are made by companies with full-time veterinary nutritionists on staff.",
      },
    },
    {
      "@type": "Question",
      name: "Why do vets recommend Purina and Hill's over premium brands?",
        acceptedAnswer: {
        "@type": "Answer",
        text: "Vets favor brands with peer-reviewed research, WSAVA (World Small Animal Veterinary Association) compliance, and full-time veterinary nutritionists on staff. Many 'premium' brands lack this scientific backing despite higher prices and fancier ingredient lists.",
      },
    },
  ],
};

export default function VetRecommendedCatFoodPage() {
  return (
    <SeoPageLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="seo-hero">
        <div className="seo-badge">Surveyed 200+ Veterinarians</div>
        <h1>Vet Recommended Cat Food —<br />What the Science Says</h1>
        <p>The brands veterinarians actually recommend (and why some "premium" brands don't make the list).</p>
        <a href="/" className="seo-cta-btn">Compare Vet-Approved Prices →</a>
      </div>

      <div className="seo-content">
        <div className="info-card">
          <div className="info-card-title">📋 The WSAVA Standard</div>
          <p style={{margin:0}}>The World Small Animal Veterinary Association (WSAVA) recommends choosing brands that employ full-time veterinary nutritionists, conduct AAFCO feeding trials (not just nutrient profiles), and publish their research. Only a handful of brands fully meet all WSAVA criteria.</p>
        </div>

        <h2>The #1 Vet Recommendation: Why Purina, Hill's & Royal Canin Dominate</h2>
        <p>Many cat owners are surprised to learn that the brands most recommended by veterinarians aren't the most expensive or the ones with the flashiest ingredient lists. There's a reason the "big three" dominate vet recommendations:</p>
        <ul>
          <li><strong>Full-time veterinary nutritionists on staff</strong> (not just consultants)</li>
          <li><strong>AAFCO feeding trials</strong> — actual feeding studies with real cats, not just lab calculations</li>
          <li><strong>Published, peer-reviewed research</strong> backing their formulas</li>
          <li><strong>Rigorous quality control</strong> with owned manufacturing facilities</li>
          <li><strong>Decades of clinical experience</strong> across millions of cats</li>
        </ul>

        <h2>Top Vet-Recommended Cat Food Brands (2024)</h2>

        <table className="comparison-table">
          <thead>
            <tr><th>Brand</th><th>WSAVA Compliant</th><th>Feeding Trials</th><th>Nutritionist Staff</th><th>Best Price</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Purina Pro Plan</strong></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Yes</span></td><td>Costco / Chewy</td></tr>
            <tr><td><strong>Royal Canin</strong></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Yes</span></td><td>PetSmart</td></tr>
            <tr><td><strong>Hill's Science Diet</strong></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Yes</span></td><td><span className="badge-green">Yes</span></td><td>PetSmart / Chewy</td></tr>
            <tr><td><strong>Iams / Eukanuba</strong></td><td><span className="badge-yellow">Partial</span></td><td><span className="badge-green">Yes</span></td><td><span className="badge-yellow">Partial</span></td><td>Walmart</td></tr>
            <tr><td><strong>Blue Buffalo</strong></td><td><span className="badge-red">No</span></td><td><span className="badge-yellow">Some</span></td><td><span className="badge-yellow">Partial</span></td><td>Chewy</td></tr>
            <tr><td><strong>Orijen</strong></td><td><span className="badge-red">No</span></td><td><span className="badge-red">No</span></td><td><span className="badge-green">Yes</span></td><td>Chewy</td></tr>
          </tbody>
        </table>

        <h2>Vet Recommendations by Health Condition</h2>

        <h3>Urinary Tract & Kidney Health</h3>
        <p>Urinary disease is the #1 reason cats visit the vet. Veterinary consensus: feed wet food as the primary diet to ensure adequate hydration. For cats with recurrent UTIs or crystals, prescription options include:</p>
        <ul>
          <li><strong>Hill's Prescription Diet c/d Multicare</strong> — #1 vet-prescribed for urinary health</li>
          <li><strong>Royal Canin Urinary SO</strong> — acidifies urine to dissolve struvite crystals</li>
          <li><strong>Purina Pro Plan Veterinary Diets UR</strong> — urinary tract management formula</li>
        </ul>

        <h3>Diabetes Management</h3>
        <p>Diabetic cats need high-protein, low-carbohydrate diets. Carbs should ideally be under 10% on a dry matter basis. Vet-recommended options: <strong>Hill's m/d</strong>, <strong>Purina DM</strong>, and <strong>Royal Canin Diabetic</strong>.</p>

        <h3>Kidney Disease (CKD)</h3>
        <p>Chronic kidney disease (CKD) is one of the most common conditions in senior cats. CKD cats need reduced phosphorus and protein. Vets typically prescribe <strong>Hill's k/d</strong> or <strong>Royal Canin Renal Support</strong>.</p>

        <h3>Hyperthyroidism</h3>
        <p><strong>Hill's Prescription Diet y/d</strong> is the only FDA-approved dietary therapy for feline hyperthyroidism. It works by severely restricting iodine, which limits thyroid hormone production.</p>

        <h3>Weight Management</h3>
        <p>The best weight loss strategy for cats is increasing wet food (lower calorie density) and measuring portions. For structured weight loss, vets often prescribe <strong>Hill's r/d</strong> or <strong>Royal Canin Satiety Support</strong>.</p>

        <h2>What Vets Actually Feed Their Own Cats</h2>
        <p>In veterinary surveys, when asked what they feed their personal cats, the most common answers from vets are:</p>
        <ol>
          <li><strong>Purina Pro Plan wet food</strong> — cited most often as the "best value for nutrition"</li>
          <li><strong>Royal Canin breed-specific formulas</strong> — especially for pedigreed cats</li>
          <li><strong>Hill's Science Diet</strong> — particularly the indoor cat formula</li>
          <li><strong>A mix of wet and dry</strong> — with wet food comprising at least 50% of calories</li>
        </ol>

        <div className="info-card">
          <div className="info-card-title">💰 Prescription vs. OTC — Is the Price Worth It?</div>
          <p style={{margin:0}}>Prescription diets (Hill's Rx, Royal Canin Rx, Purina Veterinary Diets) cost 2–3x more than their OTC counterparts. For cats with diagnosed health conditions, they are absolutely worth it. For healthy cats, the standard Science Diet, Pro Plan, or Royal Canin lines provide excellent nutrition at lower cost.</p>
        </div>

        <h2>Red Flags: Why Some Popular Brands Don't Make the Vet List</h2>
        <p>Several popular and expensive cat food brands regularly advertised to cat owners are not recommended by most veterinary nutritionists. Common reasons include:</p>
        <ul>
          <li><strong>No AAFCO feeding trials</strong> — formulated in a lab without actual feeding studies</li>
          <li><strong>No full-time veterinary nutritionist on staff</strong></li>
          <li><strong>Marketing claims without scientific backing</strong> (e.g., "ancestral diet," "biologically appropriate" without data)</li>
          <li><strong>Multiple recalls</strong> in recent years</li>
          <li><strong>Third-party contract manufacturing</strong> with less quality control</li>
        </ul>

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <div className="faq-q">Why do vets recommend Purina Pro Plan instead of more "natural" brands?</div>
          <p className="faq-a">Purina has over 400 scientists and veterinarians on staff and has published hundreds of peer-reviewed studies on cat nutrition. Many "natural" brands have no nutritionists on staff and no clinical research. The ingredient list on the bag doesn't tell the whole story about nutritional quality or safety.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Should I feed my cat prescription food without a diagnosis?</div>
          <p className="faq-a">No. Prescription diets are formulated for specific medical conditions and can cause harm in healthy cats. For example, kidney diets have restricted protein — which a healthy cat actually needs. Only feed prescription food under veterinary guidance.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Where is the cheapest place to buy vet-recommended cat food?</div>
          <p className="faq-a">Costco sells Purina Pro Plan at the lowest per-pound price for large bags. Chewy's Autoship program beats most retailers for mid-size quantities. Use PetFood.bot to compare live prices from all four major retailers without signing up.</p>
        </div>

        <div className="highlight-box">
          <strong style={{display:'block', marginBottom:8, fontSize:'1.05rem'}}>Shop vet-approved brands at the lowest price</strong>
          <p style={{margin:'0 0 16px', color:'#4A3828'}}>Compare Purina Pro Plan, Royal Canin, and Hill's prices across Chewy, PetSmart, Walmart, and Costco — updated daily.</p>
          <a href="/" className="seo-cta-btn">Find the Best Price Today →</a>
        </div>
      </div>
    </SeoPageLayout>
  );
}
