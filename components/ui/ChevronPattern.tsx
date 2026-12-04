import { useId } from "react";

export function ChevronPattern({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <pattern id={id} width="96" height="96" patternUnits="userSpaceOnUse">
          <path
            d="M24 30 L42 48 L24 66 M48 30 L66 48 L48 66"
            fill="none"
            stroke="#9FE870"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
