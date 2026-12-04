import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { clients } from "@/content/clients";

export async function LogoStrip() {
  const t = await getTranslations("home");
  const showPlaceholders = clients.length === 0 && process.env.NODE_ENV !== "production";

  if (clients.length === 0 && !showPlaceholders) return null;

  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-7 px-6 py-7">
        <span className="text-[13px] font-semibold tracking-[0.08em] text-content uppercase">
          {t("logoStrip")}
        </span>
        <div className="flex min-w-[240px] flex-1 flex-wrap gap-3.5">
          {clients.map((client) => (
            <Image
              key={client.name}
              src={client.src}
              alt={client.name}
              width={140}
              height={44}
              className="h-11 w-auto object-contain"
            />
          ))}
          {showPlaceholders
            ? Array.from({ length: 6 }, (_, index) => (
                <span
                  key={index}
                  className="flex h-11 min-w-[110px] flex-1 items-center justify-center rounded-sm border border-dashed border-[#9AAE8C] text-xs text-[#6B7F5E]"
                >
                  {t("logoSlot")}
                </span>
              ))
            : null}
        </div>
      </div>
    </section>
  );
}
