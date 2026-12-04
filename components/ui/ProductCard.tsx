import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Button } from "./Button";

const icons = {
  pathhr: { src: "/brand/pathhr-icon.svg", accent: "bg-pathhr" },
  pathpos: { src: "/brand/pathpos-icon.svg", accent: "bg-pathpos" },
  pathcrm: { src: "/brand/pathcrm-icon.svg", accent: "bg-pathcrm" },
} as const;

export function ProductCard({
  product,
  name,
  tagline,
  summary,
  href,
  action,
}: {
  product: keyof typeof icons;
  name: string;
  tagline: string;
  summary: string;
  href: string;
  action: string;
}) {
  const icon = icons[product];

  return (
    <article className="flex h-full flex-col gap-4 rounded-md bg-white p-7">
      <Image
        src={icon.src}
        alt=""
        width={72}
        height={72}
        className="brand-logo size-[72px]"
      />
      <div>
        <h3 className="text-[1.35rem] font-extrabold tracking-[-0.02em] text-forest">
          <Link href={`/products#${product}`} className="hover:underline">
            {name}
          </Link>
        </h3>
        <p className="mt-1 font-semibold text-ink">{tagline}</p>
      </div>
      <p className="text-content">{summary}</p>
      <span className={`mt-auto h-1.5 w-16 rounded-full ${icon.accent}`} aria-hidden="true" />
      <Button href={href} variant="secondary">
        {action}
      </Button>
    </article>
  );
}
