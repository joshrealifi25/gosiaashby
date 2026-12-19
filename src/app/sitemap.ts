import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { neighborhoods } from "@/data/neighborhoods";
import { marketUpdates } from "@/data/market-updates";

const BASE_URL = SITE.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const guides = neighborhoods.map((n) => ({
    url: `${BASE_URL}/neighborhoods/${n.slug}`,
    lastModified: new Date("2026-12-15"),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
  const updates = marketUpdates
    .filter((p) => p.status === "published")
    .map((p) => ({
      url: `${BASE_URL}/market-updates/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }));
  return [
    ...guides,
    ...updates,
    {
      url: `${BASE_URL}/neighborhoods`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/market-updates`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: BASE_URL,
      lastModified: new Date("2026-08-01"),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${BASE_URL}/buy`,
      lastModified: new Date("2026-08-01"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/relocation`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/search`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/mortgage-calculator`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/reviews`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/sell`,
      lastModified: new Date("2026-08-01"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date("2026-08-01"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date("2026-08-01"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/properties/sold`,
      lastModified: new Date("2026-08-01"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/listings`,
      lastModified: new Date("2026-08-01"),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/terms`,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    },
  ];
}
