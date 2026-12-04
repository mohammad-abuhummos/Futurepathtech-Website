export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-dashed border-forest/35 bg-white px-5 py-4 text-content">
      <p className="mb-1 text-xs font-semibold tracking-[0.08em] text-forest uppercase">
        Placeholder
      </p>
      <div>{children}</div>
    </div>
  );
}
