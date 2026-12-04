export function CopyText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  if (parts.length === 1) return text;

  return parts.map((part, index) =>
    part.startsWith("[") ? (
      <span
        key={`${part}-${index}`}
        className="mx-1 inline-flex rounded-sm border border-dashed border-forest/40 bg-white px-1.5 py-0.5 text-[0.9em] text-forest"
      >
        {part}
      </span>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  );
}
