import { Icon } from "@/components/ui/Icon";
import { PreviewWindow } from "./PreviewWindow";

const lines = [
  { pad: "", bars: ["w-[34%] bg-lime", "w-[22%] bg-line"] },
  { pad: "ps-4", bars: ["w-[28%] bg-pathcrm", "w-[30%] bg-line"] },
  { pad: "ps-4", bars: ["w-[18%] bg-pathpos", "w-[40%] bg-line"] },
  { pad: "ps-8", bars: ["w-[46%] bg-line"] },
  { pad: "", bars: ["w-[24%] bg-lime"] },
];

export function CodePreview({ title, status }: { title: string; status: string }) {
  return (
    <PreviewWindow title={title} dotClass="bg-lime">
      <div className="flex flex-col gap-[9px] font-mono text-xs">
        {lines.map((line, index) => (
          <div key={index} className={`flex items-center gap-2 ${line.pad}`}>
            <span className="text-[#9AAE8C]">{String(index + 1).padStart(2, "0")}</span>
            {line.bars.map((bar) => (
              <span key={bar} className={`block h-2 rounded-full ${bar}`} />
            ))}
          </div>
        ))}
        <div className="mt-1.5 flex items-center gap-2 rounded-[10px] bg-lime-light px-2.5 py-2 font-sans text-xs font-semibold text-forest">
          <Icon name="check" className="size-4" />
          {status}
        </div>
      </div>
    </PreviewWindow>
  );
}
