import { generateMetadata } from "@/lib/seo";
import SeoPageLayout from "@/components/SeoPageLayout";

export const metadata = generateMetadata({
  title: "Pet Food Ingredient Guide – How to Read Dog & Cat Food Labels",
  description:
    "Learn how to decode pet food ingredient labels. Understand what 'chicken meal,' 'by-products,' and 'natural flavors' really mean, and which ingredients to seek or avoid.",
  path: "/pet-food-ingredient-guide",
  keywords: [
    "how to read pet food labels",
    "pet food ingredients explained",
    "dog food ingredients to avoid",
    "cat food ingredients guide",
    "what is chicken meal in dog food",
    "pet food by-products",
    "best pet food ingredients",
    "AAFCO pet food guide",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does 'chicken meal' mean in dog food?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Chicken meal is rendered chicken — the water and fat have been removed, concentrating the protein. A food listing 'chicken meal' can actually have more protein per pound than one listing 'chicken' (which is 70% water). Named meals (chicken meal, salmon meal) are considered a quality protein source.",
      },
    },
    {
      "@type": "Question",
      name: "Are meat by-products bad for pets?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Named by-products (chicken by-products, beef by-products) are not inherently bad — they include organ meats like liver and kidneys, which are actually nutrient-dense. Unnamed 'meat by-products' are less desirable because their source is unknown and quality may vary.",
      },
    },
    {
      "@type": "Question",
      name: "What does AAFCO complete and balanced mean?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AAFCO (Association of American Feed Control Officials) sets minimum nutritional standards for pet food. 'Complete and balanced' means the food meets these minimums for a specific life stage. Look for this statement on every pet food you buy.",
      },
    },
  ],
};

export default function IngredientGuidePage() {
  return (
    <SeoPageLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="seo-hero">
        <div className="seo-badge">Complete Label Reading Guide</div>
        <h1>How to Read Pet Food<br />Ingredient Labels</h1>
        <p>Everything you need to know about what's actually in your dog or cat's food — explained in plain language.</p>
        <a href="/" className="seo-cta-btn">Check Ingredient Scores →</a>
      </div>

      <div className="seo-content">
        <p>The pet food aisle can feel overwhelming. Marketing terms like "natural," "premium," and "ancestral diet" are largely unregulated. But the ingredient panel and guaranteed analysis tell you everything you need to know — if you know how to read them.</p>

        <h2>How Pet Food Ingredients Are Listed</h2>
        <p>By law (regulated by AAFCO and FDA), pet food ingredients must be listed in descending order by pre-cooking weight. This is crucial to understand:</p>
        <ul>
          <li><strong>Fresh chicken</strong> listed first sounds great — but fresh chicken is 70% water. After cooking, it may end up being less protein than it appears.</li>
          <li><strong>Chicken meal</strong> listed third may actually represent more protein than fresh chicken listed first, because the water has already been removed.</li>
          <li>Look at the <strong>first 5 ingredients</strong> — they make up the majority of the food by weight.</li>
        </ul>

        <h2>Protein Sources — Good, Acceptable & Avoid</h2>

        <table className="comparison-table">
          <thead>
            <tr><th>Ingredient</th><th>What It Is</th><th>Rating</th></tr>
          </thead>
          <tbody>
            <tr><td>Deboned Chicken/Beef/Fish</td><td>Fresh whole meat, high moisture</td><td><span className="badge-green">Excellent</span></td></tr>
            <tr><td>Chicken Meal / Salmon Meal</td><td>Rendered, concentrated protein</td><td><span className="badge-green">Excellent</span></td></tr>
            <tr><td>Chicken By-Products</td><td>Organs, necks, feet — nutrient dense</td><td><span className="badge-yellow">Acceptable</span></td></tr>
            <tr><td>Chicken By-Product Meal</td><td>Rendered organ material</td><td><span className="badge-yellow">Acceptable</span></td></tr>
            <tr><td>Meat & Bone Meal</td><td>Multiple unspecified species</td><td><span className="badge-yellow">Caution</span></td></tr>
            <tr><td>"Meat By-Products" (unnamed)</td><td>Unknown animal source</td><td><span className="badge-red">Avoid</span></td></tr>
            <tr><td>Corn Gluten Meal</td><td>Plant protein — poorly utilized by carnivores</td><td><span className="badge-red">Avoid as primary protein</span></td></tr>
          </tbody>
        </table>

        <h2>Carbohydrate Sources — What They Mean</h2>

        <h3>Grains</h3>
        <p>Whole grains like <strong>brown rice, oatmeal, barley, and quinoa</strong> are digestible and provide fiber, B vitamins, and minerals. They're not "fillers" — they serve a nutritional purpose. <strong>Corn, wheat, and soy</strong> are more controversial; they're digestible but associated with more allergies.</p>

        <h3>Grain-Free Carbs</h3>
        <p>Grain-free foods substitute grains with <strong>peas, lentils, chickpeas, potatoes, and tapioca</strong>. These aren't inherently better than grains and are currently being studied in connection with DCM (heart disease) in dogs. For cats, carb source matters less than total carbohydrate content (lower is better).</p>

        <h2>Fats & Oils</h2>

        <table className="comparison-table">
          <thead>
            <tr><th>Fat Source</th><th>Benefit</th><th>Quality</th></tr>
          </thead>
          <tbody>
            <tr><td>Chicken Fat</td><td>Omega-6, palatability</td><td><span className="badge-green">Good</span></td></tr>
            <tr><td>Salmon Oil / Fish Oil</td><td>Omega-3 (DHA/EPA), coat & brain health</td><td><span className="badge-green">Excellent</span></td></tr>
            <tr><td>Flaxseed / Flaxseed Oil</td><td>Omega-3 (ALA) — less bioavailable for pets</td><td><span className="badge-yellow">Acceptable</span></td></tr>
            <tr><td>"Animal Fat" (unnamed)</td><td>Unknown source</td><td><span className="badge-yellow">Caution</span></td></tr>
            <tr><td>Canola Oil</td><td>Omega-3, but lower quality</td><td><span className="badge-yellow">Acceptable</span></td></tr>
          </tbody>
        </table>

        <h2>Preservatives — Natural vs. Synthetic</h2>

        <h3>Natural Preservatives (Good)</h3>
        <ul>
          <li><strong>Mixed tocopherols</strong> (Vitamin E) — most common, very safe</li>
          <li><strong>Ascorbic acid</strong> (Vitamin C) — antioxidant, safe</li>
          <li><strong>Rosemary extract</strong> — used in small amounts (avoid large amounts in epileptic pets)</li>
        </ul>

        <h3>Synthetic Preservatives (Avoid)</h3>
        <ul>
          <li><strong>BHA (butylated hydroxyanisole)</strong> — possible carcinogen, listed as "reasonably anticipated to be a carcinogen" by the NTP</li>
          <li><strong>BHT (butylated hydroxytoluene)</strong> — similar concerns to BHA</li>
          <li><strong>Ethoxyquin</strong> — synthetic antioxidant, banned in human food in the EU; still allowed in pet food</li>
        </ul>

        <div className="info-card">
          <div className="info-card-title">⚠️ The "Natural Flavors" Loophole</div>
          <p style={{margin:0}}>"Natural flavors" in pet food is a vague term that can cover a wide range of flavor-enhancing substances derived from animal or plant sources. It's not dangerous, but it's a catch-all term that gives manufacturers flexibility. It's generally not a red flag, but it's not a green flag either.</p>
        </div>

        <h2>Additives & Supplements</h2>

        <h3>Beneficial Additions</h3>
        <ul>
          <li><strong>Taurine</strong> — essential amino acid for cats; important for dogs on grain-free diets</li>
          <li><strong>DHA</strong> — omega-3 for brain and eye development; especially important in puppy/kitten food</li>
          <li><strong>Glucosamine & Chondroitin</strong> — joint support, beneficial in senior formulas</li>
          <li><strong>Probiotics</strong> (e.g., Lactobacillus acidophilus) — support digestive health</li>
          <li><strong>Prebiotics</strong> (FOS, inulin) — feed beneficial gut bacteria</li>
        </ul>

        <h3>Additives to Question</h3>
        <ul>
          <li><strong>Artificial colors</strong> (Red 40, Yellow 5, Blue 2) — no nutritional value; for human aesthetics only</li>
          <li><strong>Propylene glycol</strong> — used in semi-moist foods; toxic to cats, not ideal for dogs</li>
          <li><strong>Carrageenan</strong> — thickener in wet food linked to GI inflammation in some animal studies</li>
        </ul>

        <h2>Understanding the Guaranteed Analysis Panel</h2>
        <p>The Guaranteed Analysis (GA) shows minimum or maximum percentages of key nutrients. To compare foods fairly, you must convert to a <strong>dry matter basis</strong> (remove the moisture content from the equation).</p>
        <ul>
          <li><strong>Dry food</strong> typically has 10% moisture — GA numbers are close to dry matter</li>
          <li><strong>Wet food</strong> typically has 75–80% moisture — GA numbers look lower but are nutritionally denser when moisture is removed</li>
        </ul>

        <div className="highlight-box">
          <strong style={{display:'block', marginBottom:8, fontSize:'1.05rem'}}>We score every brand's ingredients so you don't have to</strong>
          <p style={{margin:'0 0 16px', color:'#4A3828'}}>PetFood.bot rates every brand on ingredient quality, protein sources, preservatives, and additives — so you can make an informed decision in seconds.</p>
          <a href="/" className="seo-cta-btn">Check Ingredient Scores →</a>
        </div>

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <div className="faq-q">Is corn bad for dogs?</div>
          <p className="faq-a">Corn is digestible by dogs and is not inherently harmful. Whole grain corn provides energy, fiber, and essential fatty acids. The concern is when corn or corn gluten meal is used as a cheap protein substitute rather than as a carbohydrate source. As long as a named meat protein leads the ingredient list, corn in the formula is acceptable.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">What's the difference between "complete and balanced" and "intermittent or supplemental use"?</div>
          <p className="faq-a">Foods labeled "complete and balanced" meet AAFCO minimum nutritional standards and can be fed as your pet's sole diet. Foods labeled "intermittent or supplemental use" (like many treats and toppers) do not meet these standards and should not be fed exclusively.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Are higher-priced pet foods always better?</div>
          <p className="faq-a">No. Price does not directly correlate with nutritional quality. Purina Pro Plan ($1.40/lb) consistently outranks many $3–4/lb boutique brands on nutrition metrics. Ingredient quality, AAFCO compliance, and research backing matter more than price.</p>
        </div>
      </div>
    </SeoPageLayout>
  );
}
