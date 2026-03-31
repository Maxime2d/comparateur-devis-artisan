import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/comparateur`,
      changeFrequency: "weekly",
      priority: 0.9,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/quiz`,
      changeFrequency: "monthly",
      priority: 0.8,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/outils`,
      changeFrequency: "monthly",
      priority: 0.8,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/outils/modele-devis-btp`,
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/outils/calculateur-tva-btp`,
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/outils/checklist-mentions-obligatoires`,
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/outils/simulateur-marge`,
      changeFrequency: "monthly",
      priority: 0.7,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.7,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "yearly",
      priority: 0.6,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/mentions-legales`,
      changeFrequency: "yearly",
      priority: 0.3,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/politique-confidentialite`,
      changeFrequency: "yearly",
      priority: 0.3,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/conditions-utilisation`,
      changeFrequency: "yearly",
      priority: 0.3,
      lastModified: new Date(),
    },
  ];

  // TODO: Add dynamic platform routes when database is available
  // const platformRoutes: MetadataRoute.Sitemap = platforms.map(platform => ({
  //   url: `${baseUrl}/logiciels/${platform.slug}`,
  //   changeFrequency: 'monthly' as const,
  //   priority: 0.8,
  //   lastModified: new Date(platform.lastUpdated),
  // }));

  // TODO: Add dynamic blog post routes when database is available
  // const blogRoutes: MetadataRoute.Sitemap = blogPosts.map(post => ({
  //   url: `${baseUrl}/blog/${post.slug}`,
  //   changeFrequency: 'weekly' as const,
  //   priority: 0.7,
  //   lastModified: new Date(post.updatedAt),
  // }));

  return [...staticRoutes];
}