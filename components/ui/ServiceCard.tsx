import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "./Icon";

export function ServiceCard({
  icon,
  title,
  description,
  href,
  linkLabel,
  tile = "lime",
}: {
  icon: IconName;
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
  tile?: "lime" | "forest" | "mist";
}) {
  const tiles = {
    lime: "bg-lime text-forest",
    forest: "bg-forest text-lime",
    mist: "bg-lime-light text-forest",
  };

  return (
    <article className="flex h-full flex-col gap-4 rounded-md bg-white p-7">
      <div
        className={`flex size-16 items-center justify-center rounded-[18px] ${tiles[tile]}`}
      >
        <Icon name={icon} className="size-[30px]" />
      </div>
      <h3 className="text-[1.35rem] font-extrabold tracking-[-0.02em] text-forest">
        {title}
      </h3>
      <p className="text-content">{description}</p>
      {href && linkLabel ? (
        <Link
          href={href}
          className="mt-auto inline-flex min-h-11 items-center font-semibold text-forest underline-offset-4 hover:underline"
        >
          {linkLabel}
        </Link>
      ) : null}
    </article>
  );
}
