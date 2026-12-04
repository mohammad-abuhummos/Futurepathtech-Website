import { cn } from "@/lib/cn";

export function SectionHeader({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "start",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  align?: "start" | "center";
}) {
  return (
    <div
      className={cn(
        "mb-10 flex max-w-3xl flex-col gap-3 sm:mb-12",
        align === "center" && "mx-auto items-center text-center",
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "text-[13px] font-semibold tracking-[0.08em] uppercase",
            tone === "dark" ? "text-lime-light" : "text-content",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-[clamp(2rem,4vw,3.25rem)] font-black",
          tone === "dark" ? "text-white" : "text-forest",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "max-w-2xl text-lg leading-relaxed",
            tone === "dark" ? "text-lime-light" : "text-content",
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
