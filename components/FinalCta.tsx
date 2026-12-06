import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "./Reveal";

export function FinalCta() {
  const t = useTranslations("finalCta");

  return (
    <section className="bg-[#142921] text-[#F7F5F0] py-20 sm:py-24 border-t border-[#233F34]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C4A476]">
              {t("eyebrow")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] tracking-tight">
              {t("title")}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#D0D8D3]">
              {t("subtitle")}
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#F7F5F0] px-7 py-4 text-sm font-semibold text-[#142921] transition-colors hover:bg-[#EAE5DC]"
            >
              <span>{t("button")}</span>
              <ArrowUpRight className="h-4 w-4 text-[#9A7B4F]" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
