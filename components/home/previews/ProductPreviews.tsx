import { PreviewWindow } from "./PreviewWindow";

export function HrPreview({
  title,
  present,
  leave,
}: {
  title: string;
  present: string;
  leave: string;
}) {
  const rows = [
    { initial: "R", tone: "bg-lime-light", width: "w-[60%]", status: present, statusTone: "bg-lime-light text-forest" },
    { initial: "L", tone: "bg-[#FFE7A8]", width: "w-[48%]", status: leave, statusTone: "bg-[#FFF3D1] text-[#6B4E00]" },
    { initial: "O", tone: "bg-[#D6ECFF]", width: "w-[66%]", status: present, statusTone: "bg-lime-light text-forest" },
  ];

  return (
    <PreviewWindow title={title} dotClass="bg-pathhr">
      {rows.map((row) => (
        <div key={row.initial} className="flex items-center gap-2.5 border-b border-[#EEF1EA] py-[7px]">
          <span
            className={`inline-flex size-[30px] shrink-0 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-forest ${row.tone}`}
          >
            {row.initial}
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-[5px]">
            <span className={`block h-[7px] rounded-full bg-[#C9D3C0] ${row.width}`} />
            <span className="block h-1.5 w-[34%] rounded-full bg-[#EEF1EA]" />
          </span>
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${row.statusTone}`}>
            {row.status}
          </span>
        </div>
      ))}
    </PreviewWindow>
  );
}

export function PosPreview({
  title,
  items,
  total,
  pay,
}: {
  title: string;
  items: string[];
  total: string;
  pay: string;
}) {
  const widths = ["w-[38px]", "w-[30px]", "w-[34px]"];

  return (
    <PreviewWindow title={title} dotClass="bg-pathpos">
      <div className="flex flex-col gap-2 text-[13px] text-ink">
        {items.map((item, index) => (
          <div key={item} className="flex items-center justify-between gap-3">
            <span>{item}</span>
            <span className={`block h-2 rounded-full bg-line ${widths[index]}`} />
          </div>
        ))}
        <div className="my-1 h-px bg-[#EEF1EA]" />
        <div className="flex items-center justify-between gap-3 font-bold text-forest">
          <span>{total}</span>
          <span className="block h-2 w-12 rounded-full bg-forest" />
        </div>
        <span className="mt-1.5 rounded-full bg-pathpos px-3 py-2 text-center font-bold text-forest">
          {pay}
        </span>
      </div>
    </PreviewWindow>
  );
}

export function CrmPreview({
  title,
  columns,
}: {
  title: string;
  columns: { label: string; count: number; card: string; dot: string }[];
}) {
  return (
    <PreviewWindow title={title} dotClass="bg-pathcrm">
      <div className="grid grid-cols-3 gap-2">
        {columns.map((column) => (
          <div key={column.label} className="flex flex-col gap-1.5">
            <span className="text-[11px] font-bold text-content">{column.label}</span>
            {Array.from({ length: column.count }, (_, index) => (
              <div key={index} className={`flex flex-col gap-1.5 rounded-[10px] p-2 ${column.card}`}>
                <span className="block h-1.5 w-4/5 rounded-full bg-[#C9D3C0]" />
                <span className="flex items-center justify-between">
                  <span className="block h-[5px] w-2/5 rounded-full bg-white" />
                  <span className={`size-4 rounded-full ${column.dot}`} />
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </PreviewWindow>
  );
}
