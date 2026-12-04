export function LogoStrip({ label }: { label: string }) {
  return (
    <section aria-label={label} hidden>
      <p>{label}</p>
    </section>
  );
}
