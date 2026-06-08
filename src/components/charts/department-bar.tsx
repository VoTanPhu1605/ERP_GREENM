"use client";

import {
  Bar,
  BarChart,
  Cell,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./chart-tooltip";
import { DEPARTMENT_PERFORMANCE } from "@/lib/mock-data";
import { formatVND } from "@/lib/format";

export function DepartmentBar() {
  const data = DEPARTMENT_PERFORMANCE.map((d) => ({
    ...d,
    achievement: Math.round((d.revenue / d.target) * 100),
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 8, right: 80, left: 12, bottom: 8 }}
        barCategoryGap="22%"
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="var(--color-border)"
          horizontal={false}
        />
        <XAxis
          type="number"
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v: number) => `${(v / 1_000_000_000).toFixed(0)}T`}
        />
        <YAxis
          type="category"
          dataKey="name"
          stroke="var(--color-text-secondary)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          width={108}
        />
        <Tooltip
          cursor={{ fill: "var(--color-surface-2)" }}
          content={
            <ChartTooltip
              formatter={(v, n) => {
                if (n === "target") return [formatVND(v), "Target"];
                if (n === "revenue") return [formatVND(v), "Doanh thu"];
                return [`${v}%`, "Đạt"];
              }}
            />
          }
        />
        {/* Target rail (background) */}
        <Bar
          dataKey="target"
          name="Target"
          fill="var(--color-surface-3)"
          radius={[0, 6, 6, 0]}
          maxBarSize={28}
        />
        {/* Actual revenue overlay */}
        <Bar
          dataKey="revenue"
          name="Doanh thu"
          radius={[0, 6, 6, 0]}
          maxBarSize={28}
        >
          {data.map((entry, idx) => (
            <Cell key={idx} fill={entry.color} />
          ))}
          <LabelList
            dataKey="achievement"
            position="right"
            formatter={(v: number) => `${v}%`}
            style={{
              fontSize: 11,
              fontWeight: 700,
              fill: "var(--color-text-secondary)",
            }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
