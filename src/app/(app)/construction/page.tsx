import Link from "next/link";
import {
  Building2,
  TrendingUp,
  Trophy,
  AlertTriangle,
  ArrowUp,
  ArrowDown,
  Hammer,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ModuleHero } from "@/components/ui/module-hero";
import { ProjectTimeline } from "@/components/charts/project-timeline";
import { CostVsBudgetChart } from "@/components/charts/cost-vs-budget";
import { MaterialTrendChart } from "@/components/charts/material-trend";
import { WinRateTrendChart } from "@/components/charts/win-rate-trend";
import { Sparkline } from "@/components/charts/sparkline";
import { findModuleByPath } from "@/lib/modules";
import { CONSTRUCTION_PROJECTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const MODULE = findModuleByPath("/construction")!;

const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  bidding: {
    label: "Đấu thầu",
    color: "text-[#7E22CE]",
    bg: "bg-[#F3E8FF]",
  },
  construction: {
    label: "Đang thi công",
    color: "text-warning",
    bg: "bg-warning-bg",
  },
  tc: { label: "Đang T&C", color: "text-success", bg: "bg-success-bg" },
  maintenance: {
    label: "Bảo trì",
    color: "text-info",
    bg: "bg-info-bg",
  },
  done: { label: "Hoàn thành", color: "text-text-muted", bg: "bg-surface-2" },
};

export default function ConstructionOverview() {
  const active = CONSTRUCTION_PROJECTS.filter(
    (p) => !["bidding", "done"].includes(p.status)
  );
  const totalValue = active.reduce((s, p) => s + p.value, 0);
  const totalCost = active.reduce((s, p) => s + p.cost, 0);
  const avgProgress = Math.round(
    active.reduce((s, p) => s + p.progress, 0) / active.length
  );
  const bidding = CONSTRUCTION_PROJECTS.filter((p) => p.status === "bidding");
  const biddingValue = bidding.reduce((s, p) => s + p.value, 0);

  return (
    <div>
      <ModuleHero
        title={MODULE.label}
        description="Tổng quan thi công — dự án, tiến độ, đấu thầu và phân tích chi phí. Charts hiển thị xu hướng thị trường để hỗ trợ quyết định trúng thầu."
        icon={MODULE.icon}
        gradient={MODULE.gradient}
        tint={MODULE.tint}
        actions={
          <>
            <Link href="/construction/bids">
              <Button variant="secondary">
                <Trophy size={16} />
                So sánh đấu thầu
              </Button>
            </Link>
            <Button>
              <Building2 size={16} />
              Tạo dự án mới
            </Button>
          </>
        }
      />

      {/* ============== KPI Row ============== */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KpiCard
          icon={Building2}
          label="Dự án đang chạy"
          value={active.length.toString()}
          unit="dự án"
          delta="+2"
          positive
          color="#F97316"
          sparkline={[3, 4, 5, 5, 6, 7, 7]}
        />
        <KpiCard
          icon={Hammer}
          label="Tiến độ TB"
          value={`${avgProgress}`}
          unit="%"
          delta="+8%"
          positive
          color="#16A34A"
          sparkline={[55, 58, 60, 62, 64, 65, avgProgress]}
        />
        <KpiCard
          icon={Trophy}
          label="Đấu thầu mở"
          value={bidding.length.toString()}
          unit="gói"
          delta={`${(biddingValue / 1_000_000_000).toFixed(1)} tỷ`}
          positive
          color="#A855F7"
          sparkline={[2, 2, 3, 3, 3, 3, bidding.length]}
        />
        <KpiCard
          icon={AlertTriangle}
          label="Vượt ngân sách"
          value="0"
          unit="dự án"
          delta="An toàn"
          positive
          color="#0EA5E9"
        />
      </div>

      {/* ============== Project timeline (full width) ============== */}
      <Card variant="luxury" className="mb-6">
        <CardHeader>
          <div>
            <CardTitle>Timeline dự án — Gantt overview</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              {active.length} dự án đang chạy · Vạch xanh = hôm nay · Click bar
              để xem chi tiết
            </p>
          </div>
          <Link href="/construction/projects">
            <Button variant="ghost" size="sm">
              Xem tất cả →
            </Button>
          </Link>
        </CardHeader>
        <div className="p-5 pt-0">
          <ProjectTimeline />
        </div>
      </Card>

      {/* ============== 2 charts row: Cost vs Budget + Win rate ============== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card variant="luxury">
          <CardHeader>
            <div>
              <CardTitle>Ngân sách vs Chi phí thực</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Theo dõi từng dự án — chi phí thực luôn nên thấp hơn ngân sách
              </p>
            </div>
          </CardHeader>
          <div className="p-5 pt-0">
            <CostVsBudgetChart />
          </div>
        </Card>

        <Card variant="luxury">
          <CardHeader>
            <div>
              <CardTitle>Tỷ lệ trúng thầu theo Quý</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Xu hướng tăng — Q1/2026 đạt 65% (cao nhất 6 quý)
              </p>
            </div>
            <Link href="/construction/bids">
              <Button variant="ghost" size="sm">
                Phân tích →
              </Button>
            </Link>
          </CardHeader>
          <div className="p-5 pt-0">
            <WinRateTrendChart />
          </div>
        </Card>
      </div>

      {/* ============== Material trend (full width) ============== */}
      <Card variant="luxury" className="mb-6">
        <CardHeader>
          <div>
            <CardTitle>Giá vật tư 6 tháng — quan trọng cho lập giá thầu</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Theo dõi 4 vật liệu chính · Trục trái: thép & xi măng (triệu/tấn)
              · Trục phải: ống đồng & gas (k₫/đơn vị)
            </p>
          </div>
          <Button variant="ghost" size="sm">
            ⤓ Xuất Excel
          </Button>
        </CardHeader>
        <div className="p-5 pt-0">
          <MaterialTrendChart />
        </div>
      </Card>

      {/* ============== Active projects grid ============== */}
      <Card variant="luxury">
        <CardHeader>
          <CardTitle>Dự án đang chạy — Quick view</CardTitle>
          <Link href="/construction/projects">
            <Button variant="ghost" size="sm">
              Xem tất cả →
            </Button>
          </Link>
        </CardHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-5">
          {active.map((p) => {
            const status = STATUS_CONFIG[p.status];
            const overBudget = p.cost > p.value * 0.95;
            return (
              <div
                key={p.id}
                className="rounded-xl border border-border bg-surface p-4 hover:shadow-md hover:border-border-strong transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="mono text-[10px] text-text-muted">
                    {p.code}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold",
                      status.bg,
                      status.color
                    )}
                  >
                    <span className="w-1 h-1 rounded-full bg-current" />
                    {status.label}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-text leading-snug line-clamp-2 mb-2">
                  {p.name}
                </h4>

                <div className="text-xs text-text-muted mb-3">
                  📍 {p.location} · 👤 {p.pm}
                </div>

                {/* Progress bar */}
                <div className="mb-2">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold text-text-secondary">
                      Tiến độ
                    </span>
                    <span className="num font-bold text-primary-700">
                      {p.progress}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${p.progress}%`,
                        background:
                          p.progress >= 80
                            ? "linear-gradient(90deg, #22C55E, #15803D)"
                            : p.progress >= 50
                            ? "linear-gradient(90deg, #FB923C, #F97316)"
                            : "linear-gradient(90deg, #94A3B8, #64748B)",
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="num font-bold text-text">
                    {(p.value / 1_000_000_000).toFixed(1)} tỷ ₫
                  </span>
                  {overBudget && (
                    <span className="text-[10px] font-bold text-danger flex items-center gap-1">
                      <AlertTriangle size={10} />
                      Cận ngân sách
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  unit,
  delta,
  positive,
  color,
  sparkline,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  positive?: boolean;
  color: string;
  sparkline?: number[];
}) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border p-4 luxury-edge transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-15 group-hover:opacity-30 transition-opacity"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-3 mb-2">
        <div
          className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 6px 14px -3px ${color}50`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <span className="text-[10px] uppercase font-bold tracking-[0.12em] text-text-muted leading-tight">
          {label}
        </span>
      </div>
      <div className="relative">
        <div className="flex items-baseline gap-1">
          <span
            className="num text-[28px] font-bold tracking-tight leading-none"
            style={{
              backgroundImage: `linear-gradient(135deg, ${color} 0%, var(--color-text) 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {value}
          </span>
          {unit && (
            <span className="text-xs text-text-muted font-medium">{unit}</span>
          )}
        </div>
        {delta && (
          <div className="mt-1 inline-flex items-center gap-0.5 text-[11px] font-bold">
            {positive ? (
              <ArrowUp size={10} className="text-success" />
            ) : (
              <ArrowDown size={10} className="text-danger" />
            )}
            <span
              className={positive ? "text-success" : "text-danger"}
            >
              {delta}
            </span>
          </div>
        )}
        {sparkline && (
          <div className="mt-2 -mx-1">
            <Sparkline data={sparkline} color={color} height={26} />
          </div>
        )}
      </div>
    </div>
  );
}
