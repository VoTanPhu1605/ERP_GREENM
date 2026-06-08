"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./chart-tooltip";
import { formatVND } from "@/lib/format";

interface DataPoint {
  month: string;
  revenue: number;
  target: number;
  deals: number;
}

export function RevenueAreaChart({ data }: { data: DataPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 8 }}>
        <defs>
          <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16A34A" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#16A34A" stopOpacity={0} />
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
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v: number) => `${(v / 1_000_000_000).toFixed(0)}T`}
          width={36}
        />
        <Tooltip
          cursor={{ stroke: "var(--color-border-strong)", strokeWidth: 1 }}
          content={
            <ChartTooltip
              formatter={(v, n) => {
                if (n === "deals") return [`${v} đơn`, "Số đơn"];
                return [formatVND(v), n === "revenue" ? "Doanh thu" : "Target"];
              }}
            />
          }
        />
        <Legend
          wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
          iconType="circle"
          iconSize={8}
        />

        <Area
          type="monotone"
          dataKey="revenue"
          name="Doanh thu"
          stroke="#16A34A"
          strokeWidth={2.5}
          fill="url(#revenueGradient)"
          dot={{ r: 4, strokeWidth: 2, fill: "#fff", stroke: "#16A34A" }}
          activeDot={{ r: 6, strokeWidth: 2, fill: "#16A34A", stroke: "#fff" }}
        />
        <Line
          type="monotone"
          dataKey="target"
          name="Target"
          stroke="#94A3B8"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          dot={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
