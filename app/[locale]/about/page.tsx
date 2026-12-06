import Image from "next/image";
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
  return buildPageMetadata(locale as AppLocale, "/about", "about");
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("pages.about");
  const tAboutSection = await getTranslations("aboutSection");
  const principles = t.raw("principles") as Array<{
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
            <Reveal className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-3xl font-medium text-[#1E2220]">
                {tAboutSection("title")}
              </h2>
              <p className="text-base leading-relaxed text-[#525A55]">
                {tAboutSection("paragraph1")}
              </p>
              <p className="text-base leading-relaxed text-[#525A55]">
                {tAboutSection("paragraph2")}
              </p>
              <div className="rounded-sm border border-[#DED8CE] bg-[#EAE5DC]/50 p-5 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A7B4F]">
                  {t("noteTitle")}
                </p>
                <p className="text-sm leading-relaxed text-[#525A55]">
                  {t("noteBody")}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DED8CE] bg-[#EAE5DC]">
                <Image
                  src="/images/investment-portfolio.jpg"
                  alt="European residential courtyard and apartment buildings"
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
          <Reveal>
            <h2 className="font-serif text-3xl font-medium text-[#1E2220]">
              {t("principlesTitle")}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full rounded-sm border border-[#DED8CE] bg-white p-7 space-y-3">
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
