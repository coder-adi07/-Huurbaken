import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import type { AppLocale, AppPathname } from "@/i18n/routing";

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, "");
  }
  return "https://huurbaken.vercel.app";
}

export async function buildPageMetadata(
  locale: AppLocale,
  pathname: AppPathname,
  pageKey:
    | "home"
    | "howItWorks"
    | "propertyOwners"
    | "about"
    | "faq"
    | "contact"
    | "privacy"
    | "legal"
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const siteUrl = getSiteUrl();

  const nlPath = getPathname({ locale: "nl", href: pathname });
  const enPath = getPathname({ locale: "en", href: pathname });
  const canonicalPath = locale === "nl" ? nlPath : enPath;

  const title = t(`${pageKey}.title`);
  const description = t(`${pageKey}.description`);

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `${siteUrl}${canonicalPath}`,
      languages: {
        nl: `${siteUrl}${nlPath}`,
        en: `${siteUrl}${enPath}`,
        "x-default": `${siteUrl}${nlPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${canonicalPath}`,
      siteName: t("siteName"),
      locale: locale === "nl" ? "nl_NL" : "en_US",
      type: "website",
      images: [
        {
          url: "/images/hero-building.jpg",
          width: 1200,
          height: 675,
          alt: "Huurbaken — Direct Residential Property Acquisition",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero-building.jpg"],
    },
  };
}
