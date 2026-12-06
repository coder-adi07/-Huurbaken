import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check, Info } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import type { AppLocale } from "@/i18n/routing";
import { PageHeader } from "@/components/PageHeader";
import { PropertyInquiryForm } from "@/components/PropertyInquiryForm";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as AppLocale, "/contact", "contact");
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contactPage");
  const asidePoints = t.raw("asidePoints") as string[];

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="py-14 sm:py-20 bg-[#F7F5F0]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <PropertyInquiryForm />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <Reveal>
                <div className="rounded-sm border border-[#DED8CE] bg-white p-7 space-y-5">
                  <h2 className="font-serif text-2xl font-medium text-[#1E2220]">
                    {t("asideTitle")}
                  </h2>
                  <ul className="space-y-4">
                    {asidePoints.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-[#142921] text-[#C4A476]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="text-sm leading-relaxed text-[#525A55]">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-sm border border-[#D8CFC2] bg-[#EAE5DC]/65 p-5 flex items-start gap-3">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7B4F]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[#525A55]">
                    {t("testNotice")}
                  </p>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
