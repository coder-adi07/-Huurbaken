import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Gem,
  Handshake,
  Home,
  PlayCircle,
  Scale,
  ShieldCheck,
  User,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/metadata";
import type { AppLocale } from "@/i18n/routing";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { PropertyInquiryForm } from "@/components/PropertyInquiryForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale as AppLocale, "/", "home");
}

const TRUST_ICONS = [Handshake, ShieldCheck, Clock, Gem];
const WHY_ICONS = [Home, Scale, User, CheckCircle2];
const PROPERTY_IMAGES = [
  "/images/rented-apartment.jpg",
  "/images/multi-family.jpg",
  "/images/investment-portfolio.jpg",
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tHero = await getTranslations("hero");
  const tTrust = await getTranslations("trust");
  const tWhy = await getTranslations("why");
  const tProcess = await getTranslations("process");
  const tPropertyTypes = await getTranslations("propertyTypes");
  const tFaq = await getTranslations("faq");
  const tFinalCta = await getTranslations("finalCta");

  const trustItems = tTrust.raw("items") as Array<{
    title: string;
    description: string;
  }>;
  const whyPoints = tWhy.raw("points") as Array<{
    title: string;
    description: string;
  }>;
  const processSteps = tProcess.raw("steps") as Array<{
    number: string;
    title: string;
    description: string;
  }>;
  const propertyCards = tPropertyTypes.raw("cards") as Array<{
    title: string;
    description: string;
    imageAlt: string;
  }>;
  const faqItems = (tFaq.raw("items") as FaqItem[]).slice(0, 4);

  return (
    <>
      {/* 1. Hero — Deep Forest Green Atmospheric Banner with Blended Architecture */}
      <section className="relative overflow-hidden bg-[#0E241C] text-[#F7F5F0]">
        {/* Right-aligned Architectural Photography with Smooth Forest Fade */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="relative h-full w-full lg:ml-auto lg:w-[66%]">
            <Image
              src="/images/hero-building.jpg"
              alt={tHero("imageAlt")}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover object-center opacity-55 lg:opacity-90"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #0E241C 0%, #0E241C 34%, rgba(14,36,28,0.88) 52%, rgba(14,36,28,0.28) 78%, rgba(14,36,28,0.18) 100%)",
            }}
          />
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,36,28,0.75) 0%, rgba(14,36,28,0.88) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <Reveal className="max-w-xl space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.06] tracking-tight">
              <span className="block text-[#F7F5F0]">{tHero("titleLead")}</span>
              <span className="block text-[#D4B886] mt-1">
                {tHero("titleAccent")}
              </span>
            </h1>

            <p className="max-w-md text-base sm:text-lg leading-relaxed text-[#DCE3DF]">
              {tHero("subtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#inquiry-form"
                className="inline-flex items-center gap-2 rounded-sm bg-[#C5A46D] px-6 py-3.5 text-sm font-semibold text-[#0E241C] transition-colors hover:bg-[#D4B47D]"
              >
                <span>{tHero("primaryCta")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 rounded-sm border border-white/35 bg-black/20 px-5 py-3.5 text-sm font-medium text-[#F7F5F0] backdrop-blur-xs transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <span>{tHero("secondaryCta")}</span>
                <PlayCircle className="h-4 w-4 text-[#D4B886]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Trust Strip */}
      <section className="border-b border-[#E2DACD] bg-[#F4EFE6]">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {trustItems.map((item, idx) => {
              const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
              return (
                <div key={item.title} className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center text-[#142921]">
                    <Icon className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E2220]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#525A55]">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Why Huurbaken? (Split Layout + 4 Beige Cards) */}
      <section className="bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4 space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2220]">
                {tWhy("title")}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#525A55]">
                {tWhy("lead")}
              </p>
              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#142921] hover:underline decoration-[#9A7B4F] underline-offset-4"
                >
                  <span>{tWhy("learnMore")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {whyPoints.map((point, idx) => {
                const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                return (
                  <Reveal key={point.title} delay={idx * 0.05}>
                    <div className="h-full rounded-sm border border-[#E6DFD3] bg-[#F4EFE6]/85 p-5 text-center flex flex-col items-center justify-center space-y-2.5">
                      <Icon
                        className="h-7 w-7 text-[#142921] stroke-[1.4]"
                        aria-hidden="true"
                      />
                      <h3 className="font-serif text-lg font-medium text-[#1E2220]">
                        {point.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#525A55]">
                        {point.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. How It Works (Warm Sand Horizontal Band + 3 Numbered Steps + Right Photo) */}
      <section className="border-y border-[#E2DACD] bg-[#F4EFE6] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-3 space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2220]">
                {tProcess("eyebrow")}
              </h2>
              <p className="text-sm leading-relaxed text-[#525A55]">
                {tProcess("subtitle")}
              </p>
              <div className="pt-1">
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#142921] hover:underline decoration-[#9A7B4F] underline-offset-4"
                >
                  <span>{tProcess("cta")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {processSteps.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.06}>
                  <div className="relative text-center space-y-2.5 px-1">
                    <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#0E241C] text-xs font-semibold text-[#F7F5F0]">
                      {idx + 1}
                    </div>
                    <h3 className="text-sm font-semibold text-[#1E2220]">
                      {step.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#525A55]">
                      {step.description}
                    </p>
                    {idx < processSteps.length - 1 && (
                      <ArrowRight
                        className="hidden sm:block absolute -right-4 top-2.5 h-4 w-4 text-[#9A7B4F]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12} className="lg:col-span-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#DED8CE]">
                <Image
                  src="/images/rented-apartment.jpg"
                  alt={tWhy("imageAlt")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Property Types We Purchase */}
      <section className="bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4 space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#1E2220]">
                {tPropertyTypes("title")}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#525A55]">
                {tPropertyTypes("subtitle")}
              </p>
              <div className="pt-1">
                <Link
                  href="/property-owners"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#142921] hover:underline decoration-[#9A7B4F] underline-offset-4"
                >
                  <span>{tPropertyTypes("findOutMore")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {propertyCards.map((card, idx) => (
                <Reveal key={card.title} delay={idx * 0.06}>
                  <Link
                    href="/property-owners"
                    className="group relative block aspect-[4/3] overflow-hidden rounded-sm border border-[#DED8CE] bg-[#EAE5DC]"
                  >
                    <Image
                      src={PROPERTY_IMAGES[idx % PROPERTY_IMAGES.length]}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(14,36,28,0) 45%, rgba(14,36,28,0.88) 100%)",
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="text-sm font-semibold text-[#F7F5F0]">
                        {card.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Let's talk about your property + Embedded Compact Inquiry Form */}
      <section
        id="inquiry-form"
        className="relative overflow-hidden bg-[#0E241C] py-16 sm:py-20 text-[#F7F5F0]"
      >
        {/* Subtle Architectural Line-Art Watermark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 220"
          className="pointer-events-none absolute left-1/3 bottom-0 h-56 w-auto text-[#C5A46D]/12"
          fill="none"
        >
          <path
            d="M20 220V85L85 45V220M85 220V20L165 65V220M165 220V95L235 125V220"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5 space-y-5">
              <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] tracking-tight">
                {tFinalCta("title")}
              </h2>
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#D0D8D3]">
                {tFinalCta("subtitle")}
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#C5A46D] px-6 py-3 text-sm font-semibold text-[#0E241C] transition-colors hover:bg-[#D4B47D]"
                >
                  <span>{tHero("primaryCta")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <PropertyInquiryForm variant="compact" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="bg-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4 space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2220]">
                {tFaq("title")}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#525A55]">
                {tFaq("subtitle")}
              </p>
              <div className="pt-1">
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#142921] hover:underline decoration-[#9A7B4F] underline-offset-4"
                >
                  <span>{tFaq("viewAll")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <FaqAccordion items={faqItems} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
