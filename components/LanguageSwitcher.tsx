"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";

interface LanguageSwitcherProps {
  variant?: "light" | "dark";
}

export function LanguageSwitcher({ variant = "light" }: LanguageSwitcherProps) {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("nav");

  const switchLocale = (targetLocale: AppLocale) => {
    if (targetLocale === locale) return;
    router.replace(pathname, { locale: targetLocale });
  };

  const isDark = variant === "dark";

  return (
    <div
      role="group"
      aria-label={t("languageLabel")}
      className={`inline-flex items-center rounded-sm border p-0.5 text-xs font-medium tracking-wide ${
        isDark
          ? "border-[#2D4B3E] bg-[#1A3329] text-[#EAE5DC]"
          : "border-[#DED8CE] bg-[#EFECE5] text-[#525A55]"
      }`}
    >
      <button
        type="button"
        onClick={() => switchLocale("nl")}
        aria-pressed={locale === "nl"}
        className={`px-2.5 py-1 rounded-[2px] transition-colors cursor-pointer ${
          locale === "nl"
            ? isDark
              ? "bg-[#F7F5F0] text-[#142921] font-semibold"
              : "bg-[#142921] text-[#F7F5F0] font-semibold"
            : isDark
              ? "hover:text-white"
              : "hover:text-[#1E2220]"
        }`}
      >
        NL
      </button>
      <button
        type="button"
        onClick={() => switchLocale("en")}
        aria-pressed={locale === "en"}
        className={`px-2.5 py-1 rounded-[2px] transition-colors cursor-pointer ${
          locale === "en"
            ? isDark
              ? "bg-[#F7F5F0] text-[#142921] font-semibold"
              : "bg-[#142921] text-[#F7F5F0] font-semibold"
            : isDark
              ? "hover:text-white"
              : "hover:text-[#1E2220]"
        }`}
      >
        EN
      </button>
    </div>
  );
}
