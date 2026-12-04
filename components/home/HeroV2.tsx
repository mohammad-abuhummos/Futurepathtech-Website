import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { ChevronPattern } from "@/components/ui/ChevronPattern";
import { Icon } from "@/components/ui/Icon";

const cardShadow = "shadow-[0_18px_40px_rgba(14,15,12,0.18)]";

export async function HeroV2() {
  const t = await getTranslations("home");

  return (
    <section data-hero className="surface-forest relative overflow-hidden bg-forest text-white">
      <ChevronPattern opacity={0.09} />
      <div className="relative mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-6 py-16 sm:py-20 min-[1064px]:grid-cols-2 min-[1064px]:gap-14 min-[1064px]:py-[88px] min-[1064px]:pb-[104px]">
        <div data-hero-copy className="flex flex-col items-start gap-6">
          <span data-hero-item className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-[7px] text-[13px] font-semibold text-forest">
            <Icon name="check" className="size-4" />
            {t("badge")}
          </span>
          <h1 data-hero-item className="hero-title font-black text-white">
            {t("line1")}
            <br />
            <span className="text-lime">{t("line2")}</span>
          </h1>
          <p data-hero-item className="max-w-[520px] text-[19px] leading-relaxed text-lime-light">{t("subtitle")}</p>
          <div data-hero-item className="flex flex-wrap gap-2.5">
            <Button href="/contact" size="lg">
              {t("primary")}
              <Icon name="arrow" directional className="size-[18px]" />
            </Button>
            <Button href="/products" variant="ghost" tone="dark" size="lg" className="border-white/60">
              {t("secondary")}
            </Button>
          </div>
          <div data-hero-item className="mt-3 flex w-full flex-wrap gap-x-[22px] gap-y-4 border-t border-forest-2 pt-6">
            <Office name={t("london")} detail={t("londonDetail")} />
            <Office name={t("amman")} detail={t("ammanDetail")} />
          </div>
        </div>

        <div className="relative min-[1064px]:py-7 min-[1064px]:ps-7 min-[1064px]:pe-6 min-[1064px]:pb-10">
          <div
            data-hero-frame
            className="relative aspect-[4/5] overflow-hidden rounded-lg bg-forest-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22)]"
          >
            <Image
              src="/images/home/hero-team-laptop.webp"
              alt={t("heroAlt")}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 540px"
              data-hero-photo
              className="object-cover will-change-transform"
            />
          </div>

          <div
            className={`hero-card mt-4 flex items-center gap-3 rounded-md bg-white p-3.5 min-[1064px]:absolute min-[1064px]:start-0 min-[1064px]:top-0 min-[1064px]:mt-0 ${cardShadow}`}
          >
            <span className="flex size-[34px] items-center justify-center rounded-[10px] bg-lime text-forest">
              <Icon name="check" className="size-4" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[13px] font-bold text-forest">{t("launched")}</span>
              <span className="text-xs text-content">{t("launchedDetail")}</span>
            </span>
          </div>

          <div
            className={`hero-card hero-card-2 mt-3 flex w-full max-w-[240px] flex-col gap-3 rounded-md bg-white p-4 min-[1064px]:absolute min-[1064px]:end-[-24px] min-[1064px]:bottom-0 min-[1064px]:mt-0 ${cardShadow}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-forest">{t("leads")}</span>
              <span className="rounded-full bg-lime-light px-2 py-0.5 text-[11px] font-bold text-forest">
                {t("growing")}
              </span>
            </div>
            <div className="flex h-16 items-end gap-[7px]" aria-hidden="true">
              <span className="h-[30%] flex-1 rounded-md bg-lime-light" />
              <span className="h-[42%] flex-1 rounded-md bg-lime-light" />
              <span className="h-[38%] flex-1 rounded-md bg-lime-light" />
              <span className="h-[58%] flex-1 rounded-md bg-[#C5E9AC]" />
              <span className="h-[72%] flex-1 rounded-md bg-lime" />
              <span className="h-full flex-1 rounded-md bg-forest" />
            </div>
          </div>

          <div
            className={`hero-card hero-card-3 mt-3 flex items-center gap-2.5 rounded-md bg-white px-3.5 py-3 min-[1064px]:absolute min-[1064px]:start-[-20px] min-[1064px]:bottom-24 min-[1064px]:mt-0 ${cardShadow}`}
          >
            <span className="flex">
              <Avatar letter="D" tone="bg-lime" />
              <Avatar letter="M" tone="bg-pathpos" className="-ms-2" />
              <Avatar letter="S" tone="bg-pathcrm" className="-ms-2" />
            </span>
            <span className="text-xs leading-snug font-semibold text-forest">
              {t("teamCardLine1")}
              <br />
              {t("teamCardLine2")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Office({ name, detail }: { name: string; detail: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full bg-forest-2 text-lime">
        <Icon name="pin" className="size-[18px]" />
      </span>
      <span className="text-sm leading-snug text-lime-light">
        <b className="text-white">{name}</b>
        <br />
        {detail}
      </span>
    </div>
  );
}

function Avatar({ letter, tone, className = "" }: { letter: string; tone: string; className?: string }) {
  return (
    <span
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-forest ${tone} ${className}`}
    >
      {letter}
    </span>
  );
}
