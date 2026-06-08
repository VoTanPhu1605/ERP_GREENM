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

interface DataPoint {
  month: string;
  revenue: number;
  cost: number;
  profit: number;
  margin: number;
}

export function RevenueCostChart({ data }: { data: DataPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={340}>
      <ComposedChart data={data} margin={{ top: 16, right: 16, left: 4, bottom: 8 }}>
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16A34A" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#16A34A" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FB923C" stopOpacity={0.85} />
            <stop offset="100%" stopColor="#C2410C" stopOpacity={0.95} />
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
          dy={6}
        />
        <YAxis
          yAxisId="left"
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v: number) => `${v}T`}
          width={36}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v: number) => `${v}%`}
          width={32}
          domain={[0, 40]}
        />
        <Tooltip
          cursor={{ stroke: "var(--color-border-strong)", strokeWidth: 1 }}
          content={
            <ChartTooltip
              formatter={(v, n) => {
                if (n === "margin") return [`${v.toFixed(1)}%`, "Tỷ suất LN"];
                const labels: Record<string, string> = {
                  revenue: "Doanh thu",
                  cost: "Chi phí",
                  profit: "Lợi nhuận",
                };
                return [`${v.toFixed(2)} tỷ ₫`, labels[n] || n];
              }}
            />
          }
        />
        <Legend
          wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
          iconType="circle"
          iconSize={8}
        />

        {/* Revenue area */}
        <Area
          yAxisId="left"
          type="monotone"
          dataKey="revenue"
          name="Doanh thu"
          stroke="#16A34A"
          strokeWidth={2.5}
          fill="url(#revGrad)"
          dot={{ r: 3, strokeWidth: 2, fill: "#fff", stroke: "#16A34A" }}
          activeDot={{ r: 6, strokeWidth: 2, fill: "#16A34A", stroke: "#fff" }}
        />
        {/* Cost bars */}
        <Bar
          yAxisId="left"
          dataKey="cost"
          name="Chi phí"
          fill="url(#costGrad)"
          radius={[4, 4, 0, 0]}
          maxBarSize={32}
        />
        {/* Profit line */}
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="profit"
          name="Lợi nhuận"
          stroke="#D97706"
          strokeWidth={2.5}
          dot={{ r: 3, strokeWidth: 2, fill: "#fff", stroke: "#D97706" }}
        />
        {/* Margin % dashed */}
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="margin"
          name="Tỷ suất LN %"
          stroke="#A855F7"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          dot={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
