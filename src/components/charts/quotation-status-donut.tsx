"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartTooltip } from "./chart-tooltip";
import { QUOTATIONS } from "@/lib/mock-data";

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  draft: { label: "Nháp", color: "#0284C7" },
  pending: { label: "Chờ duyệt", color: "#D97706" },
  approved: { label: "Đã duyệt", color: "#16A34A" },
  rejected: { label: "Từ chối", color: "#DC2626" },
  canceled: { label: "Đã hủy", color: "#94A3B8" },
  done: { label: "Hoàn thành", color: "#15803D" },
};

export function QuotationStatusDonut() {
  // Aggregate by status
  const counts: Record<string, number> = {};
  QUOTATIONS.forEach((q) => {
    counts[q.status] = (counts[q.status] || 0) + 1;
  });

  const data = Object.entries(counts).map(([status, count]) => ({
    name: STATUS_CONFIG[status].label,
    value: count,
    fill: STATUS_CONFIG[status].color,
  }));

  const total = QUOTATIONS.length;

  return (
    <div className="relative w-full h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={62}
            outerRadius={92}
            stroke="var(--color-surface)"
            strokeWidth={3}
            paddingAngle={2}
          >
            {data.map((entry, idx) => (
              <Cell key={idx} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            content={
              <ChartTooltip
                formatter={(v, n) => [`${v} báo giá`, n]}
              />
            }
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Center label */}
      <div className="absolute inset-0 grid place-items-center pointer-events-none">
        <div className="text-center">
          <div className="num text-3xl font-semibold text-text leading-none">
            {total}
          </div>
          <div className="text-xs text-text-muted mt-1 uppercase tracking-wider">
            Báo giá
          </div>
        </div>
      </div>

      {/* Legend below */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-wrap gap-x-3 gap-y-1 justify-center text-xs">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: d.fill }}
            />
            <span className="text-text-secondary">
              {d.name} <span className="num text-text-muted">({d.value})</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
