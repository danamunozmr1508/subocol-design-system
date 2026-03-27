import { useState } from "react";

// ── TIPOS ─────────────────────────────────────────────────────
interface ChipProps {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

// ── CHIP ──────────────────────────────────────────────────────
export function Chip({ label, selected = false, disabled = false, onClick, className }: ChipProps) {
  const [hovered, setHovered] = useState(false);

  const getStyles = (): React.CSSProperties => {
    if (disabled) {
      return {
        background: "#f1f1f3",
        border: "1.5px solid transparent",
        color: "#d5d6d8",
        cursor: "not-allowed",
      };
    }
    if (selected) {
      return {
        background: "#dbefff",
        border: "1.5px solid transparent",
        color: "#1f222b",
        cursor: "pointer",
      };
    }
    if (hovered) {
      return {
        background: "#d5d6d8",
        border: "1.5px solid transparent",
        color: "#1f222b",
        cursor: "pointer",
      };
    }
    // default
    return {
      background: "#f1f1f3",
      border: "1.5px solid transparent",
      color: "#1f222b",
      cursor: "pointer",
    };
  };

  return (
    <button
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => !disabled && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      disabled={disabled}
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        height: 40,
        paddingLeft: 20,
        paddingRight: 20,
        borderRadius: 100,
        fontFamily: "Manrope, sans-serif",
        fontWeight: 700,
        fontSize: 16,
        lineHeight: "24px",
        transition: "background 0.15s ease, border-color 0.15s ease, color 0.15s ease",
        whiteSpace: "nowrap",
        userSelect: "none",
        ...getStyles(),
      }}
    >
      {label}
    </button>
  );
}

// ── CHIP GROUP (opcional) ─────────────────────────────────────
// Maneja selección única entre chips (como un radio group)
interface ChipOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface ChipGroupProps {
  options: ChipOption[];
  value?: string;
  onChange?: (value: string) => void;
  gap?: number;
}

export function ChipGroup({ options, value, onChange, gap = 8 }: ChipGroupProps) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap }}>
      {options.map((opt) => (
        <Chip
          key={opt.value}
          label={opt.label}
          selected={value === opt.value}
          disabled={opt.disabled}
          onClick={() => onChange?.(opt.value)}
        />
      ))}
    </div>
  );
}