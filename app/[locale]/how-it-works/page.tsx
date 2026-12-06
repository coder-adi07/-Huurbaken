import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata } from "@/lib/metadata";
import type { AppLocale } from "@/i18n/routing";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as AppLocale, "/how-it-works", "howItWorks");
}

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("pages.howItWorks");
  const details = t.raw("details") as Array<{
    step: string;
    title: string;
    description: string;
  }>;

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="py-16 sm:py-24 bg-[#F7F5F0]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-12">
          <Reveal>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E2220]">
              {t("detailsTitle")}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {details.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="h-full rounded-sm border border-[#DED8CE] bg-white p-7 sm:p-8 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A7B4F]">
                    {item.step}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#1E2220]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#525A55]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
