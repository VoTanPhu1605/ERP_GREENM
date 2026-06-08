"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./chart-tooltip";
import { MATERIAL_PRICE_TREND } from "@/lib/mock-data";

const CONFIG = [
  { key: "thep", label: "Thép (tr/tấn)", color: "#0EA5E9" },
  { key: "ximang", label: "Xi măng (tr/tấn)", color: "#94A3B8" },
  { key: "ongDong", label: "Ống đồng (k₫/m)", color: "#D97706" },
  { key: "gasLanh", label: "Gas lạnh (k₫/kg)", color: "#16A34A" },
];

export function MaterialTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart
        data={MATERIAL_PRICE_TREND}
        margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
      >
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
          width={32}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          width={36}
        />
        <Tooltip
          cursor={{ stroke: "var(--color-border-strong)", strokeWidth: 1 }}
          content={
            <ChartTooltip
              formatter={(v, n) => {
                const cfg = CONFIG.find((c) => c.key === n);
                return [String(v), cfg?.label || n];
              }}
            />
          }
        />
        <Legend
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          iconType="circle"
          iconSize={8}
        />
        {CONFIG.map((c) => (
          <Line
            key={c.key}
            yAxisId={c.key === "ongDong" || c.key === "gasLanh" ? "right" : "left"}
            type="monotone"
            dataKey={c.key}
            name={c.label}
            stroke={c.color}
            strokeWidth={2.5}
            dot={{ r: 3, strokeWidth: 2, fill: "#fff", stroke: c.color }}
            activeDot={{ r: 5, strokeWidth: 2, fill: c.color, stroke: "#fff" }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
