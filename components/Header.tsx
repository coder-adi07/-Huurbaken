"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { AppPathname } from "@/i18n/routing";

const NAV_LINKS: Array<{
  href: AppPathname;
  key: "home" | "howItWorks" | "propertyOwners" | "about" | "faq" | "contact";
}> = [
  { href: "/", key: "home" },
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/property-owners", key: "propertyOwners" },
  { href: "/about", key: "about" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
];

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#C5A46D] focus:text-[#0E241C] focus:px-4 focus:py-2 focus:text-sm focus:rounded-sm"
      >
        {t("skipToContent")}
      </a>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E241C]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded-sm"
            onClick={() => setMobileOpen(false)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-light.svg"
              alt="Huurbaken"
              width={180}
              height={36}
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium tracking-tight transition-colors ${
                    active
                      ? "text-[#F7F5F0] underline decoration-[#C5A46D] decoration-2 underline-offset-8"
                      : "text-[#D0D8D3] hover:text-white"
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3.5">
            <LanguageSwitcher variant="dark" />
            <Link
              href="/contact"
              className="inline-flex items-center rounded-sm bg-[#C5A46D] px-5 py-2.5 text-sm font-semibold text-[#0E241C] transition-colors hover:bg-[#D4B47D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E241C]"
            >
              {t("contactCta")}
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-3">
            <LanguageSwitcher variant="dark" />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-white/5 text-[#F7F5F0] transition-colors hover:bg-white/10"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0E241C]"
            >
              <nav
                aria-label="Mobile"
                className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-8"
              >
                {NAV_LINKS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-sm px-3 py-3 text-base font-medium transition-colors ${
                        active
                          ? "bg-white/10 text-[#C5A46D]"
                          : "text-[#EAE5DC] hover:bg-white/5"
                      }`}
                    >
                      {t(item.key)}
                    </Link>
                  );
                })}
                <div className="pt-3">
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center rounded-sm bg-[#C5A46D] px-5 py-3 text-sm font-semibold text-[#0E241C] transition-colors hover:bg-[#D4B47D]"
                  >
                    {t("contactCta")}
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
