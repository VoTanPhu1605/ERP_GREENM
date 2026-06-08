"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LabelList,
} from "recharts";
import { ChartTooltip } from "./chart-tooltip";
import { TOP_CUSTOMERS } from "@/lib/mock-data";
import { formatVND } from "@/lib/format";

export function TopCustomersBar() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={TOP_CUSTOMERS}
        layout="vertical"
        margin={{ top: 8, right: 60, left: 12, bottom: 8 }}
        barCategoryGap="20%"
      >
        <defs>
          <linearGradient id="topCustGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22C55E" stopOpacity={0.85} />
            <stop offset="100%" stopColor="#15803D" stopOpacity={1} />
          </linearGradient>
        </defs>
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
          dataKey="short"
          stroke="var(--color-text-secondary)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          width={150}
        />
        <Tooltip
          cursor={{ fill: "var(--color-surface-2)" }}
          content={
            <ChartTooltip
              formatter={(v, n) => {
                if (n === "orders") return [`${v} đơn`, "Số đơn"];
                return [formatVND(v), "Doanh thu lifetime"];
              }}
            />
          }
        />
        <Bar
          dataKey="revenue"
          name="Doanh thu"
          radius={[0, 6, 6, 0]}
          fill="url(#topCustGradient)"
        >
          <LabelList
            dataKey="revenue"
            position="right"
            formatter={(v: number) =>
              `${(v / 1_000_000_000).toFixed(1)} tỷ`
            }
            style={{
              fontSize: 11,
              fontWeight: 600,
              fill: "var(--color-text-secondary)",
            }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
