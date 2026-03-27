interface StepperTab {
  label: string;
  count: number;
}

interface StepperProps {
  tabs: StepperTab[];
  activeIndex?: number;
  onChange?: (index: number) => void;
}

export function Stepper({ tabs, activeIndex = 0, onChange }: StepperProps) {
  return (
    <div
      className="flex gap-2 items-center p-2 rounded-[32px] bg-[#f1f1f3] w-full"
      style={{ boxShadow: "inset 0px 4px 4px 0px rgba(0,0,0,0.05)" }}
    >
      {tabs.map((tab, i) => {
        const isActive = i === activeIndex;
        return (
          <button
            key={tab.label}
            onClick={() => onChange?.(i)}
            className={`
              flex-1 h-10 flex items-center justify-center px-6 rounded-full
              text-[16px] font-bold text-[#00008b] whitespace-nowrap
              transition-all duration-150
              ${isActive
                ? "bg-white border-2 border-[#00008b] shadow-sm"
                : "hover:bg-white/60"
              }
            `}
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            <span className="font-bold">{tab.count}</span>
            <span className="font-normal mx-1">•</span>
            <span className="font-bold">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
