export function FAQ({
  items,
}: {
  items: { question: string; answer: React.ReactNode }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-md bg-white px-5 py-1 open:pb-4"
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-forest [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              aria-hidden="true"
              className="text-xl leading-none text-forest group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="max-w-3xl text-content">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
