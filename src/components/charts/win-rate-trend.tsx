"use client";

import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./chart-tooltip";
import { WIN_RATE_TREND } from "@/lib/mock-data";

export function WinRateTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <ComposedChart
        data={WIN_RATE_TREND}
        margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
        barCategoryGap="22%"
      >
        <defs>
          <linearGradient id="rateGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16A34A" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#16A34A" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="bidsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94A3B8" stopOpacity={0.85} />
            <stop offset="100%" stopColor="#64748B" stopOpacity={0.95} />
          </linearGradient>
          <linearGradient id="winsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22C55E" stopOpacity={0.95} />
            <stop offset="100%" stopColor="#15803D" stopOpacity={1} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="var(--color-border)"
          vertical={false}
        />
        <XAxis
          dataKey="quarter"
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          dy={6}
        />
        <YAxis
          yAxisId="left"
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          width={28}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v: number) => `${v}%`}
          width={36}
          domain={[0, 100]}
        />
        <Tooltip
          cursor={{ fill: "var(--color-surface-2)" }}
          content={
            <ChartTooltip
              formatter={(v, n) => {
                if (n === "rate") return [`${v}%`, "Tỷ lệ trúng"];
                if (n === "bids") return [`${v} gói`, "Tổng tham gia"];
                return [`${v} gói`, "Trúng thầu"];
              }}
            />
          }
        />
        <Legend
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          iconType="circle"
          iconSize={8}
        />
        <Bar
          yAxisId="left"
          dataKey="bids"
          name="Tổng tham gia"
          fill="url(#bidsGrad)"
          radius={[4, 4, 0, 0]}
          maxBarSize={32}
        />
        <Bar
          yAxisId="left"
          dataKey="wins"
          name="Trúng thầu"
          fill="url(#winsGrad)"
          radius={[4, 4, 0, 0]}
          maxBarSize={32}
        />
        <Area
          yAxisId="right"
          type="monotone"
          dataKey="rate"
          name="Tỷ lệ trúng"
          stroke="#16A34A"
          strokeWidth={2.5}
          fill="url(#rateGrad)"
          dot={{ r: 4, strokeWidth: 2, fill: "#fff", stroke: "#16A34A" }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
