import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary";
  size?: "large" | "medium";
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "large",
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {

  // ── TAMAÑOS ──────────────────────────────────────────────
  const sizeStyles = {
    large:  "px-6 py-4 h-14 text-[16px] leading-[24px]",
    medium: "px-4 py-[10px] h-10 text-[14px] leading-[20px]",
  };

  // ── VARIANTES ────────────────────────────────────────────
  const variantStyles = {
    primary: disabled
      ? "bg-[#d5d6d8] text-[#1f222b] cursor-not-allowed"
      : "bg-[#00008b] text-white hover:bg-[#00006b] active:bg-[#000060] cursor-pointer",

    secondary: disabled
      ? "bg-white border-2 border-[#d5d6d8] text-[#d5d6d8] cursor-not-allowed"
      : "bg-white border-2 border-[#00008b] text-[#00008b] hover:bg-[#dbefff] active:bg-[#c5e0ff] cursor-pointer",

    tertiary: disabled
      ? "bg-transparent text-[#d5d6d8] cursor-not-allowed"
      : "bg-transparent text-[#00008b] hover:bg-[#dbefff] active:bg-[#c5e0ff] cursor-pointer",
  };

  return (
    <button
      {...props}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center
        rounded-[100px]
        font-bold
        whitespace-nowrap
        transition-all duration-150
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${className || ""}
      `}
      style={{ fontFamily: "Manrope, sans-serif" }}
    >
      {children}
    </button>
  );
}