export const siteConfig = {
  name: "PetFood.bot",
  url: "https://petfood.bot",
  description: "AI-powered pet food price comparison for dogs and cats. Find the best deals on Chewy, PetSmart, Walmart, and Costco.",
  twitter: "@petfoodbot",
};

export function generateMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords: string[];
}) {
  const url = `${siteConfig.url}${path}`;
  return {
    title: `${title} | PetFood.bot`,
    description,
    keywords: keywords.join(", "),
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | PetFood.bot`,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | PetFood.bot`,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}
