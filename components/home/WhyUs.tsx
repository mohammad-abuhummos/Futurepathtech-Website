import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Icon, type IconName } from "@/components/ui/Icon";

const icons: IconName[] = ["person", "chart", "shield", "clock"];

export async function WhyUs() {
  const t = await getTranslations("home");
  const reasons = t.raw("why") as { title: string; text: string }[];

  return (
    <section id="about" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 px-6 min-[1064px]:grid-cols-2 min-[1064px]:gap-16">
        <div data-reveal className="relative">
          <div className="relative aspect-square overflow-hidden rounded-lg shadow-[0_18px_40px_rgba(14,15,12,0.08)]">
            <Image
              src="/images/home/team-planning.webp"
              alt={t("teamAlt")}
              fill
              sizes="(max-width: 1024px) 92vw, 560px"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-x-5 bottom-5 flex items-center gap-3.5 rounded-md bg-forest px-5 py-[18px] text-white">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-lime text-forest">
              <Icon name="forward" className="size-[22px]" />
            </span>
            <span className="text-[15px] leading-snug">
              <b>{t("slogan")}</b>
              <br />
              <span className="text-[#C5D9B8]">{t("sloganDetail")}</span>
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div data-reveal>
            <p className="text-[13px] font-semibold tracking-[0.08em] text-content uppercase">
              {t("whyEyebrow")}
            </p>
            <h2 className="section-title mb-3 font-black text-forest">{t("whyTitle")}</h2>
          </div>
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              data-reveal
              className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 border-b border-line py-5"
            >
              <span className="flex size-12 items-center justify-center rounded-[14px] bg-white text-forest">
                <Icon name={icons[index] ?? "check"} className="size-[22px]" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl font-extrabold tracking-[-0.03em] text-forest">{reason.title}</h3>
                <p className="text-[15px] leading-normal text-content">{reason.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
