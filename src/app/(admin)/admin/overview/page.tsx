"use client";

import {
  Users,
  ShieldCheck,
  Activity,
  AlertTriangle,
  ArrowUp,
  ArrowDown,
  Database,
  Cpu,
  HardDrive,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { ChartTooltip } from "@/components/charts/chart-tooltip";
import { Sparkline } from "@/components/charts/sparkline";
import {
  ADMIN_USERS,
  ADMIN_ROLES,
  ADMIN_AUDIT,
  ADMIN_DAU,
  ADMIN_SYSTEM,
} from "@/lib/mock-data";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function AdminOverviewPage() {
  const activeUsers = ADMIN_USERS.filter((u) => u.status === "active").length;
  const pending = ADMIN_USERS.filter((u) => u.status === "pending").length;
  const twoFA = ADMIN_USERS.filter((u) => u.twoFA).length;
  const critical = ADMIN_AUDIT.filter((a) => a.severity === "critical").length;

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-danger bg-danger-bg px-2 py-0.5 rounded">
            ★ ADMIN CONSOLE
          </span>
          <span className="text-[10px] text-text-muted">
            Truy cập hạn chế · BOD only
          </span>
        </div>
        <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
          Tổng quan hệ thống
        </h1>
        <p className="text-md text-text-muted mt-1">
          Theo dõi trạng thái Greenmark ERP · v{ADMIN_SYSTEM.version} ·{" "}
          {ADMIN_SYSTEM.uptime} uptime
        </p>
      </div>

      {/* ============ KPI Row ============ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          icon={Users}
          label="Người dùng hoạt động"
          value={activeUsers.toString()}
          unit={`/ ${ADMIN_USERS.length}`}
          delta={`+${pending} mới`}
          positive
          color="#16A34A"
          sparkline={[78, 84, 81, 42, 48, 92, 95, 88, 91, 87]}
        />
        <KpiCard
          icon={ShieldCheck}
          label="Đã bật 2FA"
          value={twoFA.toString()}
          unit={`/ ${ADMIN_USERS.length}`}
          delta={`${Math.round((twoFA / ADMIN_USERS.length) * 100)}%`}
          positive
          color="#0EA5E9"
        />
        <KpiCard
          icon={Activity}
          label="Sự kiện audit hôm nay"
          value={ADMIN_AUDIT.length.toString()}
          unit="events"
          delta="Bình thường"
          positive
          color="#A855F7"
          sparkline={[12, 18, 15, 9, 11, 14, 16, 13, 17, 10]}
        />
        <KpiCard
          icon={AlertTriangle}
          label="Cảnh báo critical"
          value={critical.toString()}
          unit="cần xem"
          delta={critical > 0 ? "⚠ Chú ý" : "An toàn"}
          positive={critical === 0}
          color={critical > 0 ? "#DC2626" : "#16A34A"}
          alert={critical > 0}
        />
      </div>

      {/* ============ DAU Chart ============ */}
      <Card variant="luxury" className="mb-6">
        <CardHeader>
          <div>
            <CardTitle>Người dùng hoạt động 14 ngày</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Daily Active Users (DAU) — đỉnh{" "}
              <span className="num font-bold text-success">95</span> ngày 06/05
              · Trung bình tuần này 87
            </p>
          </div>
        </CardHeader>
        <div className="p-5 pt-0">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart
              data={ADMIN_DAU}
              margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
            >
              <defs>
                <linearGradient id="dauGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16A34A" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#16A34A" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis
                dataKey="day"
                stroke="var(--color-text-muted)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                dy={6}
                interval={1}
              />
              <YAxis
                stroke="var(--color-text-muted)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                width={30}
              />
              <Tooltip
                cursor={{ stroke: "var(--color-border-strong)", strokeWidth: 1 }}
                content={<ChartTooltip formatter={(v) => [`${v} user`, "DAU"]} />}
              />
              <Area
                type="monotone"
                dataKey="dau"
                stroke="#16A34A"
                strokeWidth={2.5}
                fill="url(#dauGrad)"
                dot={{ r: 3, strokeWidth: 2, fill: "#fff", stroke: "#16A34A" }}
                activeDot={{ r: 6, strokeWidth: 2, fill: "#16A34A", stroke: "#fff" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* ============ System resources + Recent audit ============ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="luxury">
          <CardHeader>
            <CardTitle>Tài nguyên hệ thống</CardTitle>
          </CardHeader>
          <div className="p-5 space-y-4">
            <ResourceBar
              icon={Cpu}
              label="API latency (P50)"
              value={`${ADMIN_SYSTEM.apiLatency} ms`}
              percent={Math.min((ADMIN_SYSTEM.apiLatency / 500) * 100, 100)}
              color="#16A34A"
              status="excellent"
            />
            <ResourceBar
              icon={Database}
              label="DB connections"
              value={`${ADMIN_SYSTEM.dbConnections} / ${ADMIN_SYSTEM.dbConnectionsMax}`}
              percent={(ADMIN_SYSTEM.dbConnections / ADMIN_SYSTEM.dbConnectionsMax) * 100}
              color="#0EA5E9"
              status="good"
            />
            <ResourceBar
              icon={HardDrive}
              label="Storage"
              value={`${ADMIN_SYSTEM.storageUsed} GB / ${ADMIN_SYSTEM.storageMax} GB`}
              percent={(ADMIN_SYSTEM.storageUsed / ADMIN_SYSTEM.storageMax) * 100}
              color="#A855F7"
              status="good"
            />
            <ResourceBar
              icon={Mail}
              label="Email quota hôm nay"
              value={`${ADMIN_SYSTEM.emailsToday} / ${ADMIN_SYSTEM.emailsQuota}`}
              percent={(ADMIN_SYSTEM.emailsToday / ADMIN_SYSTEM.emailsQuota) * 100}
              color="#F97316"
              status="good"
            />
          </div>
        </Card>

        <Card variant="luxury">
          <CardHeader>
            <CardTitle>Sự kiện gần đây</CardTitle>
            <a
              href="/admin/audit"
              className="text-xs font-bold text-primary-700 hover:underline"
            >
              Xem audit log →
            </a>
          </CardHeader>
          <div className="divide-y divide-border max-h-[420px] overflow-y-auto">
            {ADMIN_AUDIT.slice(0, 6).map((a) => (
              <div key={a.id} className="px-5 py-3 hover:bg-surface-2/50">
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full flex-shrink-0 mt-2",
                      a.severity === "critical"
                        ? "bg-danger animate-pulse"
                        : a.severity === "warning"
                        ? "bg-warning"
                        : "bg-success"
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-text leading-snug">
                      <strong className="font-semibold">{a.actor}</strong>{" "}
                      <span className="text-text-secondary">{a.action}</span>
                    </div>
                    {a.target && (
                      <div className="text-xs text-text-muted mt-0.5 line-clamp-1">
                        → {a.target}
                      </div>
                    )}
                    <div className="text-[11px] text-text-muted mt-0.5">
                      <span className="font-semibold text-primary-700">
                        {a.actorRole}
                      </span>
                      {" · "}
                      <span className="mono">{a.ip}</span>
                      {" · "}
                      {formatRelative(a.timestamp)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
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
  alert,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  positive?: boolean;
  color: string;
  sparkline?: number[];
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
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-15 group-hover:opacity-30 transition-opacity"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-3 mb-2">
        <div
          className={cn(
            "w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0",
            alert && "animate-pulse"
          )}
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
          <div
            className={cn(
              "mt-1 inline-flex items-center gap-0.5 text-[11px] font-bold",
              positive ? "text-success" : "text-danger"
            )}
          >
            {positive ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
            {delta}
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

function ResourceBar({
  icon: Icon,
  label,
  value,
  percent,
  color,
  status,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  percent: number;
  color: string;
  status: "excellent" | "good" | "warning";
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-md grid place-items-center text-white"
            style={{
              background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            }}
          >
            <Icon size={13} strokeWidth={2.2} />
          </div>
          <span className="text-sm font-semibold text-text">{label}</span>
        </div>
        <span className="num text-sm font-bold text-text">{value}</span>
      </div>
      <div className="h-2 bg-surface-3 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${percent}%`,
            background: `linear-gradient(90deg, ${color}, ${color}CC)`,
          }}
        />
      </div>
      <div className="flex items-center justify-between mt-1 text-[10px]">
        <span className="text-text-muted">{percent.toFixed(0)}% sử dụng</span>
        <span
          className={cn(
            "font-bold uppercase tracking-wider",
            status === "excellent" ? "text-success" :
            status === "good" ? "text-info" : "text-warning"
          )}
        >
          {status === "excellent" ? "✓ Tuyệt vời" : status === "good" ? "✓ Tốt" : "⚠ Chú ý"}
        </span>
      </div>
    </div>
  );
}
