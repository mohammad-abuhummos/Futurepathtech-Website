import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { caseStudies } from "@/content/case-studies";
import { testimonials } from "@/content/testimonials";


export async function ResultsSection() {
  const t = await getTranslations("home");
  const isDev = process.env.NODE_ENV !== "production";
  const studies = caseStudies;
  const quotes = testimonials;

  if (!isDev && studies.length === 0 && quotes.length === 0) return null;

  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-6">
        {studies.length > 0 || isDev ? (
          <>
            <div className="flex flex-col gap-3.5">
              <p className="text-[13px] font-semibold tracking-[0.08em] text-content uppercase">
                {t("resultsEyebrow")}
              </p>
              <h2 className="section-title font-black text-forest">{t("resultsTitle")}</h2>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {studies.length > 0
                ? studies.map((study) => (
                    <article key={study.client} className="flex flex-col overflow-hidden rounded-md bg-white">
                      <div className="relative aspect-[16/10]">
                        <Image
                          src={study.image}
                          alt={study.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 92vw, 360px"
                          className="object-cover"
                        />
                      </div>
                      <StudyCopy client={study.client} work={study.work} result={study.result} />
                    </article>
                  ))
                : (t.raw("photoSlots") as string[]).map((shot) => (
                    <article key={shot} className="flex flex-col overflow-hidden rounded-md bg-white">
                      <PhotoPlaceholder label={shot} />
                      <StudyCopy client={t("clientSlot")} work={t("workSlot")} result={t("resultSlot")} />
                    </article>
                  ))}
            </div>
          </>
        ) : null}

        {quotes.length > 0 || isDev ? (
          <>
            <h2 className="section-title mt-6 font-black text-forest">{t("quotesTitle")}</h2>
            <div className="grid gap-5 lg:grid-cols-2">
              {(quotes.length > 0
                ? quotes
                : [
                    { quote: t("quoteSlot"), name: t("nameSlot"), role: t("roleSlot"), initial: "A", tone: "lime" as const },
                    { quote: t("quoteSlot"), name: t("nameSlot"), role: t("roleSlot"), initial: "B", tone: "sky" as const },
                  ]
              ).map((quote, index) => (
                <figure
                  key={`${quote.name}-${index}`}
                  className="surface-forest flex flex-col gap-6 rounded-lg bg-forest p-8 text-white"
                >
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="#9FE870" aria-hidden="true">
                    <path d="M9.5 6C6.5 7 4.5 9.6 4.5 13v5h6v-6H7.6c.2-1.9 1.3-3.2 2.9-3.8L9.5 6zm10 0c-3 1-5 3.6-5 7v5h6v-6h-2.9c.2-1.9 1.3-3.2 2.9-3.8L19.5 6z" />
                  </svg>
                  <blockquote className="text-[19px] leading-normal text-white">{quote.quote}</blockquote>
                  <figcaption className="flex items-center gap-3">
                    <span
                      className={`inline-flex size-12 items-center justify-center rounded-full border-2 border-white text-lg font-bold text-forest ${
                        quote.tone === "sky" ? "bg-pathcrm" : "bg-lime"
                      }`}
                    >
                      {quote.initial}
                    </span>
                    <span className="text-sm leading-snug text-[#C5D9B8]">
                      <b className="text-white">{quote.name}</b>
                      <br />
                      {quote.role}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </>
        ) : null}

        {isDev ? <p className="text-[13px] text-content">{t("placeholderNote")}</p> : null}
      </div>
    </section>
  );
}

function StudyCopy({ client, work, result }: { client: string; work: string; result: string }) {
  return (
    <div className="flex flex-col gap-2 p-[22px]">
      <span className="text-xs font-bold tracking-[0.06em] text-content">{client}</span>
      <h3 className="text-xl font-extrabold tracking-[-0.03em] text-forest">{work}</h3>
      <span className="self-start rounded-full bg-lime-light px-3 py-1.5 text-[13px] font-bold text-forest">
        {result}
      </span>
    </div>
  );
}

function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-lime-light">
      <div className="relative flex max-w-[280px] flex-col items-center gap-2.5 px-6 text-center text-forest-2">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <circle cx="9" cy="10.5" r="1.8" />
          <path d="M21 16l-5-5-8 8" />
        </svg>
        <div className="text-[11px] font-bold tracking-[0.1em]">PHOTO</div>
        <p className="text-sm leading-snug">{label}</p>
      </div>
    </div>
  );
}
