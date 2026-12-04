import { ChevronPattern } from "./ChevronPattern";

export function PageHero({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="surface-forest relative overflow-hidden bg-forest py-16 text-white sm:py-24">
      <ChevronPattern />
      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 sm:px-8">
        <h1 className="max-w-4xl text-[clamp(2.4rem,6vw,4.25rem)] font-black text-white">
          {title}
        </h1>
        {subtitle ? <p className="max-w-2xl text-lg leading-relaxed text-lime-light">{subtitle}</p> : null}
        {children}
      </div>
    </section>
  );
}
