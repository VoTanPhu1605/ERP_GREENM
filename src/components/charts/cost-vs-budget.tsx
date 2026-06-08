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
import { CONSTRUCTION_PROJECTS } from "@/lib/mock-data";
import { formatVND } from "@/lib/format";

export function CostVsBudgetChart() {
  const data = CONSTRUCTION_PROJECTS
    .filter((p) => p.status !== "bidding")
    .map((p) => ({
      name: p.name.split("—")[0].trim().slice(0, 18),
      budget: p.value / 1_000_000_000,
      cost: p.cost / 1_000_000_000,
      ratio: Math.round((p.cost / p.value) * 100),
    }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
        barCategoryGap="22%"
      >
        <defs>
          <linearGradient id="budgetGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94A3B8" stopOpacity={0.95} />
            <stop offset="100%" stopColor="#64748B" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FB923C" stopOpacity={0.95} />
            <stop offset="100%" stopColor="#C2410C" stopOpacity={1} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis
          dataKey="name"
          stroke="var(--color-text-muted)"
          fontSize={10}
          tickLine={false}
          axisLine={false}
          interval={0}
          angle={-12}
          textAnchor="end"
          height={50}
        />
        <YAxis
          stroke="var(--color-text-muted)"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v: number) => `${v}T`}
          width={36}
        />
        <Tooltip
          cursor={{ fill: "var(--color-surface-2)" }}
          content={
            <ChartTooltip
              formatter={(v, n) => {
                const valVnd = formatVND(v * 1_000_000_000);
                if (n === "budget") return [valVnd, "Ngân sách"];
                return [valVnd, "Chi phí thực"];
              }}
            />
          }
        />
        <Legend
          wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
          iconType="circle"
          iconSize={8}
        />
        <Bar
          dataKey="budget"
          name="Ngân sách"
          fill="url(#budgetGrad)"
          radius={[4, 4, 0, 0]}
        />
        <Bar
          dataKey="cost"
          name="Chi phí thực"
          fill="url(#costGrad)"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
