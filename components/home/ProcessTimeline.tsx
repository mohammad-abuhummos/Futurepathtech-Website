import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";

export async function ProcessTimeline() {
  const t = await getTranslations("home");
  const steps = t.raw("steps") as string[];

  return (
    <section id="process" className="bg-white py-20 sm:py-28">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-14 px-6">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3.5">
            <p className="text-[13px] font-semibold tracking-[0.08em] text-content uppercase">
              {t("processEyebrow")}
            </p>
            <h2 className="section-title font-black text-forest">{t("processTitle")}</h2>
            <p className="text-[17px] text-content">{t("processLine")}</p>
          </div>
          <Button href="/how-we-work" variant="ghost">
            {t("processLink")}
          </Button>
        </div>
        <div data-process className="relative">
          <div
            data-process-line="y"
            aria-hidden="true"
            className="absolute start-7 top-7 bottom-7 w-0.5 origin-top bg-[repeating-linear-gradient(180deg,#9FE870_0_10px,transparent_10px_18px)] md:hidden"
          />
          <div
            data-process-line="x"
            aria-hidden="true"
            className="absolute start-7 end-7 top-7 hidden h-0.5 origin-left bg-[repeating-linear-gradient(90deg,#9FE870_0_10px,transparent_10px_18px)] md:block"
          />
          <ol className="grid gap-6 md:grid-cols-5">
            {steps.map((step, index) => {
              const last = index === steps.length - 1;
              return (
                <li key={step} data-process-step className="relative flex flex-col items-start gap-3.5">
                  <span
                    className={`relative z-[1] flex size-14 items-center justify-center rounded-full border-[6px] border-white font-display text-lg font-black ${
                      last ? "bg-forest text-lime" : "bg-lime text-forest"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[22px] font-extrabold tracking-[-0.03em] text-forest">{step}</h3>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
