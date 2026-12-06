import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["nl", "en"],
  defaultLocale: "nl",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/how-it-works": {
      nl: "/werkwijze",
      en: "/how-it-works",
    },
    "/property-owners": {
      nl: "/voor-eigenaren",
      en: "/property-owners",
    },
    "/about": {
      nl: "/over-ons",
      en: "/about",
    },
    "/faq": {
      nl: "/faq",
      en: "/faq",
    },
    "/contact": {
      nl: "/contact",
      en: "/contact",
    },
    "/privacy": {
      nl: "/privacy",
      en: "/privacy",
    },
    "/legal": {
      nl: "/impressum",
      en: "/legal-notice",
    },
  },
});

export type AppLocale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
