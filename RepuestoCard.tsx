import { useState } from "react";
import { Eye, MoreVertical } from "lucide-react";
import { Button }    from "./Button";
import { Dropdown }  from "./Dropdown";
import { TextField } from "./TextField";
import Badge         from "./Badge";

// ── TIPOS EXPORTADOS ───────────────────────────────────────────
export interface RepuestoData {
  id: string;
  nombre: string;
  cantidad: number;
  observacion?: string;
}

export interface RepuestoFormState {
  referencia:    string;
  precioBruto:   string;
  diasEntrega:   string;
  calidad:       string;
  dctoAdicional: string;
  impuesto:      string;
  rechazado:     boolean;
}

// ── OPCIONES ───────────────────────────────────────────────────
const REFERENCIA_OPTIONS = [
  { value: "",             label: "Referencia" },
  { value: "GN1Z8200FC",  label: "GN1Z8200FC" },
  { value: "G402B3070C",  label: "G402B3070C" },
  { value: "G402B3070D",  label: "G402B3070D" },
  { value: "REF-OEM-001", label: "REF-OEM-001" },
  { value: "REF-OEM-002", label: "REF-OEM-002" },
];

const DIAS_ENTREGA_OPTIONS = [
  { value: "",          label: "Dias de entrega" },
  { value: "inmediato", label: "Inmediato" },
  { value: "3_dias",    label: "3 dias habiles" },
  { value: "5_dias",    label: "5 dias habiles" },
  { value: "10_dias",   label: "10 dias habiles" },
  { value: "15_dias",   label: "15 dias habiles" },
  { value: "20_dias",   label: "20 dias habiles" },
];

const CALIDAD_OPTIONS = [
  { value: "original",        label: "Original" },
  { value: "alternativa",     label: "Alternativa" },
  { value: "usada",           label: "Usada" },
  { value: "remanufacturada", label: "Remanufacturada" },
];

// ── HELPERS ────────────────────────────────────────────────────
function parseCOP(val: string): number {
  const clean = val.replace(/\./g, "").replace(",", ".");
  return parseFloat(clean) || 0;
}

function formatCOP(num: number): string {
  if (!num || isNaN(num)) return "$0";
  return "$" + Math.round(num).toLocaleString("es-CO");
}

// ── REPUESTO CARD ──────────────────────────────────────────────
export default function RepuestoCard({
  repuesto,
  form,
  onChange,
  onRechazar,
}: {
  repuesto:   RepuestoData;
  form:       RepuestoFormState;
  onChange:   (next: Partial<RepuestoFormState>) => void;
  onRechazar: () => void;
}) {
  const [verObs, setVerObs] = useState(false);

  // Calculo de precio
  const bruto       = parseCOP(form.precioBruto);
  const impuestoNum = parseFloat(form.impuesto) || 0;
  const dctoFijo    = 15;
  const dctoTotal   = Math.min(dctoFijo, 100);
  const precioTotal = bruto * (1 - dctoTotal / 100);

  return (
    <div style={{
      background:   "white",
      border:       "1px solid #e8e8ea",
      borderRadius: 12,
      marginBottom: 12,
      overflow:     "hidden",
    }}>

      {/* ── CABECERA con fondo gris ── */}
      <div style={{ background: "#f1f1f3", padding: "12px 16px" }}>
        {/* Fila superior: nombre + badge + menu */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <span style={{
            fontFamily: "Manrope, sans-serif",
            fontWeight: 700,
            fontSize:   15,
            color:      "#1f222b",
          }}>
            {repuesto.nombre}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            <Badge estado="Sin cotizar" label="Sin cotizar" />
            <button style={{
              background: "transparent",
              border:     "none",
              cursor:     "pointer",
              padding:    2,
              display:    "flex",
              alignItems: "center",
              color:      "#888",
            }}>
              <MoreVertical size={18} />
            </button>
          </div>
        </div>

        {/* Cantidad */}
        <p style={{
          margin:     "6px 0 0",
          fontFamily: "Manrope, sans-serif",
          fontWeight: 500,
          fontSize:   13,
          color:      "#555",
        }}>
          Cantidad: {repuesto.cantidad}
        </p>

        {/* Ver observaciones */}
        {repuesto.observacion && (
          <div style={{ marginTop: 4 }}>
            <button
              onClick={() => setVerObs((v) => !v)}
              style={{
                display:    "flex",
                alignItems: "center",
                gap:        5,
                background: "transparent",
                border:     "none",
                cursor:     "pointer",
                fontFamily: "Manrope, sans-serif",
                fontWeight: 600,
                fontSize:   13,
                color:      "#00008b",
                padding:    0,
              }}
            >
              <Eye size={14} />
              Ver observaciones
            </button>
            {verObs && (
              <p style={{
                margin:     "6px 0 0",
                fontFamily: "Manrope, sans-serif",
                fontSize:   13,
                color:      "#1f222b",
                background: "#fffbf0",
                borderRadius: 6,
                padding:    "6px 10px",
              }}>
                {repuesto.observacion}
              </p>
            )}
          </div>
        )}
      </div>

      {/* ── FORMULARIO ── */}
      <div style={{ padding: "16px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>

        {/* Fila 1: 4 columnas iguales */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
          <Dropdown
            label="*Referencia"
            options={REFERENCIA_OPTIONS}
            value={form.referencia}
            onChange={(v) => onChange({ referencia: v })}
          />
          <TextField
            label="*Precio bruto"
            value={form.precioBruto}
            onChange={(v) => onChange({ precioBruto: v })}
            placeholder="0"
          />
          <Dropdown
            label="*Dias de entrega"
            options={DIAS_ENTREGA_OPTIONS}
            value={form.diasEntrega}
            onChange={(v) => onChange({ diasEntrega: v })}
          />
          <Dropdown
            label="*Calidad"
            options={CALIDAD_OPTIONS}
            value={form.calidad}
            onChange={(v) => onChange({ calidad: v })}
          />
        </div>

        {/* Fila 2: solo 2 campos alineados a la izquierda */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, maxWidth: "50%" }}>
          <TextField
            label="Dcto. adicional"
            value={form.dctoAdicional}
            onChange={(v) => onChange({ dctoAdicional: v })}
            placeholder="0"
          />
          <TextField
            label="*Impuesto"
            value={form.impuesto}
            onChange={(v) => onChange({ impuesto: v })}
            placeholder="19%"
          />
        </div>
      </div>

      {/* ── FOOTER: precio + rechazar ── */}
      <div style={{
        display:        "flex",
        alignItems:     "flex-end",
        justifyContent: "space-between",
        padding:        "14px 16px",
      }}>
        {/* Precios */}
        <div>
          <p style={{
            margin:     0,
            fontFamily: "Manrope, sans-serif",
            fontWeight: 500,
            fontSize:   13,
            color:      "#888",
          }}>
            Precio total
          </p>
          <p style={{
            margin:     "2px 0 6px",
            fontFamily: "Roboto, sans-serif",
            fontWeight: 800,
            fontSize:   26,
            color:      "#1f222b",
            lineHeight: 1.1,
          }}>
            {formatCOP(precioTotal)}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 13, color: "#555" }}>
              Dcto. pactado {dctoFijo}%
            </span>
            <span style={{ color: "#ccc" }}>•</span>
            <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 13, color: "#555" }}>
              Dcto. total {dctoTotal}%
            </span>
          </div>
        </div>

        <Button variant="secondary" size="medium" onClick={onRechazar}>
          Rechazar
        </Button>
      </div>

    </div>
  );
}
