import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check } from "lucide-react";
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
  return buildPageMetadata(
    locale as AppLocale,
    "/property-owners",
    "propertyOwners"
  );
}

export default async function PropertyOwnersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("pages.propertyOwners");
  const tBenefits = await getTranslations("benefits");
  const scenarios = t.raw("scenarios") as Array<{
    title: string;
    description: string;
  }>;
  const benefitItems = tBenefits.raw("items") as Array<{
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

      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#DED8CE]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E2220]">
                {t("scenariosTitle")}
              </h2>
              <div className="divide-y divide-[#DED8CE] border-t border-[#DED8CE]">
                {scenarios.map((item) => (
                  <div key={item.title} className="py-5 space-y-1.5">
                    <h3 className="font-serif text-xl font-medium text-[#1E2220]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#525A55]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DED8CE] bg-[#EAE5DC]">
                <Image
                  src="/images/multi-family.jpg"
                  alt="Huurbaken multi-family residential building"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#EAE5DC]/45">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7B4F]">
              {tBenefits("eyebrow")}
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#1E2220]">
              {tBenefits("title")}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefitItems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full rounded-sm border border-[#DED8CE] bg-white p-6 space-y-2.5">
                  <div className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-[#142921] text-[#C4A476]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#1E2220]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#525A55]">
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
