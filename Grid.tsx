import { ReactNode } from "react";

// ── GRID CONTAINER ───────────────────────────────────────────
// 12 columnas | margin: 16px | gutter: 24px | type: stretch
interface GridProps {
  children: ReactNode;
  className?: string;
}

export function Grid({ children, className }: GridProps) {
  return (
    <div
      className={`grid w-full ${className || ""}`}
      style={{
        gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
        gap: "24px",           // gutter
        paddingLeft: "16px",   // margin
        paddingRight: "16px",  // margin
      }}
    >
      {children}
    </div>
  );
}

// ── GRID ITEM ────────────────────────────────────────────────
// col: cuántas columnas ocupa (1–12)
// start: en qué columna empieza (opcional)
interface ColProps {
  children: ReactNode;
  col: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  start?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  className?: string;
}

const colSpanMap: Record<number, string> = {
  1:  "col-span-1",
  2:  "col-span-2",
  3:  "col-span-3",
  4:  "col-span-4",
  5:  "col-span-5",
  6:  "col-span-6",
  7:  "col-span-7",
  8:  "col-span-8",
  9:  "col-span-9",
  10: "col-span-10",
  11: "col-span-11",
  12: "col-span-12",
};

const colStartMap: Record<number, string> = {
  1:  "col-start-1",
  2:  "col-start-2",
  3:  "col-start-3",
  4:  "col-start-4",
  5:  "col-start-5",
  6:  "col-start-6",
  7:  "col-start-7",
  8:  "col-start-8",
  9:  "col-start-9",
  10: "col-start-10",
  11: "col-start-11",
  12: "col-start-12",
};

export function Col({ children, col, start, className }: ColProps) {
  return (
    <div
      className={`
        ${colSpanMap[col]}
        ${start ? colStartMap[start] : ""}
        ${className || ""}
      `}
    >
      {children}
    </div>
  );
}
