import { Button } from "./Button";
import { ChevronPattern } from "./ChevronPattern";

export function CTASection({
  title,
  text,
  primary,
  secondary,
}: {
  title: string;
  text?: string;
  primary: { href: string; label: string; external?: boolean };
  secondary?: { href: string; label: string; external?: boolean };
}) {
  return (
    <section className="surface-forest relative overflow-hidden bg-forest py-16 text-white sm:py-24">
      <ChevronPattern />
      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-5 sm:px-8">
        <h2 className="max-w-3xl text-[clamp(2rem,5vw,3.5rem)] font-black text-white">
          {title}
        </h2>
        {text ? <p className="max-w-2xl text-lg text-lime-light">{text}</p> : null}
        <div className="flex flex-wrap gap-3">
          <Button href={primary.href} external={primary.external} tone="dark">
            {primary.label}
          </Button>
          {secondary ? (
            <Button
              href={secondary.href}
              external={secondary.external}
              variant="ghost"
              tone="dark"
            >
              {secondary.label}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
