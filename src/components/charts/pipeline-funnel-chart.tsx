"use client";

import {
  Bar,
  BarChart,
  Cell,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./chart-tooltip";
import { LEADS, LEAD_STAGES } from "@/lib/mock-data";
import { formatVND } from "@/lib/format";

const STAGE_COLORS: Record<string, string> = {
  new: "#0EA5E9",
  contacted: "#94A3B8",
  qualified: "#F59E0B",
  proposal: "#16A34A",
  won: "#22C55E",
  lost: "#DC2626",
};

export function PipelineFunnelChart() {
  const data = LEAD_STAGES.map((stage) => {
    const stageLeads = LEADS.filter((l) => l.status === stage.id);
    const value = stageLeads.reduce((s, l) => s + l.estimatedValue, 0);
    return {
      stage: stage.label,
      count: stageLeads.length,
      value,
      fill: STAGE_COLORS[stage.id],
    };
  });

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 8, right: 16, left: 12, bottom: 8 }}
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
          allowDecimals={false}
        />
        <YAxis
          type="category"
          dataKey="stage"
          stroke="var(--color-text-secondary)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          width={88}
        />
        <Tooltip
          cursor={{ fill: "var(--color-surface-2)" }}
          content={
            <ChartTooltip
              formatter={(v, n) => {
                if (n === "count") return [`${v} cơ hội`, "Số lượng"];
                return [formatVND(v), n];
              }}
            />
          }
        />
        <Bar dataKey="count" name="Số cơ hội" radius={[0, 6, 6, 0]}>
          {data.map((entry, idx) => (
            <Cell key={idx} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
