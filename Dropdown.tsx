import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface DropdownProps {
  label: string;
  value?: string;
  required?: boolean;
  className?: string;
  options?: string[];
}

export function Dropdown({ label, value, required, className, options = [] }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(value || "");

  const isFloating = open || selected.length > 0;

  return (
    <div className={`flex flex-col flex-1 min-w-0 relative ${className || ""}`}>
      <div
        onClick={() => setOpen(!open)}
        className={`bg-white rounded-[8px] px-4 flex gap-[10px] items-center h-14 cursor-pointer transition-all
          ${open
            ? "border-[2px] border-[#00008b]"
            : "border-[1.5px] border-[#1f222b]"
          }`}
      >
        <div className="flex flex-col flex-1 min-w-0 justify-center h-9 relative">
          <span
            className="absolute left-0 font-medium text-[#1f222b] transition-all pointer-events-none"
            style={{
              fontFamily: "Manrope, sans-serif",
              fontSize: isFloating ? "12px" : "16px",
              lineHeight: isFloating ? "22px" : "24px",
              top: isFloating ? "0px" : "50%",
              transform: isFloating ? "none" : "translateY(-50%)",
            }}
          >
            {required && <span className="text-[#e24d56] mr-0.5">*</span>}
            {label}
          </span>
          {isFloating && (
            <span
              className="absolute bottom-0 left-0 text-[16px] font-medium text-[#1f222b]"
              style={{ fontFamily: "Manrope, sans-serif", lineHeight: "24px" }}
            >
              {selected || "Seleccionar..."}
            </span>
          )}
        </div>
        <ChevronDown className={`w-5 h-5 text-[#1f222b] shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </div>

      {/* Dropdown list */}
      {open && options.length > 0 && (
        <div className="absolute top-[58px] left-0 right-0 bg-white border border-[#d5d6d8] rounded-[8px] shadow-lg z-50 overflow-hidden">
          {options.map((opt) => (
            <div
              key={opt}
              onClick={() => { setSelected(opt); setOpen(false); }}
              className="px-4 py-2.5 text-sm font-medium text-[#1f222b] hover:bg-[#dbefff] cursor-pointer"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}