import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type AppPathname } from "@/i18n/routing";
import { getSiteUrl } from "@/lib/metadata";

const PUBLIC_PATHS: AppPathname[] = [
  "/",
  "/how-it-works",
  "/property-owners",
  "/about",
  "/faq",
  "/contact",
  "/privacy",
  "/legal",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of PUBLIC_PATHS) {
    const nlUrl = `${siteUrl}${getPathname({ locale: "nl", href: path })}`;
    const enUrl = `${siteUrl}${getPathname({ locale: "en", href: path })}`;

    for (const locale of routing.locales) {
      entries.push({
        url: locale === "nl" ? nlUrl : enUrl,
        lastModified: new Date(),
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? 1.0 : path === "/contact" ? 0.9 : 0.7,
        alternates: {
          languages: {
            nl: nlUrl,
            en: enUrl,
          },
        },
      });
    }
  }

  return entries;
}
