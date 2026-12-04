import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { clients } from "@/content/clients";

export async function LogoStrip() {
  const t = await getTranslations("home");

  if (clients.length === 0) return null;

  return (
    <section className="border-b border-line bg-white">
      <div data-reveal className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-7 px-6 py-7">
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
        </div>
      </div>
    </section>
  );
}
