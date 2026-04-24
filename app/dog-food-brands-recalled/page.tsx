import { generateMetadata } from "@/lib/seo";
import SeoPageLayout from "@/components/SeoPageLayout";

export const metadata = generateMetadata({
  title: "Pet Food Recalls 2024 – Dog & Cat Food Recall Tracker",
  description:
    "Track all FDA dog and cat food recalls in 2024. See which brands have been recalled, why, and which stores were affected. Updated monthly from FDA data.",
  path: "/dog-food-brands-recalled",
  keywords: [
    "dog food recall 2024",
    "cat food recall 2024",
    "pet food recall list",
    "FDA pet food recall",
    "recalled dog food brands",
    "recalled cat food brands",
    "pet food recall tracker",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I know if my dog or cat food has been recalled?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Check the FDA's pet food recall page at fda.gov, sign up for recall alerts, or use PetFood.bot's recall tracker which is updated monthly. Always check the lot number and best-by date on your bag against the recall notice.",
      },
    },
    {
      "@type": "Question",
      name: "What causes pet food recalls?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Common causes include Salmonella or Listeria contamination, elevated vitamin D levels (toxic to pets), aflatoxin mold contamination, elevated levels of heavy metals, and packaging or labeling errors.",
      },
    },
    {
      "@type": "Question",
      name: "What should I do if my pet's food is recalled?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Stop feeding the recalled food immediately. Dispose of it safely or return it to the store for a refund. Monitor your pet for symptoms like vomiting, diarrhea, or lethargy. Contact your veterinarian if your pet shows any signs of illness.",
      },
    },
  ],
};

export default function RecallsPage() {
  return (
    <SeoPageLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="seo-hero">
        <div className="seo-badge">Updated Monthly · FDA Data</div>
        <h1>Pet Food Recall Tracker<br />2024</h1>
        <p>All dog and cat food recalls sourced directly from FDA data. Check your brand before every purchase.</p>
        <a href="/" className="seo-cta-btn">Check Brand Safety Scores →</a>
      </div>

      <div className="seo-content">
        <div className="info-card">
          <div className="info-card-title">⚠️ How to Use This Page</div>
          <p style={{margin:0}}>This page lists brands with recent or historical recalls. A recall history doesn't mean a brand is unsafe today — it means you should check lot numbers and dates. Always verify against the <a href="https://www.fda.gov/animal-veterinary/safety-health/recalls-withdrawals" target="_blank" rel="noopener noreferrer">FDA's official recall page</a>.</p>
        </div>

        <h2>2024 Pet Food Recalls (Year-to-Date)</h2>
        <p>The following recalls have been announced in 2024. Always check the specific lot numbers and UPC codes in the official recall notice — not every bag of a brand is always affected.</p>

        <table className="comparison-table">
          <thead>
            <tr><th>Brand / Product</th><th>Date</th><th>Reason</th><th>Species</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sunshine Mills</strong><br/><span style={{fontSize:'0.8rem', color:'#7A6A5A'}}>Multiple dry dog food lines</span></td>
              <td>Mar 2024</td>
              <td>Elevated Vitamin D</td>
              <td>Dog</td>
              <td><span className="badge-red">Active</span></td>
            </tr>
            <tr>
              <td><strong>Darwin's Natural Pet Products</strong><br/><span style={{fontSize:'0.8rem', color:'#7A6A5A'}}>Raw duck & turkey</span></td>
              <td>Feb 2024</td>
              <td>Salmonella</td>
              <td>Dog & Cat</td>
              <td><span className="badge-red">Active</span></td>
            </tr>
            <tr>
              <td><strong>Northwest Naturals</strong><br/><span style={{fontSize:'0.8rem', color:'#7A6A5A'}}>Raw frozen chicken</span></td>
              <td>Jan 2024</td>
              <td>Listeria</td>
              <td>Dog & Cat</td>
              <td><span className="badge-green">Resolved</span></td>
            </tr>
          </tbody>
        </table>

        <h2>Brands With the Cleanest Recall Records (5 Years)</h2>
        <p>These brands have had zero FDA recalls in the past five years and consistently score well on our ingredient quality metrics:</p>

        <div className="two-col">
          <div className="info-card" style={{borderLeft: '4px solid #5C7C5A'}}>
            <div className="info-card-title" style={{color:'#5C7C5A'}}>🐶 Dog Food – Clean Record</div>
            <ul style={{margin:0, paddingLeft:18, color:'#4A3828'}}>
              <li>Orijen (Champion Petfoods)</li>
              <li>Acana</li>
              <li>Merrick</li>
              <li>Canidae Pure</li>
              <li>Nulo Freestyle</li>
              <li>Zignature</li>
            </ul>
          </div>
          <div className="info-card" style={{borderLeft: '4px solid #5C7C5A'}}>
            <div className="info-card-title" style={{color:'#5C7C5A'}}>🐱 Cat Food – Clean Record</div>
            <ul style={{margin:0, paddingLeft:18, color:'#4A3828'}}>
              <li>Weruva</li>
              <li>Tiki Cat</li>
              <li>Ziwi Peak</li>
              <li>Feline Natural</li>
              <li>Instinct Raw</li>
              <li>Smalls Fresh Cat Food</li>
            </ul>
          </div>
        </div>

        <h2>Historical Recalls by Major Brand (2019–2024)</h2>

        <table className="comparison-table">
          <thead>
            <tr><th>Brand</th><th>Total Recalls</th><th>Most Recent</th><th>Primary Reason</th><th>Safety Score</th></tr>
          </thead>
          <tbody>
            <tr><td>Purina (all lines)</td><td>3</td><td>2021</td><td>Salmonella</td><td><span className="badge-green">Good</span></td></tr>
            <tr><td>Hill's Science Diet</td><td>2</td><td>2019</td><td>Elevated Vitamin D</td><td><span className="badge-green">Good</span></td></tr>
            <tr><td>Blue Buffalo</td><td>3</td><td>2022</td><td>Elevated Calcium</td><td><span className="badge-yellow">Watch</span></td></tr>
            <tr><td>Nutrisource</td><td>1</td><td>2020</td><td>Salmonella</td><td><span className="badge-green">Good</span></td></tr>
            <tr><td>Evanger's</td><td>4</td><td>2023</td><td>Pentobarbital</td><td><span className="badge-red">Avoid</span></td></tr>
            <tr><td>Sportmix/Sunshine Mills</td><td>5</td><td>2024</td><td>Aflatoxin / Vitamin D</td><td><span className="badge-red">Avoid</span></td></tr>
          </tbody>
        </table>

        <h2>Common Recall Reasons — What They Mean</h2>

        <h3>Salmonella Contamination</h3>
        <p>Salmonella can be present in raw or poorly processed pet food. It poses risks not just to pets but to humans handling the food — especially children and immunocompromised adults. Salmonella contamination is the most common recall trigger.</p>

        <h3>Elevated Vitamin D (Hypervitaminosis D)</h3>
        <p>Too much vitamin D causes hypercalcemia in pets, leading to kidney failure, vomiting, and lethargy. This has been a recurring problem in several brands. Symptoms can appear within days of exposure.</p>

        <h3>Aflatoxin (Mold Toxins)</h3>
        <p>Aflatoxins are produced by Aspergillus mold and can contaminate corn and other grains. Even small amounts can cause liver failure. The 2020–2021 Sportmix recall (linked to 110+ dog deaths) was caused by aflatoxin.</p>

        <h3>Listeria</h3>
        <p>Commonly associated with raw pet food products. Listeria can contaminate humans who handle recalled food. Raw feeding carries an inherently higher risk of bacterial contamination.</p>

        <h3>Pentobarbital</h3>
        <p>This euthanasia drug has been found in some pet foods containing "meat by-products" from rendered animals. It indicates contaminated source material — a serious red flag about a manufacturer's sourcing practices.</p>

        <h2>What To Do If Your Pet's Food is Recalled</h2>
        <ol>
          <li><strong>Stop feeding immediately</strong> — even if your pet seems fine. Some effects are cumulative.</li>
          <li><strong>Check the lot number</strong> on the package against the recall notice (not all lots are always affected).</li>
          <li><strong>Return to the retailer</strong> for a full refund, even without a receipt in most cases.</li>
          <li><strong>Watch for symptoms:</strong> vomiting, diarrhea, loss of appetite, lethargy, or jaundice in your pet.</li>
          <li><strong>Call your vet</strong> if your pet has been eating recalled food for more than a few days.</li>
          <li><strong>Report to FDA</strong> via the Safety Reporting Portal at safetyreporting.hhs.gov.</li>
        </ol>

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <div className="faq-q">How do I sign up for pet food recall alerts?</div>
          <p className="faq-a">Sign up at fda.gov/safety/recalls-market-withdrawals-safety-alerts for email alerts. You can also follow the FDA's @US_FDA Twitter account. PetFood.bot flags brands with active recalls on every price comparison page.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Is raw pet food safer or more dangerous?</div>
          <p className="faq-a">Raw pet food carries significantly higher risk of Salmonella and Listeria contamination. The FDA, CDC, and most veterinary organizations advise against raw pet food, especially in homes with young children, elderly individuals, or immunocompromised people.</p>
        </div>

        <div className="faq-item">
          <div className="faq-q">Can I get a refund on recalled pet food?</div>
          <p className="faq-a">Yes. Most major retailers (Chewy, PetSmart, Walmart, Costco) will refund recalled pet food with or without a receipt. Contact the brand directly — most manufacturers offer direct refunds or replacements as well.</p>
        </div>

        <div className="highlight-box">
          <strong style={{display:'block', marginBottom:8, fontSize:'1.05rem'}}>See real-time safety scores before you buy</strong>
          <p style={{margin:'0 0 16px', color:'#4A3828'}}>Every brand on PetFood.bot shows a safety score based on recall history, ingredient quality, and manufacturer transparency.</p>
          <a href="/" className="seo-cta-btn">Check Brand Safety Scores →</a>
        </div>
      </div>
    </SeoPageLayout>
  );
}
