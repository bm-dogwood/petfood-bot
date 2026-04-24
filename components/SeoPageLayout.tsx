import React from "react";

interface SeoPageLayoutProps {
  children: React.ReactNode;
  badge?: string;
}

export default function SeoPageLayout({ children, badge }: SeoPageLayoutProps) {
  return (
    <div className="seo-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');

        :root {
          --bark: #2C1A0E;
          --paw: #D97B3A;
          --paw-light: #F5A661;
          --cream: #FAF6F1;
          --sage: #5C7C5A;
          --muted: #7A6A5A;
          --border: #E8DDD0;
          --white: #FFFFFF;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .seo-page {
          font-family: 'DM Sans', sans-serif;
          background: var(--cream);
          color: var(--bark);
          line-height: 1.7;
          min-height: 100vh;
        }

        .seo-nav {
          background: var(--bark);
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .seo-nav-logo {
          font-family: 'Playfair Display', serif;
          color: var(--paw-light);
          font-size: 1.4rem;
          font-weight: 900;
          text-decoration: none;
        }

        .seo-nav-cta {
          background: var(--paw);
          color: white;
          padding: 8px 20px;
          border-radius: 6px;
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .seo-hero {
          background: var(--bark);
          color: white;
          padding: 72px 24px 56px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .seo-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 60% 40%, #D97B3A22 0%, transparent 70%);
        }

        .seo-badge {
          display: inline-block;
          background: var(--paw);
          color: white;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 6px 16px;
          border-radius: 100px;
          margin-bottom: 20px;
        }

        .seo-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 900;
          line-height: 1.15;
          margin-bottom: 16px;
          max-width: 780px;
          margin-left: auto;
          margin-right: auto;
          position: relative;
        }

        .seo-hero p {
          font-size: 1.125rem;
          color: #C4B8AC;
          max-width: 580px;
          margin: 0 auto 28px;
          position: relative;
        }

        .seo-cta-btn {
          display: inline-block;
          background: var(--paw);
          color: white;
          padding: 14px 32px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 700;
          font-size: 1rem;
          position: relative;
          transition: background 0.2s;
        }

        .seo-cta-btn:hover { background: var(--paw-light); }

        .seo-content {
          max-width: 860px;
          margin: 0 auto;
          padding: 56px 24px 80px;
        }

        .seo-content h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--bark);
          margin: 48px 0 16px;
          padding-bottom: 10px;
          border-bottom: 2px solid var(--border);
        }

        .seo-content h2:first-child { margin-top: 0; }

        .seo-content h3 {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--bark);
          margin: 28px 0 10px;
        }

        .seo-content p {
          color: #4A3828;
          margin-bottom: 16px;
          font-size: 1rem;
        }

        .seo-content ul, .seo-content ol {
          padding-left: 20px;
          margin-bottom: 20px;
          color: #4A3828;
        }

        .seo-content li { margin-bottom: 8px; }

        .info-card {
          background: white;
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 24px 28px;
          margin: 28px 0;
          border-left: 4px solid var(--paw);
        }

        .info-card-title {
          font-weight: 700;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--paw);
          margin-bottom: 8px;
        }

        .comparison-table {
          width: 100%;
          border-collapse: collapse;
          margin: 28px 0;
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 4px rgba(0,0,0,0.06);
        }

        .comparison-table th {
          background: var(--bark);
          color: white;
          padding: 14px 16px;
          text-align: left;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .comparison-table td {
          padding: 12px 16px;
          border-bottom: 1px solid var(--border);
          font-size: 0.925rem;
          color: #4A3828;
        }

        .comparison-table tr:last-child td { border-bottom: none; }
        .comparison-table tr:nth-child(even) td { background: #FAF6F1; }

        .badge-green {
          background: #D1FAD7;
          color: #1A6B2A;
          padding: 2px 10px;
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .badge-yellow {
          background: #FFF3CC;
          color: #7A5C00;
          padding: 2px 10px;
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .badge-red {
          background: #FFE0E0;
          color: #8B1A1A;
          padding: 2px 10px;
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .faq-item {
          background: white;
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 20px 24px;
          margin: 14px 0;
        }

        .faq-q {
          font-weight: 700;
          font-size: 1rem;
          color: var(--bark);
          margin-bottom: 10px;
        }

        .faq-a {
          color: #4A3828;
          font-size: 0.95rem;
          margin: 0;
        }

        .seo-footer {
          background: var(--bark);
          color: #9A8A7A;
          text-align: center;
          padding: 32px 24px;
          font-size: 0.875rem;
        }

        .seo-footer a { color: var(--paw-light); text-decoration: none; }

        .highlight-box {
          background: linear-gradient(135deg, #FFF8F2, #FFF0E4);
          border: 1px solid #F5CCA8;
          border-radius: 12px;
          padding: 24px 28px;
          margin: 28px 0;
        }

        .two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 28px 0;
        }

        @media (max-width: 600px) {
          .two-col { grid-template-columns: 1fr; }
        }

        .stat-card {
          background: white;
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 20px;
          text-align: center;
        }

        .stat-number {
          font-family: 'Playfair Display', serif;
          font-size: 2.25rem;
          font-weight: 900;
          color: var(--paw);
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--muted);
          margin-top: 4px;
        }

        .schema-hidden { display: none; }
      `}</style>

      <nav className="seo-nav">
        <a href="/" className="seo-nav-logo">🐾 PetFood.bot</a>
        <a href="/" className="seo-nav-cta">Compare Prices →</a>
      </nav>

      {children}

      <footer className="seo-footer">
        <p>© 2024 PetFood.bot · <a href="/sitemap.xml">Sitemap</a> · <a href="/privacy">Privacy</a> · <a href="/about">About</a></p>
        <p style={{marginTop: 8}}>Price data updated daily from Chewy, PetSmart, Walmart & Costco.</p>
      </footer>
    </div>
  );
}
