"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartTooltip } from "./chart-tooltip";
import { PROJECT_STATUS_DIST } from "@/lib/mock-data";

export function ProjectStatusDonut() {
  const total = PROJECT_STATUS_DIST.reduce((s, x) => s + x.count, 0);

  return (
    <div className="relative w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={PROJECT_STATUS_DIST}
            dataKey="count"
            nameKey="status"
            cx="50%"
            cy="50%"
            innerRadius={64}
            outerRadius={96}
            stroke="var(--color-surface)"
            strokeWidth={3}
            paddingAngle={2}
          >
            {PROJECT_STATUS_DIST.map((entry, idx) => (
              <Cell key={idx} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            content={
              <ChartTooltip formatter={(v, n) => [`${v} dự án`, n]} />
            }
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Center label */}
      <div className="absolute inset-0 grid place-items-center pointer-events-none">
        <div className="text-center">
          <div className="num text-3xl font-bold text-text leading-none">
            {total}
          </div>
          <div className="text-xs text-text-muted mt-1 uppercase tracking-wider">
            Dự án
          </div>
        </div>
      </div>

      {/* Legend below */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-wrap gap-x-3 gap-y-1 justify-center text-xs px-2">
        {PROJECT_STATUS_DIST.map((d) => (
          <div key={d.status} className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: d.color }}
            />
            <span className="text-text-secondary">
              {d.status}{" "}
              <span className="num text-text-muted">({d.count})</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
