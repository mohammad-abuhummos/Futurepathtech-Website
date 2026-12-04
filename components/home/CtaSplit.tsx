import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { ChevronPattern } from "@/components/ui/ChevronPattern";
import { company } from "@/lib/site";

export async function CtaSplit() {
  const t = await getTranslations("home");
  const common = await getTranslations("common");

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <div data-reveal className="surface-forest relative grid grid-cols-1 overflow-hidden rounded-lg bg-forest lg:grid-cols-2">
          <ChevronPattern opacity={0.09} />
          <div className="relative flex min-w-0 flex-col justify-center gap-5 px-6 py-12 text-white sm:px-14 sm:py-16">
            <h2 className="section-title font-black text-white">{t("ctaTitle")}</h2>
            <p className="max-w-[460px] text-lg leading-relaxed text-lime-light">{t("ctaText")}</p>
            <div className="mt-2 flex flex-wrap gap-2.5">
              <Button href="/contact" size="lg">
                {t("primary")}
              </Button>
              <Button
                href={company.whatsapp}
                external
                variant="ghost"
                tone="dark"
                size="lg"
                className="border-white/60"
              >
                {common("whatsapp")}
              </Button>
            </div>
          </div>
          <div className="relative min-w-0 p-6">
            <div className="relative aspect-[4/3] h-full min-h-[240px] overflow-hidden rounded-[24px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)]">
              <Image
                src="/images/home/support-call.webp"
                alt={t("ctaAlt")}
                fill
                sizes="(max-width: 1024px) 92vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
