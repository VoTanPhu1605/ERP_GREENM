"use client";

import {
  Server,
  Database,
  HardDrive,
  Cpu,
  Activity,
  GitBranch,
  Cloud,
  Mail,
  Shield,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Download,
  PlayCircle,
  Clock,
  TrendingUp,
  Layers,
  Zap,
  Lock,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { ChartTooltip } from "@/components/charts/chart-tooltip";
import { ADMIN_SYSTEM } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// ============ Mock data (chỉ trong page này) ============
const LATENCY_24H = [
  { hour: "00", p50: 128, p95: 220 },
  { hour: "02", p50: 121, p95: 198 },
  { hour: "04", p50: 118, p95: 185 },
  { hour: "06", p50: 132, p95: 240 },
  { hour: "08", p50: 168, p95: 320 },
  { hour: "10", p50: 184, p95: 365 },
  { hour: "12", p50: 156, p95: 290 },
  { hour: "14", p50: 172, p95: 340 },
  { hour: "16", p50: 165, p95: 310 },
  { hour: "18", p50: 142, p95: 268 },
  { hour: "20", p50: 138, p95: 245 },
  { hour: "22", p50: 130, p95: 215 },
];

const SERVICES = [
  {
    name: "API Gateway",
    status: "operational" as const,
    icon: Cloud,
    uptime: "99.99%",
    last: "2s",
    color: "#16A34A",
  },
  {
    name: "PostgreSQL Primary",
    status: "operational" as const,
    icon: Database,
    uptime: "99.97%",
    last: "5s",
    color: "#0EA5E9",
  },
  {
    name: "Redis Cache",
    status: "operational" as const,
    icon: Zap,
    uptime: "100%",
    last: "1s",
    color: "#A855F7",
  },
  {
    name: "Object Storage (S3)",
    status: "operational" as const,
    icon: HardDrive,
    uptime: "99.95%",
    last: "12s",
    color: "#F97316",
  },
  {
    name: "Email service (SMTP)",
    status: "degraded" as const,
    icon: Mail,
    uptime: "98.42%",
    last: "1m",
    color: "#F59E0B",
  },
  {
    name: "Background workers",
    status: "operational" as const,
    icon: Activity,
    uptime: "99.91%",
    last: "8s",
    color: "#16A34A",
  },
];

const DEPLOYMENTS = [
  {
    version: "1.0.5",
    build: "#2487",
    date: "10/05/2026 03:22",
    author: "deploy-bot",
    status: "success" as const,
    notes: "Hotfix: Sửa lỗi xuất Excel cho báo cáo lương + tối ưu query danh sách KH",
  },
  {
    version: "1.0.4",
    build: "#2465",
    date: "08/05/2026 22:15",
    author: "Phan Thế Hoàng",
    status: "success" as const,
    notes: "Thêm module so sánh nhà thầu phụ + cải tiến tính điểm đấu thầu",
  },
  {
    version: "1.0.3",
    build: "#2440",
    date: "05/05/2026 18:00",
    author: "deploy-bot",
    status: "rollback" as const,
    notes: "Rollback do regression trên màn hình chấm công ca đêm",
  },
  {
    version: "1.0.2",
    build: "#2412",
    date: "02/05/2026 09:30",
    author: "Phan Thế Hoàng",
    status: "success" as const,
    notes: "Ra mắt Admin Console + cấu hình 2FA bắt buộc cho role cấp BOD/GDD",
  },
];

const BACKUPS = [
  { id: "bk-1", name: "auto_2026_05_11_03_00", size: "1.2 GB", duration: "47s", status: "ok" as const, time: "Hôm nay 03:00" },
  { id: "bk-2", name: "auto_2026_05_10_03_00", size: "1.18 GB", duration: "44s", status: "ok" as const, time: "Hôm qua 03:00" },
  { id: "bk-3", name: "manual_2026_05_09_18_30", size: "1.17 GB", duration: "52s", status: "ok" as const, time: "09/05 18:30" },
  { id: "bk-4", name: "auto_2026_05_09_03_00", size: "1.15 GB", duration: "42s", status: "ok" as const, time: "09/05 03:00" },
];

const STATUS_CONFIG = {
  operational: { label: "Hoạt động", color: "#16A34A", icon: CheckCircle2 },
  degraded: { label: "Suy giảm", color: "#F59E0B", icon: AlertTriangle },
  outage: { label: "Gián đoạn", color: "#DC2626", icon: XCircle },
};

export default function AdminSystemPage() {
  const operational = SERVICES.filter((s) => s.status === "operational").length;
  const degraded = SERVICES.filter((s) => s.status === "degraded").length;
  const overallStatus = degraded > 0 ? "degraded" : "operational";

  return (
    <div>
      {/* ============ Header ============ */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Sức khỏe hệ thống
          </h1>
          <p className="text-md text-text-muted mt-1">
            Greenmark ERP{" "}
            <span className="font-mono font-bold text-text">v{ADMIN_SYSTEM.version}</span>{" "}
            · Build{" "}
            <span className="font-mono font-bold text-text">{ADMIN_SYSTEM.buildId}</span>{" "}
            · Triển khai{" "}
            <span className="font-semibold text-text">{ADMIN_SYSTEM.deployedAt}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <RefreshCw size={16} />
            Refresh
          </Button>
          <Button>
            <PlayCircle size={16} />
            Run diagnostics
          </Button>
        </div>
      </div>

      {/* ============ Overall status banner ============ */}
      <div
        className="mb-6 rounded-2xl p-5 relative overflow-hidden border"
        style={{
          background:
            overallStatus === "operational"
              ? "linear-gradient(135deg, rgba(22,163,74,0.06), rgba(22,163,74,0.02))"
              : "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(245,158,11,0.02))",
          borderColor:
            overallStatus === "operational"
              ? "rgba(22,163,74,0.25)"
              : "rgba(245,158,11,0.3)",
        }}
      >
        <div
          aria-hidden
          className="absolute -top-12 -right-12 w-44 h-44 rounded-full blur-3xl opacity-25"
          style={{
            background: overallStatus === "operational" ? "#16A34A" : "#F59E0B",
          }}
        />
        <div className="relative flex items-center gap-4 flex-wrap">
          <div
            className={cn(
              "w-14 h-14 rounded-2xl grid place-items-center text-white flex-shrink-0",
              overallStatus !== "operational" && "animate-pulse"
            )}
            style={{
              background:
                overallStatus === "operational"
                  ? "linear-gradient(135deg, #16A34A, #15803D)"
                  : "linear-gradient(135deg, #F59E0B, #D97706)",
              boxShadow:
                overallStatus === "operational"
                  ? "0 8px 24px -6px rgba(22,163,74,0.5)"
                  : "0 8px 24px -6px rgba(245,158,11,0.5)",
            }}
          >
            {overallStatus === "operational" ? (
              <CheckCircle2 size={26} strokeWidth={2.2} />
            ) : (
              <AlertTriangle size={26} strokeWidth={2.2} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-text-muted mb-0.5">
              Trạng thái tổng thể
            </div>
            <h2 className="text-xl font-bold text-text leading-tight">
              {overallStatus === "operational"
                ? "Mọi dịch vụ đang hoạt động bình thường"
                : `${degraded} dịch vụ đang suy giảm hiệu năng`}
            </h2>
            <p className="text-sm text-text-muted mt-0.5">
              {operational}/{SERVICES.length} services UP · Uptime tổng{" "}
              <span className="font-bold text-success">{ADMIN_SYSTEM.uptime}</span>{" "}
              · {ADMIN_SYSTEM.uptimeDays} ngày liên tục
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://status.greenmark.vn"
              className="text-xs font-bold text-primary-700 hover:underline whitespace-nowrap"
            >
              Status page →
            </a>
          </div>
        </div>
      </div>

      {/* ============ Top KPI grid ============ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricCard
          icon={Cpu}
          label="API latency (P50)"
          value={`${ADMIN_SYSTEM.apiLatency}`}
          unit="ms"
          trend="↓ 4ms"
          positive
          color="#16A34A"
        />
        <MetricCard
          icon={Database}
          label="DB connections"
          value={`${ADMIN_SYSTEM.dbConnections}`}
          unit={`/${ADMIN_SYSTEM.dbConnectionsMax}`}
          trend="ổn định"
          positive
          color="#0EA5E9"
        />
        <MetricCard
          icon={HardDrive}
          label="Storage"
          value={`${Math.round((ADMIN_SYSTEM.storageUsed / ADMIN_SYSTEM.storageMax) * 100)}`}
          unit="%"
          trend={`${ADMIN_SYSTEM.storageUsed} / ${ADMIN_SYSTEM.storageMax} GB`}
          positive
          color="#A855F7"
        />
        <MetricCard
          icon={Mail}
          label="Email gửi hôm nay"
          value={`${ADMIN_SYSTEM.emailsToday}`}
          unit={`/${ADMIN_SYSTEM.emailsQuota}`}
          trend={`${Math.round((ADMIN_SYSTEM.emailsToday / ADMIN_SYSTEM.emailsQuota) * 100)}% quota`}
          positive
          color="#F97316"
        />
      </div>

      {/* ============ Latency chart + Services list ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Latency chart 2/3 */}
        <Card variant="luxury" className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>API Latency 24 giờ qua</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                P50 ổn định ~142ms · P95 đỉnh{" "}
                <span className="font-bold text-warning">365ms</span> lúc 10:00 (giờ cao điểm)
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-success" />
                <span className="font-bold">P50</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-warning" />
                <span className="font-bold">P95</span>
              </span>
            </div>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart
                data={LATENCY_24H}
                margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
              >
                <defs>
                  <linearGradient id="p50Grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16A34A" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#16A34A" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="p95Grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="hour" stroke="var(--color-text-muted)" fontSize={10} tickLine={false} axisLine={false} dy={6} />
                <YAxis stroke="var(--color-text-muted)" fontSize={11} tickLine={false} axisLine={false} width={36} unit="ms" />
                <Tooltip
                  cursor={{ stroke: "var(--color-border-strong)", strokeWidth: 1 }}
                  content={
                    <ChartTooltip
                      formatter={(v, name) => [`${v} ms`, name === "p50" ? "P50" : "P95"]}
                    />
                  }
                />
                <Area
                  type="monotone"
                  dataKey="p95"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  fill="url(#p95Grad)"
                  dot={false}
                />
                <Area
                  type="monotone"
                  dataKey="p50"
                  stroke="#16A34A"
                  strokeWidth={2.5}
                  fill="url(#p50Grad)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Services 1/3 */}
        <Card variant="luxury">
          <CardHeader>
            <CardTitle>Dịch vụ phụ trợ</CardTitle>
          </CardHeader>
          <div className="divide-y divide-border">
            {SERVICES.map((s) => {
              const status = STATUS_CONFIG[s.status];
              const SIcon = s.icon;
              const StIcon = status.icon;
              return (
                <div key={s.name} className="px-5 py-3 flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-lg grid place-items-center flex-shrink-0"
                    style={{
                      background: `${s.color}15`,
                      color: s.color,
                    }}
                  >
                    <SIcon size={15} strokeWidth={2.2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-text leading-tight">
                      {s.name}
                    </div>
                    <div className="text-[11px] text-text-muted mt-0.5">
                      Uptime <span className="num font-bold text-text">{s.uptime}</span> · ping {s.last}
                    </div>
                  </div>
                  <div
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold whitespace-nowrap"
                    style={{
                      background: `${status.color}15`,
                      color: status.color,
                    }}
                  >
                    <StIcon size={11} strokeWidth={2.5} />
                    {status.label}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* ============ Deployment history + Backups ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
        {/* Deployment 3/5 */}
        <Card variant="luxury" className="lg:col-span-3 overflow-hidden">
          <CardHeader>
            <div className="flex items-center gap-2">
              <GitBranch size={18} className="text-primary-700" />
              <CardTitle>Lịch sử triển khai</CardTitle>
            </div>
            <a
              href="#"
              className="text-xs font-bold text-primary-700 hover:underline"
            >
              Toàn bộ release notes →
            </a>
          </CardHeader>
          <div className="px-5 pb-5 pt-2">
            <div className="relative pl-6">
              <div className="absolute left-[7px] top-1 bottom-1 w-px bg-border" />
              <div className="space-y-4">
                {DEPLOYMENTS.map((d, i) => (
                  <div key={d.build} className="relative">
                    <div className="absolute -left-6 top-1">
                      <div
                        className="w-3.5 h-3.5 rounded-full border-2 border-surface"
                        style={{
                          background:
                            d.status === "success"
                              ? "linear-gradient(135deg, #16A34A, #15803D)"
                              : "linear-gradient(135deg, #F59E0B, #D97706)",
                          boxShadow:
                            d.status === "success"
                              ? "0 0 0 2px rgba(22,163,74,0.2)"
                              : "0 0 0 2px rgba(245,158,11,0.25)",
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="num text-sm font-bold text-text">
                        v{d.version}
                      </span>
                      <span className="text-[10px] mono text-text-muted">{d.build}</span>
                      {i === 0 && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-primary-50 text-primary-700">
                          Hiện tại
                        </span>
                      )}
                      {d.status === "rollback" && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-warning-bg text-warning">
                          Rollback
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-text-secondary mt-0.5 leading-snug">
                      {d.notes}
                    </p>
                    <div className="text-[11px] text-text-muted mt-1">
                      <Clock size={9} className="inline mr-0.5" />
                      {d.date} · bởi{" "}
                      <span className="font-semibold text-text">{d.author}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Backups 2/5 */}
        <Card variant="luxury" className="lg:col-span-2 overflow-hidden">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Layers size={18} className="text-info" />
              <CardTitle>Backup gần đây</CardTitle>
            </div>
            <Button variant="ghost" className="h-7 px-2 text-xs">
              <PlayCircle size={13} />
              Backup ngay
            </Button>
          </CardHeader>
          <div className="divide-y divide-border">
            {BACKUPS.map((b) => (
              <div key={b.id} className="px-5 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg grid place-items-center bg-success-bg text-success flex-shrink-0">
                  <CheckCircle2 size={14} strokeWidth={2.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs mono font-bold text-text truncate">
                    {b.name}
                  </div>
                  <div className="text-[11px] text-text-muted mt-0.5">
                    {b.time} · {b.size} · {b.duration}
                  </div>
                </div>
                <button
                  className="text-text-muted hover:text-primary-700 p-1"
                  title="Tải về"
                >
                  <Download size={14} />
                </button>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 bg-bg-subtle border-t border-border text-[11px] text-text-muted">
            <Shield size={11} className="inline mr-1 text-success" />
            Backup tự động mỗi ngày 03:00 · giữ 30 ngày · mã hóa AES-256
          </div>
        </Card>
      </div>

      {/* ============ Security posture ============ */}
      <Card variant="luxury">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock size={18} className="text-danger" />
            <CardTitle>Bảo mật & tuân thủ</CardTitle>
          </div>
        </CardHeader>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-5 pt-0">
          <SecurityTile
            icon={Shield}
            label="2FA bắt buộc"
            value="BOD · GDD · ACC"
            status="ok"
            hint="3/3 role nhạy cảm đã bật"
          />
          <SecurityTile
            icon={Lock}
            label="TLS/SSL"
            value="TLS 1.3"
            status="ok"
            hint="Cert hết hạn 18/09/2026"
          />
          <SecurityTile
            icon={Activity}
            label="Audit logging"
            value="Đầy đủ"
            status="ok"
            hint="Lưu trữ 365 ngày"
          />
          <SecurityTile
            icon={AlertTriangle}
            label="Brute-force"
            value="2 IP đã chặn"
            status="warning"
            hint="Trong 24h qua"
          />
        </div>
      </Card>
    </div>
  );
}

// ============ Metric Card ============
function MetricCard({
  icon: Icon,
  label,
  value,
  unit,
  trend,
  positive,
  color,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  unit?: string;
  trend: string;
  positive?: boolean;
  color: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border p-4 luxury-edge"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -top-10 -right-10 w-28 h-28 rounded-full blur-3xl opacity-15"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-2 mb-2">
        <div
          className="w-9 h-9 rounded-lg grid place-items-center text-white"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 12px -3px ${color}55`,
          }}
        >
          <Icon size={16} strokeWidth={2.2} />
        </div>
        <span className="text-[10px] uppercase tracking-wider font-bold text-text-muted leading-tight">
          {label}
        </span>
      </div>
      <div className="relative flex items-baseline gap-1">
        <span
          className="num text-3xl font-bold tracking-tight leading-none"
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
          <span className="text-xs font-bold text-text-muted">{unit}</span>
        )}
      </div>
      <div
        className={cn(
          "mt-1 inline-flex items-center gap-1 text-[11px] font-bold",
          positive ? "text-success" : "text-warning"
        )}
      >
        <TrendingUp size={10} />
        {trend}
      </div>
    </div>
  );
}

// ============ Security Tile ============
function SecurityTile({
  icon: Icon,
  label,
  value,
  status,
  hint,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  status: "ok" | "warning" | "bad";
  hint: string;
}) {
  const color =
    status === "ok" ? "#16A34A" : status === "warning" ? "#F59E0B" : "#DC2626";
  return (
    <div
      className="rounded-xl border border-border p-3"
      style={{
        background: `linear-gradient(135deg, ${color}06, transparent 70%)`,
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-8 h-8 rounded-md grid place-items-center text-white"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
          }}
        >
          <Icon size={14} strokeWidth={2.2} />
        </div>
        <span className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
          {label}
        </span>
      </div>
      <div className="text-sm font-bold text-text">{value}</div>
      <div className="text-[10px] text-text-muted mt-0.5">{hint}</div>
    </div>
  );
}
