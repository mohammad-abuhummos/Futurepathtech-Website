"use client";

import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/lib/site";

export function WhatsAppButton() {
  const t = useTranslations("common");

  return (
    <a
      href={company.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp")}
      className="surface-forest fixed end-5 bottom-5 z-30 inline-flex size-14 items-center justify-center rounded-full bg-lime text-forest shadow-none"
    >
      <Icon name="chat" />
    </a>
  );
}
