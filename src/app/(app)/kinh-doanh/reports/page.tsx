"use client";

import {
  BarChart3,
  TrendingUp,
  Target,
  CheckCircle2,
  Users,
  Download,
  Filter,
  Award,
  DollarSign,
  Activity,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChartTooltip } from "@/components/charts/chart-tooltip";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Line,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  SALES_MONTHLY_TREND,
  SALES_BY_OWNER,
  SALES_BY_SOURCE,
  SALES_BY_CATEGORY,
  SALES_CONVERSION_FUNNEL,
  CRM_REPORT_KPIS,
  PIPELINE_STAGES,
  PIPELINE_DEALS,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function ReportsPage() {
  const targetAchievement = Math.round((CRM_REPORT_KPIS.revenueMTD / CRM_REPORT_KPIS.revenueTargetMTD) * 100);
  const ytdAchievement = Math.round((CRM_REPORT_KPIS.revenueYTD / CRM_REPORT_KPIS.revenueTargetYTD) * 100);

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Báo cáo bán hàng
          </h1>
          <p className="text-md text-text-muted mt-1">
            Phân tích doanh thu · Pipeline · Hiệu suất sales · Tháng 5/2026
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Filter size={16} />
            Tháng 5/2026
          </Button>
          <Button>
            <Download size={16} />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiBig
          icon={DollarSign}
          label="Doanh thu T5"
          value={`${(CRM_REPORT_KPIS.revenueMTD / 1_000_000_000).toFixed(2)} tỷ`}
          target={`${targetAchievement}% target ${(CRM_REPORT_KPIS.revenueTargetMTD / 1_000_000_000).toFixed(1)} tỷ`}
          color="#16A34A"
          progress={targetAchievement}
        />
        <KpiBig
          icon={TrendingUp}
          label="Doanh thu YTD"
          value={`${(CRM_REPORT_KPIS.revenueYTD / 1_000_000_000).toFixed(2)} tỷ`}
          target={`${ytdAchievement}% target năm`}
          color="#0EA5E9"
          progress={ytdAchievement}
        />
        <KpiBig
          icon={Target}
          label="Pipeline"
          value={`${(CRM_REPORT_KPIS.pipelineValue / 1_000_000_000).toFixed(1)} tỷ`}
          target={`Weighted ${(CRM_REPORT_KPIS.weightedPipeline / 1_000_000_000).toFixed(2)} tỷ`}
          color="#A855F7"
        />
        <KpiBig
          icon={CheckCircle2}
          label="Win rate"
          value={`${CRM_REPORT_KPIS.conversionRate}%`}
          target={`${CRM_REPORT_KPIS.wonDealsMTD} trúng / ${CRM_REPORT_KPIS.lostDealsMTD} thua`}
          color="#F59E0B"
        />
      </div>

      {/* Revenue vs Target chart */}
      <Card variant="luxury" className="mb-6">
        <CardHeader>
          <div>
            <CardTitle>Doanh thu vs Target 6 tháng</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              So sánh doanh thu thực tế với target mỗi tháng
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <Legend2 color="#16A34A" label="Doanh thu" />
            <Legend2 color="#94A3B8" label="Target" />
            <Legend2 color="#A855F7" label="Số deal won" />
          </div>
        </CardHeader>
        <div className="p-5 pt-0">
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={SALES_MONTHLY_TREND} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" stroke="var(--color-text-muted)" fontSize={11} tickLine={false} axisLine={false} dy={6} />
              <YAxis yAxisId="left" stroke="var(--color-text-muted)" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1_000_000_000).toFixed(1)}t`} />
              <YAxis yAxisId="right" orientation="right" stroke="var(--color-text-muted)" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ fill: "var(--color-surface-2)" }} content={<ChartTooltip />} />
              <Bar yAxisId="left" dataKey="target" fill="#94A3B8" radius={[2, 2, 0, 0]} barSize={28} />
              <Bar yAxisId="left" dataKey="revenue" fill="#16A34A" radius={[4, 4, 0, 0]} barSize={28} />
              <Line yAxisId="right" type="monotone" dataKey="deals" stroke="#A855F7" strokeWidth={2.5} dot={{ r: 5, fill: "#A855F7", stroke: "#fff", strokeWidth: 2 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Sales by owner + Source */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card variant="luxury">
          <CardHeader>
            <CardTitle>Doanh thu theo Sales</CardTitle>
          </CardHeader>
          <div className="p-5 pt-0 space-y-3">
            {SALES_BY_OWNER.map((o) => {
              const winRate = Math.round((o.wonDeals / o.deals) * 100);
              return (
                <div key={o.owner} className="rounded-lg border border-border p-3 bg-surface">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-9 h-9 rounded-lg grid place-items-center text-white font-bold text-sm"
                        style={{ background: `linear-gradient(135deg, ${o.color}, ${o.color}CC)` }}
                      >
                        {o.owner.split(" ").slice(-2).map((p) => p[0]).join("")}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-text leading-tight">{o.owner}</div>
                        <div className="text-[11px] text-text-muted">
                          <span className="font-mono font-bold">{o.role}</span> · {o.deals} deals · win rate {winRate}%
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="num text-md font-bold text-text">
                        {(o.revenue / 1_000_000_000).toFixed(2)} tỷ
                      </div>
                      <div className="text-[10px] text-text-muted">doanh thu</div>
                    </div>
                  </div>
                  {/* Pipeline progress */}
                  <div>
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className="text-text-muted">Pipeline đang theo</span>
                      <span className="font-bold num" style={{ color: o.color }}>
                        {(o.pipelineValue / 1_000_000_000).toFixed(1)} tỷ
                      </span>
                    </div>
                    <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.min((o.pipelineValue / 12_000_000_000) * 100, 100)}%`,
                          background: `linear-gradient(90deg, ${o.color}, ${o.color}CC)`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card variant="luxury">
          <CardHeader>
            <CardTitle>Doanh thu theo nguồn</CardTitle>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={SALES_BY_SOURCE}
                  dataKey="value"
                  nameKey="source"
                  innerRadius={45}
                  outerRadius={85}
                  paddingAngle={2}
                  stroke="var(--color-surface)"
                  strokeWidth={2}
                >
                  {SALES_BY_SOURCE.map((s) => (
                    <Cell key={s.source} fill={s.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-3 space-y-1.5">
              {SALES_BY_SOURCE.map((s) => (
                <div key={s.source} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ background: s.color }} />
                    <span className="text-text-secondary">{s.source}</span>
                    <span className="text-[10px] text-text-muted">({s.won}/{s.deals})</span>
                  </div>
                  <span className="font-bold text-text num">
                    {(s.value / 1_000_000_000).toFixed(2)} tỷ
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Funnel + Category */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Conversion funnel */}
        <Card variant="luxury">
          <CardHeader>
            <div>
              <CardTitle>Conversion Funnel</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Lead → Qualified → BG → Đàm phán → Win
              </p>
            </div>
          </CardHeader>
          <div className="p-5 pt-0 space-y-2">
            {SALES_CONVERSION_FUNNEL.map((f, i) => {
              const widthPct = (f.count / SALES_CONVERSION_FUNNEL[0].count) * 100;
              const conversionFromPrev = i > 0
                ? Math.round((f.count / SALES_CONVERSION_FUNNEL[i - 1].count) * 100)
                : null;
              return (
                <div key={f.stage}>
                  <div className="flex items-center gap-3">
                    <div
                      className="rounded-lg text-white font-bold text-sm flex items-center justify-between px-3 py-2 transition-all"
                      style={{
                        width: `${widthPct}%`,
                        background: `linear-gradient(135deg, ${f.color}, ${f.color}DD)`,
                        boxShadow: `0 4px 12px -3px ${f.color}55`,
                        minWidth: 200,
                      }}
                    >
                      <span>{f.stage}</span>
                      <span className="num">{f.count}</span>
                    </div>
                    {conversionFromPrev !== null && (
                      <span className="text-xs font-bold text-text-muted whitespace-nowrap">
                        ↓ {conversionFromPrev}%
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            <div className="mt-3 p-3 rounded-lg bg-success-bg/40 border border-success/20">
              <div className="text-[10px] uppercase tracking-wider font-bold text-success">
                Tổng conversion rate
              </div>
              <div className="num text-2xl font-bold text-success mt-1">
                {Math.round((SALES_CONVERSION_FUNNEL[SALES_CONVERSION_FUNNEL.length - 1].count / SALES_CONVERSION_FUNNEL[0].count) * 100 * 10) / 10}%
              </div>
              <div className="text-[10px] text-text-muted mt-0.5">
                Từ lead mới đến trúng thầu
              </div>
            </div>
          </div>
        </Card>

        {/* Category breakdown */}
        <Card variant="luxury">
          <CardHeader>
            <CardTitle>Doanh thu theo loại sản phẩm</CardTitle>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={SALES_BY_CATEGORY}
                layout="vertical"
                margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
                <XAxis
                  type="number"
                  stroke="var(--color-text-muted)"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${(v / 1_000_000_000).toFixed(0)}t`}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  stroke="var(--color-text-muted)"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  width={130}
                />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {SALES_BY_CATEGORY.map((c) => (
                    <Cell key={c.category} fill={c.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Pipeline distribution */}
      <Card variant="luxury">
        <CardHeader>
          <div>
            <CardTitle>Phân bố pipeline theo stage</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Giá trị deal đang ở mỗi stage · {CRM_REPORT_KPIS.activeDeals} cơ hội active
            </p>
          </div>
        </CardHeader>
        <div className="p-5 pt-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {PIPELINE_STAGES.map((stage) => {
            const deals = PIPELINE_DEALS.filter((d) => d.stage === stage.id);
            const total = deals.reduce((s, d) => s + d.value, 0);
            return (
              <div
                key={stage.id}
                className="rounded-xl border p-3"
                style={{ borderColor: `${stage.color}30`, background: `${stage.color}06` }}
              >
                <div
                  className="w-full h-1 rounded-full mb-3"
                  style={{ background: `linear-gradient(90deg, ${stage.color}, ${stage.color}DD)` }}
                />
                <div className="text-[10px] uppercase tracking-wider font-bold" style={{ color: stage.color }}>
                  {stage.label}
                </div>
                <div className="num text-2xl font-bold mt-1" style={{ color: stage.color }}>
                  {deals.length}
                </div>
                <div className="text-[10px] text-text-muted mt-1">deals</div>
                <div className="text-xs font-bold text-text mt-2 num">
                  {(total / 1_000_000_000).toFixed(2)} tỷ
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function KpiBig({
  icon: Icon,
  label,
  value,
  target,
  color,
  progress,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  target: string;
  color: string;
  progress?: number;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border p-4 luxury-edge"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div aria-hidden className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-15" style={{ background: color }} />
      <div className="relative flex items-center gap-3 mb-2">
        <div
          className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 6px 14px -3px ${color}50`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted leading-tight">{label}</span>
      </div>
      <div className="num text-3xl font-bold tracking-tight leading-none" style={{ color }}>
        {value}
      </div>
      <div className="text-[10px] text-text-muted mt-1">{target}</div>
      {progress !== undefined && (
        <div className="mt-2 h-1 bg-surface-3 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${Math.min(progress, 100)}%`, background: color }}
          />
        </div>
      )}
    </div>
  );
}

function Legend2({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
      <span className="font-bold text-text-secondary">{label}</span>
    </span>
  );
}
