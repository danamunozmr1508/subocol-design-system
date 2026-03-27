import { useState } from "react";
import { ArrowUpDown, PanelRight, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

// ── TIPOS ─────────────────────────────────────────────────────
export interface Orden {
  id: string;
  numero: string;
  creacion: string;
  placa: string;
  siniestro: string;
  estado: string;
}

interface OrdenesTableProps {
  ordenes: Orden[];
  totalOrdenes: number;
  ordenActivaId?: string;
  onSelectOrden?: (orden: Orden) => void;
  onCollapse?: () => void;
}

// ── BADGE ESTADO ──────────────────────────────────────────────
const ESTADO_STYLES: Record<string, { bg: string; border: string; color: string }> = {
  Autorizado:    { bg: "#dbefff", border: "#00008b", color: "#00008b" },
  "Sin cotizar": { bg: "#fff8dd", border: "#ffd166", color: "#1f222b" },
  Rechazado:     { bg: "#fde8e9", border: "#e24d56", color: "#e24d56" },
  Aprobado:      { bg: "#d4f7e7", border: "#1a7a4a", color: "#1a7a4a" },
};

function EstadoBadge({ estado }: { estado: string }) {
  const style = ESTADO_STYLES[estado] ?? { bg: "#f1f1f3", border: "#d5d6d8", color: "#1f222b" };
  return (
    <span
      style={{
        background: style.bg,
        border: `1.5px solid ${style.border}`,
        color: style.color,
        borderRadius: 100,
        padding: "2px 12px",
        fontFamily: "Manrope, sans-serif",
        fontWeight: 700,
        fontSize: 13,
        lineHeight: "20px",
        whiteSpace: "nowrap",
      }}
    >
      {estado}
    </span>
  );
}

// ── FILA DE DATO ──────────────────────────────────────────────
function DataRow({ label, value, isEstado }: { label: string; value: string; isEstado?: boolean }) {
  return (
    <div className="flex items-center justify-between" style={{ minHeight: 24 }}>
      <span
        style={{
          fontFamily: "Manrope, sans-serif",
          fontWeight: 500,
          fontSize: 14,
          lineHeight: "20px",
          color: "#1f222b",
        }}
      >
        {label}
      </span>
      {isEstado ? (
        <EstadoBadge estado={value} />
      ) : (
        <span
          style={{
            fontFamily: "Manrope, sans-serif",
            fontWeight: 700,
            fontSize: 14,
            lineHeight: "20px",
            color: "#1f222b",
          }}
        >
          {value}
        </span>
      )}
    </div>
  );
}

// ── COMPONENTE PRINCIPAL ──────────────────────────────────────
export function OrdenesTable({
  ordenes,
  totalOrdenes,
  ordenActivaId,
  onSelectOrden,
  onCollapse,
}: OrdenesTableProps) {
  const [pagina, setPagina]           = useState(1);
  const [porPagina, setPorPagina]     = useState(100);
  const [hoveredId, setHoveredId]     = useState<string | null>(null);

  const totalPaginas = Math.ceil(totalOrdenes / porPagina);
  const inicio       = (pagina - 1) * porPagina + 1;
  const fin          = Math.min(pagina * porPagina, totalOrdenes);

  return (
    <div
      style={{
        width: 400,
        height: 840,
        background: "white",
        border: "1px solid #f1f1f3",
        borderRadius: 16,
        boxShadow: "0px 10px 20px 0px rgba(0,0,0,0.04)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* ── HEADER ─────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 20px",
          borderBottom: "1px solid #f1f1f3",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: "Roboto, sans-serif",
            fontWeight: 700,
            fontSize: 16,
            lineHeight: "24px",
            color: "#1f222b",
          }}
        >
          {totalOrdenes.toLocaleString("es-CO")} ordenes en total
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {/* Ordenar */}
          <button
            title="Ordenar"
            style={{
              width: 32,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              borderRadius: 6,
              color: "#1f222b",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#f1f1f3")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <ArrowUpDown size={18} />
          </button>

          {/* Colapsar */}
          <button
            title="Colapsar"
            onClick={onCollapse}
            style={{
              width: 32,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              borderRadius: 6,
              color: "#1f222b",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#f1f1f3")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <PanelRight size={18} />
          </button>
        </div>
      </div>

      {/* ── LISTA DE ÓRDENES con scroll interno ─────── */}
      <div
        style={{
          height: 416,
          overflowY: "auto",
          flexShrink: 0,
          // Scrollbar sutil
          scrollbarWidth: "thin",
          scrollbarColor: "#d5d6d8 transparent",
        }}
      >
        {ordenes.map((orden, idx) => {
          const isActiva  = ordenActivaId === orden.id;
          const isHovered = hoveredId === orden.id;
          const bg = isActiva ? "#f1f1f3" : isHovered ? "#f8f8f9" : "white";

          return (
            <div key={orden.id}>
              {idx > 0 && (
                <div style={{ height: 1, background: "#f1f1f3", margin: "0 20px" }} />
              )}
              <button
                onClick={() => onSelectOrden?.(orden)}
                onMouseEnter={() => setHoveredId(orden.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  background: bg,
                  border: "none",
                  borderLeft: isActiva ? "3px solid #00008b" : "3px solid transparent",
                  padding: "12px 20px",
                  cursor: "pointer",
                  transition: "background 0.12s ease",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <DataRow label="Orden"          value={orden.numero}   />
                  <DataRow label="Creación orden" value={orden.creacion} />
                  <DataRow label="Placa"          value={orden.placa}    />
                  <DataRow label="Siniestro"      value={orden.siniestro} />
                  <DataRow label="Estado"         value={orden.estado}   isEstado />
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* ── ESPACIO FLEXIBLE entre lista y paginación ─ */}
      <div style={{ flex: 1 }} />

      {/* ── PAGINACIÓN ──────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          borderTop: "1px solid #f1f1f3",
          flexShrink: 0,
        }}
      >
        {/* Selector items por página */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "#f1f1f3",
            border: "1.5px solid #d5d6d8",
            borderRadius: 8,
            padding: "6px 12px",
            cursor: "pointer",
            minWidth: 80,
          }}
        >
          <span
            style={{
              fontFamily: "Manrope, sans-serif",
              fontWeight: 700,
              fontSize: 14,
              color: "#1f222b",
            }}
          >
            {porPagina}
          </span>
          <ChevronDown size={14} color="#1f222b" />
        </div>

        {/* Rango + chevrones */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontFamily: "Manrope, sans-serif",
              fontWeight: 500,
              fontSize: 13,
              color: "#1f222b",
            }}
          >
            {inicio}-{fin} de {totalOrdenes.toLocaleString("es-CO")}
          </span>

          <button
            onClick={() => setPagina(p => Math.max(1, p - 1))}
            disabled={pagina === 1}
            style={{
              width: 30,
              height: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "white",
              border: "1.5px solid #d5d6d8",
              borderRadius: 8,
              cursor: pagina === 1 ? "not-allowed" : "pointer",
              opacity: pagina === 1 ? 0.4 : 1,
            }}
          >
            <ChevronLeft size={14} color="#1f222b" />
          </button>

          <button
            onClick={() => setPagina(p => Math.min(totalPaginas, p + 1))}
            disabled={pagina === totalPaginas}
            style={{
              width: 30,
              height: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "white",
              border: "1.5px solid #d5d6d8",
              borderRadius: 8,
              cursor: pagina === totalPaginas ? "not-allowed" : "pointer",
              opacity: pagina === totalPaginas ? 0.4 : 1,
            }}
          >
            <ChevronRight size={14} color="#1f222b" />
          </button>
        </div>
      </div>
    </div>
  );
}
