import { Reveal } from "./Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="border-b border-[#DED8CE] bg-[#EAE5DC]/45 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl space-y-4">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7B4F]">
            <span className="h-px w-6 bg-[#9A7B4F]" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1] tracking-tight text-[#1E2220]">
            {title}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#525A55]">
            {subtitle}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
