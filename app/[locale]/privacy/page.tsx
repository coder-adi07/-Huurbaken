import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata } from "@/lib/metadata";
import type { AppLocale } from "@/i18n/routing";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as AppLocale, "/privacy", "privacy");
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("pages.privacy");
  const sections = t.raw("sections") as Array<{
    heading: string;
    body: string;
  }>;

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="py-16 sm:py-20 bg-[#F7F5F0]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-10 space-y-8">
          {sections.map((section) => (
            <div
              key={section.heading}
              className="rounded-sm border border-[#DED8CE] bg-white p-7 space-y-2.5"
            >
              <h2 className="font-serif text-2xl font-medium text-[#1E2220]">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#525A55]">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
