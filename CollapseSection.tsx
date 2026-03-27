import { useState, ReactNode } from "react";
import { ChevronDown, Eye, MoreVertical } from "lucide-react";
import { TextField } from "./TextField";
import { Dropdown } from "./Dropdown";
import { Button } from "./Button";

// ── BADGE de estado ──────────────────────────────────────────
type BadgeColor = "yellow" | "blue" | "green" | "grey";
function StatusBadge({ label, color = "yellow" }: { label: string; color?: BadgeColor }) {
  const styles: Record<BadgeColor, string> = {
    yellow: "bg-[#fff8dd] border-[#ffd166] text-[#1f222b]",
    blue:   "bg-[#dbefff] border-[#00008b] text-[#00008b]",
    green:  "bg-[#d4f7e7] border-[#1a7a4a] text-[#1a7a4a]",
    grey:   "bg-[#f1f1f3] border-[#d5d6d8] text-[#1f222b]",
  };
  return (
    <span className={`border rounded-[8px] px-2 py-1 text-[16px] font-bold whitespace-nowrap ${styles[color]}`}
      style={{ fontFamily: "Manrope, sans-serif" }}>
      {label}
    </span>
  );
}

// ── REPUESTO dentro del collapse ─────────────────────────────
export type Repuesto = {
  nombre: string;
  cantidad: number;
  estado?: string;
  estadoColor?: BadgeColor;
};

function RepuestoItem({ repuesto }: { repuesto: Repuesto }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Header gris */}
      <div className="bg-[#f1f1f3] rounded-[16px] p-4 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-[18px] font-bold text-[#1f222b]" style={{ fontFamily: "Manrope, sans-serif" }}>
              {repuesto.nombre}
            </p>
            <p className="text-[16px] font-medium text-[#1f222b]" style={{ fontFamily: "Manrope, sans-serif" }}>
              Cantidad: <strong>{repuesto.cantidad}</strong>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge label={repuesto.estado || "Sin cotizar"} color={repuesto.estadoColor || "yellow"} />
            <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/60 transition-colors">
              <MoreVertical className="w-5 h-5 text-[#1f222b]" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[#1f222b]">
          <Eye className="w-5 h-5" />
          <span className="text-[16px] font-medium" style={{ fontFamily: "Manrope, sans-serif" }}>
            Ver observaciones
          </span>
        </div>
      </div>

      {/* Formulario */}
      <div className="flex flex-col gap-4">
        {/* Fila 1: Referencia, Precio bruto, Días de entrega */}
        <div className="flex gap-4">
          <div className="w-[280px]">
            <Dropdown label="Referencia" required />
          </div>
          <div className="flex-1">
            <TextField label="Precio bruto" required />
          </div>
          <div className="flex-1">
            <TextField label="Días de entrega" required />
          </div>
        </div>
        {/* Fila 2: Calidad, Descuento adicional */}
        <div className="flex gap-4">
          <div className="w-[280px]">
            <Dropdown label="Calidad" value="Original" required />
          </div>
          <div className="flex-1">
            <TextField label="Descuento adicional" />
          </div>
          <div className="flex-1" /> {/* espacio vacío = 3ra columna oculta */}
        </div>
      </div>

      {/* Footer: precio + botón */}
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-[16px] font-medium text-[#1f222b]" style={{ fontFamily: "Manrope, sans-serif" }}>
            Precio total:
          </p>
          <p className="text-[32px] font-extrabold text-[#1f222b] leading-[48px]" style={{ fontFamily: "Roboto, sans-serif" }}>
            $00
          </p>
          <div className="flex items-center gap-4 text-[#1f222b]" style={{ fontFamily: "Manrope, sans-serif" }}>
            <span className="text-[16px] font-medium">Dcto. pactado <strong>19%</strong></span>
            <span>•</span>
            <span className="text-[16px] font-bold">Dcto. total 19%</span>
          </div>
        </div>
        <Button variant="secondary" size="large">Rechazar</Button>
      </div>
    </div>
  );
}

// ── COLLAPSE SECTION ─────────────────────────────────────────
interface CollapseSectionProps {
  title: string;
  count: number;
  badgeColor?: BadgeColor;
  repuestos?: Repuesto[];
  defaultOpen?: boolean;
  children?: ReactNode;
}

export function CollapseSection({
  title,
  count,
  badgeColor = "yellow",
  repuestos = [],
  defaultOpen = false,
  children,
}: CollapseSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-white border border-[#f1f1f3] rounded-[16px] shadow-[0px_10px_20px_0px_rgba(0,0,0,0.04)] w-full overflow-hidden">
      {/* Header clickeable */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-6 text-left hover:bg-[#fafafa] transition-colors"
      >
        <span className="flex-1 text-[24px] font-bold text-[#1f222b]" style={{ fontFamily: "Roboto, sans-serif" }}>
          {title}
        </span>
        <StatusBadge label={String(count)} color={badgeColor} />
        <ChevronDown
          className={`w-6 h-6 text-[#1f222b] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Contenido desplegado */}
      {open && (
        <div className="px-6 pb-6 flex flex-col gap-10 border-t border-[#f1f1f3]">
          {repuestos.length > 0
            ? repuestos.map((r, i) => (
                <div key={i}>
                  {i > 0 && <div className="h-px bg-[#f1f1f3] mb-10" />}
                  <RepuestoItem repuesto={r} />
                </div>
              ))
            : children
          }
        </div>
      )}
    </div>
  );
}