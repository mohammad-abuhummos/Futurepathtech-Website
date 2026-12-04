export function ProcessSteps({
  steps,
  label,
}: {
  steps: { title: string; text?: string }[];
  label: string;
}) {
  return (
    <ol className="grid gap-4 md:grid-cols-5" aria-label={label}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="flex flex-row items-start gap-4 rounded-md bg-white p-5 md:flex-col"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-lime font-display text-lg font-black text-forest">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-lg font-extrabold tracking-[-0.02em] text-forest">
              {step.title}
            </h3>
            {step.text ? <p className="mt-2 text-sm leading-6 text-content">{step.text}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
