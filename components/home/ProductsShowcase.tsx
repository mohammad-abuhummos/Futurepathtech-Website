import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { CrmPreview, HrPreview, PosPreview } from "./previews/ProductPreviews";

export async function ProductsShowcase() {
  const t = await getTranslations("home");
  const products = await getTranslations("products");

  return (
    <section id="products" className="bg-white py-20 sm:py-28">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-6">
        <div data-reveal className="flex max-w-[720px] flex-col gap-3.5">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-content uppercase">
            {t("productsEyebrow")}
          </p>
          <h2 className="section-title font-black text-forest">{t("productsTitle")}</h2>
          <p className="max-w-[640px] text-lg leading-relaxed text-content">{t("productsIntro")}</p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 min-[1080px]:grid-cols-3">
          <ProductCard
            icon="/brand/pathhr-icon.svg"
            name={products("pathhr.name")}
            tagline={products("pathhr.tagline")}
            summary={products("pathhr.summary")}
            demoHref="/contact?product=pathhr"
            learnHref="/products#pathhr"
            demo={t("demo")}
            learn={t("learnMore")}
            preview={
              <HrPreview title={t("hrPreview")} present={t("present")} leave={t("onLeave")} />
            }
          />
          <ProductCard
            icon="/brand/pathpos-icon.svg"
            name={products("pathpos.name")}
            tagline={products("pathpos.tagline")}
            summary={products("pathpos.summary")}
            demoHref="/contact?product=pathpos"
            learnHref="/products#pathpos"
            demo={t("demo")}
            learn={t("learnMore")}
            preview={
              <PosPreview
                title={t("posPreview")}
                items={t.raw("posItems") as string[]}
                total={t("total")}
                pay={t("pay")}
              />
            }
          />
          <ProductCard
            icon="/brand/pathcrm-icon.svg"
            name={products("pathcrm.name")}
            tagline={products("pathcrm.tagline")}
            summary={products("pathcrm.summary")}
            demoHref="/contact?product=pathcrm"
            learnHref="/products#pathcrm"
            demo={t("demo")}
            learn={t("learnMore")}
            preview={
              <CrmPreview
                title={t("crmPreview")}
                columns={[
                  { label: t("new"), count: 3, card: "bg-mist", dot: "bg-pathcrm" },
                  { label: t("proposal"), count: 2, card: "bg-mist", dot: "bg-pathpos" },
                  { label: t("won"), count: 2, card: "bg-lime-light", dot: "bg-lime" },
                ]}
              />
            }
          />
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  icon,
  name,
  tagline,
  summary,
  demoHref,
  learnHref,
  demo,
  learn,
  preview,
}: {
  icon: string;
  name: string;
  tagline: string;
  summary: string;
  demoHref: string;
  learnHref: string;
  demo: string;
  learn: string;
  preview: React.ReactNode;
}) {
  return (
    <article data-reveal className="group flex flex-col gap-5 rounded-lg bg-mist p-7 transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(14,15,12,0.08)] motion-reduce:transform-none">
      <div className="rounded-md transition-shadow duration-200 group-hover:shadow-[0_18px_40px_rgba(14,15,12,0.18)]">
        {preview}
      </div>
      <div className="flex items-center gap-3">
        <Image src={icon} alt="" width={44} height={44} className="brand-logo size-11" />
        <div>
          <h3 className="text-[22px] font-black tracking-[-0.03em] text-forest">{name}</h3>
          <p className="text-sm font-semibold text-ink">{tagline}</p>
        </div>
      </div>
      <p className="text-[15px] leading-normal text-content">{summary}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        <Button href={demoHref} variant="secondary" className="text-sm">
          {demo}
        </Button>
        <Button href={learnHref} variant="ghost" className="px-4 text-sm">
          {learn}
        </Button>
      </div>
    </article>
  );
}
