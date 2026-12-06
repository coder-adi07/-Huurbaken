import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata } from "@/lib/metadata";
import type { AppLocale } from "@/i18n/routing";
import { PageHeader } from "@/components/PageHeader";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as AppLocale, "/faq", "faq");
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("faq");
  const items = t.raw("items") as FaqItem[];

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="py-16 sm:py-24 bg-[#F7F5F0]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <FaqAccordion items={items} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
