import { getTranslations } from "next-intl/server";

export async function SkipLink() {
  const t = await getTranslations("common");

  return (
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-lime focus:px-4 focus:py-3 focus:text-forest"
    >
      {t("skip")}
    </a>
  );
}
