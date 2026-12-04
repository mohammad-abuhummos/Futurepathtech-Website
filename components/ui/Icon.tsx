import { cn } from "@/lib/cn";

const paths = {
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
  monitor:
    '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  smartphone:
    '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>',
  cloud:
    '<path d="M7 18.5h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 10.6 4 4 0 0 0 7 18.5z"/>',
  shield:
    '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  megaphone:
    '<path d="M3 10v4a1 1 0 0 0 1 1h3l8 5V4L7 9H4a1 1 0 0 0-1 1zM19 9a3 3 0 0 1 0 6"/>',
  chart:
    '<path d="M3 3v18h18M7 15l4-4 3 3 5-5"/><circle cx="20" cy="8" r="1.6" fill="currentColor" stroke="none"/>',
  target:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  users:
    '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.6 3.2-6 6.5-6s6 2.4 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.2 1.8 4.5 4.5"/>',
  chat: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-5 4v-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M8 10h8M8 13h5"/>',
  check: '<path d="M5 12.5l4.2 4.2L19 7.5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  forward:
    '<path d="M4.5 7l5 5-5 5M10.5 7l5 5-5 5"/><circle cx="20" cy="12" r="1.8" fill="currentColor" stroke="none"/>',
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  className,
  directional = false,
}: {
  name: IconName;
  className?: string;
  directional?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-6 shrink-0", directional && "rtl:-scale-x-100", className)}
      dangerouslySetInnerHTML={{ __html: paths[name] }}
    />
  );
}
