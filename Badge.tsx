// Ruta en Figma Make: src/app/components/subocol/Badge.tsx
// Basado en: https://www.figma.com/design/XXA4VN73Zfqr9yoxWoTNv2/Components?node-id=7-298

// ── VARIANTES ──────────────────────────────────────────────────
export type BadgeVariant =
  | "yellow"   // Sin cotizar
  | "green"    // Cotizado
  | "blue"     // Comprado
  | "red"      // Rechazado
  | "purple"   // Generico
  | "gray";    // Generico / default

// Mapeo de estado de negocio → variante de badge
const ESTADO_VARIANTE: Record<string, BadgeVariant> = {
  "Sin cotizar": "yellow",
  "Cotizado":    "green",
  "Comprado":    "blue",
  "Rechazado":   "red",
  "Autorizado":  "blue",
  "En taller":   "purple",
};

// Colores por variante (exactos del Figma)
const VARIANTE_ESTILOS: Record<BadgeVariant, { bg: string; border: string; color: string }> = {
  yellow: { bg: "#fff8dd", border: "#ffd166", color: "#1f222b" },
  green:  { bg: "#dbfff0", border: "#43b785", color: "#1f222b" },
  blue:   { bg: "#dbefff", border: "#2196f3", color: "#1f222b" },
  red:    { bg: "#ffdbdb", border: "#dd6565", color: "#1f222b" },
  purple: { bg: "#e6dbff", border: "#7754cb", color: "#1f222b" },
  gray:   { bg: "#f1f1f3", border: "#d5d6d8", color: "#1f222b" },
};

// ── PROPS ──────────────────────────────────────────────────────
interface BadgeProps {
  /** Texto a mostrar */
  label: string;
  /** Variante visual explícita */
  variant?: BadgeVariant;
  /** Estado de negocio (ej: "Sin cotizar") — mapea automáticamente a variante */
  estado?: string;
}

// ── COMPONENTE ─────────────────────────────────────────────────
export default function Badge({ label, variant, estado }: BadgeProps) {
  // Prioridad: variant explícita > estado mapeado > gray por defecto
  const v: BadgeVariant =
    variant ?? (estado ? (ESTADO_VARIANTE[estado] ?? "gray") : "gray");

  const s = VARIANTE_ESTILOS[v];

  return (
    <span
      style={{
        display:      "inline-flex",
        alignItems:   "center",
        justifyContent: "center",
        background:   s.bg,
        border:       "1px solid " + s.border,
        color:        s.color,
        borderRadius: 8,
        padding:      "4px 8px",
        fontFamily:   "Manrope, sans-serif",
        fontWeight:   700,
        fontSize:     16,
        lineHeight:   "24px",
        whiteSpace:   "nowrap",
      }}
    >
      {label}
    </span>
  );
}
