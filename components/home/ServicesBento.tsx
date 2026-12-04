import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";
import { CampaignPreview } from "./previews/CampaignPreview";
import { CodePreview } from "./previews/CodePreview";

export async function ServicesBento() {
  const t = await getTranslations("home");
  const techTags = t.raw("techTags") as string[];
  const marketingTags = t.raw("marketingTags") as string[];

  return (
    <section id="services" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-6">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex max-w-[640px] flex-col gap-3.5">
            <p className="text-[13px] font-semibold tracking-[0.08em] text-content uppercase">
              {t("whatEyebrow")}
            </p>
            <h2 className="section-title font-black text-forest">{t("whatTitle")}</h2>
          </div>
          <p className="max-w-[440px] text-[17px] leading-relaxed text-content">{t("whatIntro")}</p>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <article data-reveal className="flex flex-col gap-[22px] rounded-md bg-white p-8 shadow-[0_1px_0_rgba(14,15,12,0.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(14,15,12,0.08)] motion-reduce:transform-none">
            <CodePreview title={t("codeTitle")} status={t("codeStatus")} />
            <div className="flex flex-col gap-2.5">
              <h3 className="text-[30px] font-black tracking-[-0.035em] text-forest">{t("techTitle")}</h3>
              <p className="text-base leading-relaxed text-content">{t("techText")}</p>
            </div>
            <Tags tags={techTags} />
            <Link href="/services#technology" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-forest">
              {t("techLink")}
              <Icon name="arrow" directional className="size-4" />
            </Link>
          </article>
          <article data-reveal className="surface-forest flex flex-col gap-[22px] rounded-md bg-forest p-8 transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(14,15,12,0.16)] motion-reduce:transform-none">
            <CampaignPreview
              title={t("campaignTitle")}
              metrics={[t("reach"), t("clicks"), t("sales")]}
            />
            <div className="flex flex-col gap-2.5">
              <h3 className="text-[30px] font-black tracking-[-0.035em] text-white">{t("marketingTitle")}</h3>
              <p className="text-base leading-relaxed text-lime-light">{t("marketingText")}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {marketingTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-forest-2 bg-[#1F4206] px-3 py-[7px] text-[13px] font-medium text-lime-light"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link href="/services#marketing" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-lime">
              {t("marketingLink")}
              <Icon name="arrow" directional className="size-4" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-line bg-white px-3 py-[7px] text-[13px] font-medium text-forest"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
