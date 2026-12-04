import { PreviewWindow } from "./PreviewWindow";

export function CampaignPreview({
  title,
  metrics,
}: {
  title: string;
  metrics: [string, string, string];
}) {
  const widths = ["w-[70%] bg-forest", "w-[52%] bg-forest", "w-[38%] bg-lime"];

  return (
    <PreviewWindow title={title} dotClass="bg-forest">
      <div className="flex flex-col gap-3.5">
        <div className="grid grid-cols-3 gap-2">
          {metrics.map((label, index) => (
            <div key={label} className="flex flex-col gap-1.5 rounded-sm bg-mist p-2.5">
              <span className="text-[11px] text-content">{label}</span>
              <span className={`block h-1.5 rounded-full ${widths[index]}`} />
            </div>
          ))}
        </div>
        <svg viewBox="0 0 300 90" className="h-[90px] w-full" aria-hidden="true">
          <path
            d="M0 78 C40 70 60 74 90 60 S150 52 180 38 S240 26 300 10"
            fill="none"
            stroke="#163300"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M0 84 C50 80 80 82 120 74 S200 66 300 52"
            fill="none"
            stroke="#9FE870"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="300" cy="10" r="5" fill="#9FE870" stroke="#163300" strokeWidth="2" />
        </svg>
      </div>
    </PreviewWindow>
  );
}
