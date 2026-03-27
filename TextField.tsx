import { useState, InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
}

export function TextField({ label, required, className, ...props }: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState(props.defaultValue?.toString() || "");

  const isFloating = focused || value.length > 0;

  return (
    <div className={`flex flex-col flex-1 min-w-0 ${className || ""}`}>
      <div
        className={`bg-white rounded-[8px] px-4 flex gap-[10px] items-center h-14 transition-all cursor-text
          ${focused
            ? "border-[2px] border-[#00008b]"
            : "border-[1.5px] border-[#1f222b]"
          }`}
      >
        <div className="flex flex-col flex-1 min-w-0 justify-center h-9 relative">
          {/* Label flotante */}
          <span
            className={`absolute left-0 font-medium text-[#1f222b] transition-all pointer-events-none select-none`}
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

          {/* Input — solo visible cuando está activo o filled */}
          <input
            {...props}
            value={value}
            onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
            onBlur={(e)  => { setFocused(false); props.onBlur?.(e); }}
            onChange={(e) => { setValue(e.target.value); props.onChange?.(e); }}
            className={`w-full bg-transparent border-none outline-none text-[16px] font-medium text-[#1f222b] absolute bottom-0 left-0
              ${isFloating ? "opacity-100" : "opacity-0"}`}
            style={{ fontFamily: "Manrope, sans-serif", lineHeight: "24px" }}
          />
        </div>
      </div>
    </div>
  );
}