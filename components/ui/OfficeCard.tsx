export function OfficeCard({
  title,
  lines,
  phone,
  phoneHref,
  note,
}: {
  title: string;
  lines: string[];
  phone: string;
  phoneHref: string;
  note?: string;
}) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-md bg-white p-7">
      <h3 className="text-xl font-extrabold tracking-[-0.02em] text-forest">{title}</h3>
      {lines.map((line) => (
        <p key={line} className="text-content">
          {line}
        </p>
      ))}
      <a href={phoneHref} className="mt-auto min-h-11 font-semibold text-forest">
        {phone}
      </a>
      {note ? <p className="text-sm text-content">{note}</p> : null}
    </article>
  );
}
