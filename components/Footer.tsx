import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");

  return (
    <footer className="mt-auto bg-[#0E241C] text-[#F7F5F0] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <Link href="/" className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-light.svg"
                alt="Huurbaken"
                width={175}
                height={34}
                className="h-8 w-auto"
              />
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-[#A8B5AE]">
              {t("description")}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D0D8D3]"
          >
            <Link href="/" className="hover:text-white transition-colors">
              {tNav("home")}
            </Link>
            <Link href="/how-it-works" className="hover:text-white transition-colors">
              {tNav("howItWorks")}
            </Link>
            <Link href="/property-owners" className="hover:text-white transition-colors">
              {tNav("propertyOwners")}
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              {tNav("about")}
            </Link>
            <Link href="/faq" className="hover:text-white transition-colors">
              {tNav("faq")}
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              {tNav("contact")}
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-5">
            <LanguageSwitcher variant="dark" />
            <div className="flex items-center gap-4 text-xs text-[#D0D8D3]">
              <Link href="/privacy" className="hover:text-white transition-colors">
                {t("privacy")}
              </Link>
              <span className="text-white/25" aria-hidden="true">|</span>
              <Link href="/legal" className="hover:text-white transition-colors">
                {t("legalNotice")}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#8FA097]">
          <p>&copy; {new Date().getFullYear()} {t("copyright")}</p>
          <p className="max-w-xl sm:text-right">{t("disclaimer")}</p>
        </div>
      </div>
    </footer>
  );
}
