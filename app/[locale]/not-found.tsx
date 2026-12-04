import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { ChevronPattern } from "@/components/ui/ChevronPattern";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <section className="surface-forest relative overflow-hidden bg-forest py-24 text-white">
      <ChevronPattern />
      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 sm:px-8">
        <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-black text-white">{t("title")}</h1>
        <p className="max-w-xl text-lg text-lime-light">{t("text")}</p>
        <Button href="/" className="w-fit">
          {t("home")}
        </Button>
      </div>
    </section>
  );
}
