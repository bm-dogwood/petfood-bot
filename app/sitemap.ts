import { MetadataRoute } from "next";

const BASE_URL = "https://petfood.bot";

export default function sitemap(): MetadataRoute.Sitemap {
  const seoPages = [
    { path: "/best-dog-food", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/best-cat-food", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/dog-food-brands-recalled", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/vet-recommended-cat-food", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/cheap-pet-food-online", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/pet-food-ingredient-guide", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/chewy-vs-petsmart-vs-walmart", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/grain-free-dog-food-comparison", priority: 0.75, changeFrequency: "monthly" as const },
  ];

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...seoPages.map(({ path, priority, changeFrequency }) => ({
      url: `${BASE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
    })),
  ];
}
