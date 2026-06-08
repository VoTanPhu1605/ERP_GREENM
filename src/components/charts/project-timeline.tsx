"use client";

import { CONSTRUCTION_PROJECTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STATUS_COLOR: Record<string, string> = {
  bidding: "#A855F7",
  construction: "#F97316",
  tc: "#22C55E",
  maintenance: "#0EA5E9",
  done: "#94A3B8",
};

const STATUS_LABEL: Record<string, string> = {
  bidding: "Đấu thầu",
  construction: "Thi công",
  tc: "T&C",
  maintenance: "Bảo trì",
  done: "Đã xong",
};

/** Horizontal Gantt-style timeline. Range: 2025-06 → 2027-03 */
export function ProjectTimeline() {
  const RANGE_START = new Date("2025-06-01").getTime();
  const RANGE_END = new Date("2027-03-31").getTime();
  const RANGE = RANGE_END - RANGE_START;

  const today = Date.now();
  const todayPct = ((today - RANGE_START) / RANGE) * 100;

  const projects = [...CONSTRUCTION_PROJECTS]
    .filter((p) => p.status !== "bidding")
    .sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );

  // 11 month markers
  const months: { label: string; pct: number }[] = [];
  for (let i = 0; i <= 21; i += 3) {
    const date = new Date(RANGE_START);
    date.setMonth(date.getMonth() + i);
    const pct = ((date.getTime() - RANGE_START) / RANGE) * 100;
    months.push({
      label: `T${date.getMonth() + 1}/${String(date.getFullYear()).slice(-2)}`,
      pct,
    });
  }

  return (
    <div className="overflow-x-auto -mx-2 px-2">
      <div className="min-w-[780px]">
        {/* Time axis */}
        <div className="relative h-7 mb-2 border-b border-border">
          {months.map((m) => (
            <div
              key={m.label}
              className="absolute top-0 text-[10px] font-bold text-text-muted uppercase tracking-wider"
              style={{ left: `${m.pct}%`, transform: "translateX(-50%)" }}
            >
              {m.label}
            </div>
          ))}
          {/* Today marker */}
          <div
            className="absolute -top-1 bottom-0 w-px"
            style={{
              left: `${todayPct}%`,
              background:
                "linear-gradient(180deg, transparent, #16A34A, transparent)",
            }}
          />
          <div
            className="absolute -bottom-1 text-[9px] font-bold text-success uppercase"
            style={{ left: `${todayPct}%`, transform: "translateX(-50%)" }}
          >
            Hôm nay
          </div>
        </div>

        {/* Projects rows */}
        <div className="space-y-2 pt-3">
          {projects.map((p) => {
            const start = new Date(p.startDate).getTime();
            const end = new Date(p.endDate).getTime();
            const startPct = ((start - RANGE_START) / RANGE) * 100;
            const widthPct = ((end - start) / RANGE) * 100;
            const color = STATUS_COLOR[p.status];

            return (
              <div key={p.id} className="relative h-9 group">
                {/* Bar */}
                <div
                  className="absolute top-1 h-7 rounded-md text-white text-[11px] font-bold flex items-center px-2 gap-2 shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                  style={{
                    left: `${startPct}%`,
                    width: `${widthPct}%`,
                    background: `linear-gradient(135deg, ${color}, ${color}CC)`,
                    boxShadow: `0 2px 8px -2px ${color}55`,
                  }}
                  title={`${p.name} — ${STATUS_LABEL[p.status]}`}
                >
                  {/* Progress overlay */}
                  <div
                    aria-hidden
                    className="absolute inset-y-0 left-0 bg-white/25"
                    style={{ width: `${p.progress}%` }}
                  />
                  <span className="relative truncate flex-1">
                    {p.name}
                  </span>
                  <span className="num relative bg-white/20 px-1.5 py-0.5 rounded text-[10px] flex-shrink-0">
                    {p.progress}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 mt-4 pt-3 border-t border-border text-xs">
          <span className="font-bold text-text-muted uppercase tracking-wider">
            Trạng thái:
          </span>
          {Object.entries(STATUS_COLOR)
            .filter(([k]) => k !== "done")
            .map(([k, c]) => (
              <span key={k} className="inline-flex items-center gap-1.5">
                <span
                  className="w-3 h-3 rounded-sm"
                  style={{ background: c }}
                />
                <span className="text-text-secondary">{STATUS_LABEL[k]}</span>
              </span>
            ))}
        </div>
      </div>
    </div>
  );
}
