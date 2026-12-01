import type { ReactNode } from "react";

/** "01 — EXPERTISE ————————— right slot" divider row used by every section. */
export default function SectionHeader({
  index,
  label,
  right,
}: {
  index: string;
  label: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="mono-label whitespace-nowrap">
        {index} — {label}
      </span>
      <div className="h-px flex-1 bg-line" />
      {right && <span className="mono-label whitespace-nowrap">{right}</span>}
    </div>
  );
}
