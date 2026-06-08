"use client";

import {
  Shield,
  ShieldAlert,
  AlertTriangle,
  ClipboardCheck,
  GraduationCap,
  Package,
  HardHat,
  TrendingUp,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle2,
  Award,
  Flame,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChartTooltip } from "@/components/charts/chart-tooltip";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ComposedChart,
  Line,
  Cell,
} from "recharts";
import {
  HSE_KPIS,
  HSE_INCIDENTS,
  HSE_INCIDENT_TREND,
  HSE_INCIDENTS_BY_PROJECT,
  HSE_CHECKLISTS,
  HSE_CERTIFICATIONS,
  HSE_PPE_INVENTORY,
} from "@/lib/mock-data";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function HseOverviewPage() {
  const recentIncidents = HSE_INCIDENTS.slice(0, 4);
  const expiringCerts = HSE_CERTIFICATIONS.filter(
    (c) => c.status === "expiring-soon" || c.status === "expired"
  );
  const ppeAlerts = HSE_PPE_INVENTORY.filter((p) => p.status !== "ok");
  const todayChecklists = HSE_CHECKLISTS.filter((c) => c.date === "2026-05-11");
  const avgChecklistScore = HSE_KPIS.avgChecklistScore;

  return (
    <div>
      {/* ============ Hero: Days since last LTI ============ */}
      <div className="relative mb-6 rounded-2xl overflow-hidden">
        <div
          className="relative p-6"
          style={{
            background:
              "linear-gradient(135deg, #B91C1C 0%, #DC2626 35%, #EA580C 100%)",
          }}
        >
          {/* Decorative */}
          <span
            aria-hidden
            className="absolute -top-10 -right-10 w-72 h-72 rounded-full blur-3xl opacity-25"
            style={{ background: "#FCD34D" }}
          />
          <span
            aria-hidden
            className="absolute -bottom-10 left-1/3 w-56 h-56 rounded-full blur-3xl opacity-15"
            style={{ background: "#F97316" }}
          />
          {/* Hazard stripes */}
          <span
            aria-hidden
            className="absolute top-0 left-0 right-0 h-1"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #FCD34D 0 12px, transparent 12px 24px)",
            }}
          />

          <div className="relative flex items-start justify-between gap-4 flex-wrap text-white">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] bg-white/15 backdrop-blur">
                  <Shield size={10} strokeWidth={2.5} />
                  HSE CONTROL
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-warning-300/30 text-warning-100 border border-warning-300/40">
                  <ShieldAlert size={10} strokeWidth={2.5} />
                  {HSE_KPIS.openIncidents} sự cố mở
                </span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight">
                An toàn — Sức khỏe — Môi trường
              </h1>
              <p className="text-md mt-1 text-white/85">
                Theo dõi sự cố, checklist hằng ngày, chứng chỉ, PPE — 4 công
                trường đang chạy
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                className="bg-white/10 text-white hover:bg-white/20 border border-white/15"
              >
                <ClipboardCheck size={16} />
                Báo cáo tuần
              </Button>
              <Button className="bg-white text-danger hover:bg-white/95 shadow-md">
                <AlertTriangle size={16} />
                Báo sự cố
              </Button>
            </div>
          </div>

          {/* Days counter */}
          <div className="relative mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1 rounded-2xl bg-white/15 backdrop-blur border border-white/20 p-5 text-center">
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/70 mb-1">
                Ngày không tai nạn nặng (LTI)
              </div>
              <div className="num text-6xl font-bold leading-none mb-2 text-white">
                {HSE_KPIS.daysSinceLastLTI}
              </div>
              <div className="text-xs text-white/85">
                Kỷ lục công ty:{" "}
                <span className="font-bold text-warning-200">147 ngày</span>{" "}
                · Mục tiêu: 365 ngày
              </div>
              {/* Progress vs goal */}
              <div className="mt-3 h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-warning-300 to-success rounded-full"
                  style={{ width: `${(HSE_KPIS.daysSinceLastLTI / 365) * 100}%` }}
                />
              </div>
            </div>

            <div className="md:col-span-2 grid grid-cols-2 gap-3">
              <HeroStat
                label="Sự cố 30 ngày"
                value={HSE_KPIS.recordableIncidents30d}
                hint={`${HSE_KPIS.nearMisses30d} near-miss · ${HSE_KPIS.openIncidents} chưa đóng`}
              />
              <HeroStat
                label="Điểm checklist TB"
                value={`${avgChecklistScore}%`}
                hint={`${HSE_KPIS.checklistsToday}/4 công trường đã làm hôm nay`}
              />
              <HeroStat
                label="Chứng chỉ"
                value={`${HSE_KPIS.expiringCerts}+${HSE_KPIS.expiredCerts}`}
                hint="Sắp hết hạn + đã hết"
                alert={HSE_KPIS.expiredCerts > 0}
              />
              <HeroStat
                label="PPE cảnh báo"
                value={HSE_KPIS.ppeAlerts}
                hint="Sắp hết / hết hàng"
                alert={HSE_KPIS.ppeAlerts > 0}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ============ KPI cards ============ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          icon={AlertTriangle}
          label="Sự cố mở"
          value={HSE_KPIS.openIncidents.toString()}
          delta="Cần xử lý"
          color="#DC2626"
          alert={HSE_KPIS.openIncidents > 0}
        />
        <KpiCard
          icon={ClipboardCheck}
          label="Checklist hôm nay"
          value={`${HSE_KPIS.checklistsToday}/4`}
          delta="công trường"
          color="#F59E0B"
        />
        <KpiCard
          icon={Award}
          label="Chứng chỉ sắp hết"
          value={HSE_KPIS.expiringCerts.toString()}
          delta="≤30 ngày"
          color="#A855F7"
        />
        <KpiCard
          icon={Package}
          label="PPE tồn kho"
          value={HSE_PPE_INVENTORY.filter((p) => p.status === "ok").length.toString()}
          delta={`/${HSE_PPE_INVENTORY.length} đủ`}
          color="#16A34A"
        />
      </div>

      {/* ============ Incident trend + by project ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card variant="luxury" className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Xu hướng sự cố 12 tuần</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Sự cố thật vs near-miss · Mục tiêu Q2:{" "}
                <span className="font-bold text-success">≤1 sự cố/tuần</span>
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <Legend2 color="#DC2626" label="Sự cố" />
              <Legend2 color="#F59E0B" label="Near-miss" />
            </div>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={260}>
              <ComposedChart
                data={HSE_INCIDENT_TREND}
                margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="week"
                  stroke="var(--color-text-muted)"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  dy={6}
                />
                <YAxis
                  stroke="var(--color-text-muted)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={30}
                />
                <Tooltip cursor={{ fill: "var(--color-surface-2)" }} content={<ChartTooltip />} />
                <Bar dataKey="incidents" fill="#DC2626" radius={[4, 4, 0, 0]} barSize={20} />
                <Line
                  type="monotone"
                  dataKey="nearMiss"
                  stroke="#F59E0B"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#F59E0B", stroke: "#fff", strokeWidth: 2 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card variant="luxury">
          <CardHeader>
            <CardTitle>Sự cố theo dự án</CardTitle>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={HSE_INCIDENTS_BY_PROJECT}
                layout="vertical"
                margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  stroke="var(--color-text-muted)"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="project"
                  stroke="var(--color-text-muted)"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  width={110}
                />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="incidents" radius={[0, 4, 4, 0]}>
                  {HSE_INCIDENTS_BY_PROJECT.map((d) => (
                    <Cell key={d.project} fill={d.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-3 text-[11px] text-text-muted">
              Tổng <span className="font-bold text-text num">{HSE_INCIDENTS.length}</span>{" "}
              sự cố trong 30 ngày qua
            </div>
          </div>
        </Card>
      </div>

      {/* ============ Recent incidents + Alerts ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Recent incidents */}
        <Card variant="luxury" className="lg:col-span-2 overflow-hidden">
          <CardHeader>
            <div>
              <CardTitle>Sự cố gần đây</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                {HSE_INCIDENTS.length} sự cố tổng cộng ·{" "}
                {HSE_KPIS.openIncidents} chưa đóng
              </p>
            </div>
            <a
              href="/hse/incidents"
              className="text-xs font-bold text-danger hover:underline"
            >
              Xem tất cả →
            </a>
          </CardHeader>
          <div className="divide-y divide-border">
            {recentIncidents.map((i) => (
              <IncidentRow key={i.id} incident={i} />
            ))}
          </div>
        </Card>

        {/* Alerts panel */}
        <div className="space-y-4">
          <Card variant="luxury">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Award size={16} className="text-warning" />
                <CardTitle>Chứng chỉ cảnh báo</CardTitle>
              </div>
            </CardHeader>
            <div className="divide-y divide-border max-h-[200px] overflow-y-auto">
              {expiringCerts.slice(0, 4).map((c) => (
                <div key={c.id} className="px-4 py-2.5">
                  <div className="text-sm font-bold text-text truncate leading-tight">
                    {c.employeeName}
                  </div>
                  <div className="text-[11px] text-text-muted truncate">
                    {c.certName}
                  </div>
                  <div
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-wider mt-0.5",
                      c.status === "expired"
                        ? "text-danger"
                        : "text-warning"
                    )}
                  >
                    {c.status === "expired"
                      ? `Hết hạn ${Math.abs(c.daysToExpiry)} ngày`
                      : `Còn ${c.daysToExpiry} ngày`}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card variant="luxury">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Package size={16} className="text-danger" />
                <CardTitle>PPE cần đặt thêm</CardTitle>
              </div>
            </CardHeader>
            <div className="divide-y divide-border max-h-[200px] overflow-y-auto">
              {ppeAlerts.map((p) => (
                <div
                  key={p.id}
                  className="px-4 py-2.5 flex items-center gap-2"
                >
                  <div
                    className={cn(
                      "w-1.5 h-8 rounded-full flex-shrink-0",
                      p.status === "out" ? "bg-danger" : "bg-warning"
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-text truncate leading-tight">
                      {p.name}
                    </div>
                    <div className="text-[10px] text-text-muted">
                      Tồn:{" "}
                      <span
                        className={cn(
                          "font-bold num",
                          p.status === "out" ? "text-danger" : "text-warning"
                        )}
                      >
                        {p.inStock}
                      </span>{" "}
                      · Min: {p.minStock}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* ============ Today checklists ============ */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <div>
            <CardTitle>Checklist hôm nay</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              {todayChecklists.length}/4 công trường đã hoàn thành
            </p>
          </div>
          <a
            href="/hse/checklist"
            className="text-xs font-bold text-primary-700 hover:underline"
          >
            Xem chi tiết →
          </a>
        </CardHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 p-5 pt-0">
          {todayChecklists.map((c) => (
            <div
              key={c.id}
              className="rounded-xl border border-border p-3 bg-surface relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{
                  background:
                    c.score >= 95
                      ? "linear-gradient(90deg, #16A34A, #15803D)"
                      : c.score >= 85
                        ? "linear-gradient(90deg, #F59E0B, #D97706)"
                        : "linear-gradient(90deg, #DC2626, #991B1B)",
                }}
              />
              <div className="mt-1.5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
                    {c.weather === "sunny" ? "☀ Nắng" : c.weather === "rainy" ? "🌧 Mưa" : "☁ Nhiều mây"}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold",
                      c.status === "approved"
                        ? "bg-success-bg text-success"
                        : c.status === "submitted"
                          ? "bg-info-bg text-info"
                          : "bg-surface-2 text-text-muted"
                    )}
                  >
                    {c.status === "approved"
                      ? "Đã duyệt"
                      : c.status === "submitted"
                        ? "Đã nộp"
                        : "Nháp"}
                  </span>
                </div>
                <div className="text-sm font-bold text-text leading-tight">
                  {c.project}
                </div>
                <div className="text-[10px] text-text-muted mt-0.5 truncate">
                  {c.performedBy} · {c.workersCount} công nhân
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <div
                      className="num text-2xl font-bold leading-none"
                      style={{
                        color:
                          c.score >= 95
                            ? "#16A34A"
                            : c.score >= 85
                              ? "#F59E0B"
                              : "#DC2626",
                      }}
                    >
                      {c.score}
                      <span className="text-sm opacity-60">%</span>
                    </div>
                    <div className="text-[10px] text-text-muted mt-1">
                      {c.itemsOk}/{c.itemsTotal} OK ·{" "}
                      <span className="text-danger font-bold">
                        {c.itemsFail} fail
                      </span>
                    </div>
                  </div>
                  <div className="text-[10px] text-text-muted text-right">
                    <Clock size={9} className="inline mr-0.5" />
                    {c.startTime}
                    <br />→ {c.endTime}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ============ Components ============
function HeroStat({
  label,
  value,
  hint,
  alert,
}: {
  label: string;
  value: string | number;
  hint?: string;
  alert?: boolean;
}) {
  return (
    <div className="rounded-xl bg-white/10 backdrop-blur border border-white/15 p-3 relative overflow-hidden">
      {alert && (
        <span
          aria-hidden
          className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-warning-300 animate-pulse"
        />
      )}
      <div className="text-[10px] uppercase tracking-wider font-bold text-white/70">
        {label}
      </div>
      <div className="num text-2xl font-bold leading-none mt-1">{value}</div>
      {hint && <div className="text-[10px] text-white/60 mt-1">{hint}</div>}
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  delta,
  color,
  alert,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  delta: string;
  color: string;
  alert?: boolean;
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
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-15"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-3">
        <div
          className={cn(
            "w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0",
            alert && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 6px 14px -3px ${color}50`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <div className="min-w-0">
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
            {label}
          </div>
          <div
            className="num text-2xl font-bold leading-none mt-1"
            style={{ color }}
          >
            {value}
          </div>
          <div className="text-[10px] text-text-muted mt-0.5">{delta}</div>
        </div>
      </div>
    </div>
  );
}

function IncidentRow({ incident: i }: { incident: typeof HSE_INCIDENTS[0] }) {
  const severityColor =
    i.severity === "critical"
      ? "#DC2626"
      : i.severity === "major"
        ? "#F97316"
        : i.severity === "minor"
          ? "#F59E0B"
          : "#94A3B8";
  const severityLabel =
    i.severity === "critical"
      ? "Nghiêm trọng"
      : i.severity === "major"
        ? "Lớn"
        : i.severity === "minor"
          ? "Nhỏ"
          : "Near-miss";
  const statusColor =
    i.status === "closed"
      ? "#16A34A"
      : i.status === "fixing"
        ? "#F59E0B"
        : i.status === "investigating"
          ? "#0EA5E9"
          : "#DC2626";
  const statusLabel =
    i.status === "closed"
      ? "Đã đóng"
      : i.status === "fixing"
        ? "Đang khắc phục"
        : i.status === "investigating"
          ? "Đang điều tra"
          : "Mở";

  return (
    <div className="px-5 py-3 flex items-start gap-3 hover:bg-surface-2/40">
      <div
        className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
        style={{
          background: `linear-gradient(135deg, ${severityColor}, ${severityColor}CC)`,
        }}
      >
        <AlertTriangle size={16} strokeWidth={2.3} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-mono font-bold text-text-muted">
            {i.code}
          </span>
          <span
            className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
            style={{
              background: `${severityColor}15`,
              color: severityColor,
            }}
          >
            {severityLabel}
          </span>
          <span
            className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
            style={{
              background: `${statusColor}15`,
              color: statusColor,
            }}
          >
            {statusLabel}
          </span>
        </div>
        <h4 className="text-sm font-bold text-text mt-0.5 leading-tight">
          {i.title}
        </h4>
        <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
          {i.location} · {formatRelative(i.reportedAt)}
        </div>
      </div>
    </div>
  );
}

function Legend2({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="w-2.5 h-2.5 rounded-sm"
        style={{ background: color }}
      />
      <span className="font-bold text-text-secondary">{label}</span>
    </span>
  );
}
