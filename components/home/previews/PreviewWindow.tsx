export function PreviewWindow({
  title,
  dotClass,
  children,
}: {
  title: string;
  dotClass: string;
  children: React.ReactNode;
}) {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-md border border-line bg-white">
      <div className="flex items-center gap-2 border-b border-[#EEF1EA] px-4 py-3">
        <span className={`size-[9px] rounded-full ${dotClass}`} />
        <span className="text-xs font-semibold text-forest">{title}</span>
        <span className="ms-auto flex gap-[5px]">
          <span className="block h-1.5 w-[22px] rounded-full bg-[#EEF1EA]" />
          <span className="block h-1.5 w-3.5 rounded-full bg-[#EEF1EA]" />
        </span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}
