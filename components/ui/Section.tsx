import { cn } from "@/lib/cn";
import { ChevronPattern } from "./ChevronPattern";

type Tone = "mist" | "white" | "forest" | "lime";

const tones: Record<Tone, string> = {
  mist: "bg-mist text-ink",
  white: "bg-white text-ink",
  forest: "surface-forest bg-forest text-white",
  lime: "bg-lime text-forest",
};

export function Section({
  id,
  tone = "mist",
  pattern = false,
  className,
  children,
}: {
  id?: string;
  tone?: Tone;
  pattern?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-16 sm:py-24",
        id && "scroll-mt-20",
        tones[tone],
        className,
      )}
    >
      {pattern ? <ChevronPattern /> : null}
      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">{children}</div>
    </section>
  );
}
