"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./chart-tooltip";
import { HEADCOUNT_TREND } from "@/lib/mock-data";

export function HeadcountStack() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart
        data={HEADCOUNT_TREND}
        margin={{ top: 8, right: 8, left: 0, bottom: 8 }}
        barCategoryGap="22%"
      >
        <defs>
          <linearGradient id="officeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity={1} />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="siteGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22C55E" stopOpacity={1} />
            <stop offset="100%" stopColor="#15803D" stopOpacity={1} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="var(--color-border)"
          vertical={false}
        />
        <XAxis
          dataKey="month"
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          width={32}
        />
        <Tooltip
          cursor={{ fill: "var(--color-surface-2)" }}
          content={
            <ChartTooltip
              formatter={(v, n) => [
                `${v} người`,
                n === "office" ? "Văn phòng" : "Công trường",
              ]}
            />
          }
        />
        <Legend
          wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
          iconType="circle"
          iconSize={8}
        />
        <Bar
          dataKey="office"
          stackId="hc"
          name="Văn phòng"
          fill="url(#officeGrad)"
          radius={[0, 0, 0, 0]}
        />
        <Bar
          dataKey="site"
          stackId="hc"
          name="Công trường"
          fill="url(#siteGrad)"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
