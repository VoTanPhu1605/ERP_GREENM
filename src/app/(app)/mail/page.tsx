"use client";

import {
  Mail,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Sparkles,
  Inbox,
  Send,
  Calendar,
  Activity,
  Zap,
  Lock,
  Cloud,
  Settings,
  ArrowRight,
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
} from "recharts";
import {
  MAIL_ACCOUNT,
  MAIL_KPIS,
  MAIL_INBOX,
  MAIL_EXTRACTED_TASKS,
  MAIL_ACTIVITY_TREND,
  MAIL_AI_RULES,
} from "@/lib/mock-data";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function MailOverviewPage() {
  const pending = MAIL_EXTRACTED_TASKS.filter((t) => t.status === "pending");
  const recentEmails = MAIL_INBOX.slice(0, 5);
  const lastSyncMin = Math.round(
    (Date.now() - new Date(MAIL_ACCOUNT.lastSyncAt).getTime()) / 60000
  );

  return (
    <div>
      {/* M365 connection banner */}
      <div className="relative mb-6 rounded-2xl overflow-hidden">
        <div
          className="relative p-6"
          style={{
            background:
              "linear-gradient(135deg, #003B7A 0%, #0078D4 50%, #50E6FF 100%)",
          }}
        >
          <span
            aria-hidden
            className="absolute -top-10 -right-10 w-72 h-72 rounded-full blur-3xl opacity-25"
            style={{ background: "#50E6FF" }}
          />

          <div className="relative flex items-start justify-between gap-4 flex-wrap text-white">
            <div className="flex items-start gap-4 flex-1 min-w-0">
              {/* M365 logo */}
              <div
                className="w-16 h-16 rounded-2xl bg-white grid place-items-center flex-shrink-0 shadow-lg"
                style={{ boxShadow: "0 8px 24px -6px rgba(0,0,0,0.3)" }}
              >
                <M365Logo />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] bg-white/15 backdrop-blur">
                    <Cloud size={10} strokeWidth={2.5} />
                    MICROSOFT 365
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-success-bg/30 text-success-200 border border-success-300/40">
                    <CheckCircle2 size={10} strokeWidth={2.5} />
                    Đã kết nối
                  </span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight">
                  {MAIL_ACCOUNT.displayName}
                </h1>
                <p className="text-sm text-white/85 mt-1 mono">
                  {MAIL_ACCOUNT.email}
                </p>
                <p className="text-xs text-white/70 mt-2">
                  Tenant:{" "}
                  <span className="mono font-bold">
                    {MAIL_ACCOUNT.tenantId}
                  </span>{" "}
                  · Đồng bộ từ{" "}
                  {MAIL_ACCOUNT.syncSince.split("-").reverse().join("/")} ·{" "}
                  {MAIL_ACCOUNT.diskUsageMb} MB
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                className="bg-white/10 text-white hover:bg-white/20 border border-white/15"
              >
                <RefreshCw size={16} />
                Sync ngay
              </Button>
              <Button className="bg-white text-[#0078D4] hover:bg-white/95 shadow-md">
                <Settings size={16} />
                Cài đặt
              </Button>
            </div>
          </div>

          {/* Sync stats */}
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
            <SyncStat
              label="Tổng email"
              value={MAIL_ACCOUNT.totalEmails.toLocaleString("vi-VN")}
              hint={`${MAIL_ACCOUNT.inboxCount} trong hộp thư đến`}
            />
            <SyncStat
              label="Chưa đọc"
              value={MAIL_ACCOUNT.unreadCount}
              hint={`${MAIL_KPIS.emailsToday} email hôm nay`}
              alert
            />
            <SyncStat
              label="Sync gần nhất"
              value={`${lastSyncMin}p trước`}
              hint={`Mỗi ${MAIL_ACCOUNT.syncIntervalMin} phút · ${MAIL_KPIS.syncLatencyMs}ms`}
            />
            <SyncStat
              label="Quyền OAuth"
              value={`${MAIL_ACCOUNT.scopes.length} scope`}
              hint="Mail.Read · Calendars.RW · ..."
            />
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          icon={Inbox}
          label="Email chưa đọc"
          value={MAIL_KPIS.unreadInbox.toString()}
          delta={`${MAIL_KPIS.emailsToday} hôm nay`}
          color="#0EA5E9"
          alert={MAIL_KPIS.unreadInbox > 10}
        />
        <KpiCard
          icon={Sparkles}
          label="AI bóc tách"
          value={MAIL_KPIS.extractedTasksPending.toString()}
          delta={`/${MAIL_KPIS.extractedTasksTotal} tổng cộng`}
          color="#A855F7"
          alert={MAIL_KPIS.extractedTasksPending > 0}
        />
        <KpiCard
          icon={Zap}
          label="AI accuracy"
          value={`${MAIL_KPIS.aiAccuracyAvg}%`}
          delta={`${MAIL_KPIS.activeRules}/${MAIL_AI_RULES.length} rules`}
          color="#16A34A"
        />
        <KpiCard
          icon={Activity}
          label="Rule triggered 30d"
          value={MAIL_KPIS.ruleTriggers30d.toString()}
          delta="email xử lý tự động"
          color="#F59E0B"
        />
      </div>

      {/* Activity chart + AI rules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card variant="luxury" className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Hoạt động mail 14 ngày</CardTitle>
              <p className="text-sm text-text-muted mt-0.5">
                Email nhận · Email gửi · AI bóc tách thành công
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <Legend2 color="#0EA5E9" label="Nhận" />
              <Legend2 color="#16A34A" label="Gửi" />
              <Legend2 color="#A855F7" label="AI extract" />
            </div>
          </CardHeader>
          <div className="p-5 pt-0">
            <ResponsiveContainer width="100%" height={260}>
              <ComposedChart
                data={MAIL_ACTIVITY_TREND}
                margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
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
                  cursor={{ fill: "var(--color-surface-2)" }}
                  content={<ChartTooltip />}
                />
                <Bar dataKey="received" fill="#0EA5E9" radius={[3, 3, 0, 0]} barSize={12} />
                <Bar dataKey="sent" fill="#16A34A" radius={[3, 3, 0, 0]} barSize={12} />
                <Line
                  type="monotone"
                  dataKey="extracted"
                  stroke="#A855F7"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#A855F7", stroke: "#fff", strokeWidth: 2 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles size={17} className="text-purple-500" />
              <CardTitle>AI Rules</CardTitle>
            </div>
            <a
              href="/mail/settings"
              className="text-xs font-bold text-primary-700 hover:underline"
            >
              Quản lý →
            </a>
          </CardHeader>
          <div className="divide-y divide-border max-h-[300px] overflow-y-auto">
            {MAIL_AI_RULES.slice(0, 5).map((r) => (
              <div key={r.id} className="px-4 py-3">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full flex-shrink-0",
                      r.enabled ? "bg-success animate-pulse" : "bg-text-muted"
                    )}
                  />
                  <span className="text-sm font-bold text-text truncate">
                    {r.name}
                  </span>
                </div>
                <div className="text-[11px] text-text-muted line-clamp-1">
                  {r.action}
                </div>
                <div className="flex items-center gap-3 mt-1 text-[10px]">
                  <span className="text-text-muted">
                    <span className="font-bold text-text num">{r.triggeredCount30d}</span>{" "}
                    lần kích hoạt
                  </span>
                  <span className="text-text-muted">·</span>
                  <span className="font-bold" style={{ color: r.confidence >= 90 ? "#16A34A" : "#F59E0B" }}>
                    {r.confidence}% accuracy
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent emails + Pending extracted tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Mail size={17} className="text-info" />
              <CardTitle>Email gần đây</CardTitle>
            </div>
            <a href="/mail/inbox" className="text-xs font-bold text-primary-700 hover:underline">
              Xem hộp thư →
            </a>
          </CardHeader>
          <div className="divide-y divide-border max-h-[420px] overflow-y-auto">
            {recentEmails.map((m) => (
              <div key={m.id} className="px-5 py-3 hover:bg-surface-2/40">
                <div className="flex items-start gap-2 mb-1">
                  <div
                    className={cn(
                      "w-2 h-2 rounded-full flex-shrink-0 mt-1.5",
                      m.status === "unread" ? "bg-info" : "bg-transparent"
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "text-sm truncate",
                          m.status === "unread" ? "font-bold text-text" : "font-semibold text-text-secondary"
                        )}
                      >
                        {m.from.name}
                      </span>
                      {m.hasExtractedTask && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#A855F7]/15 text-[#A855F7]">
                          <Sparkles size={9} />
                          AI
                        </span>
                      )}
                      {m.importance === "high" && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-danger-bg text-danger">
                          ! Quan trọng
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-text font-semibold mt-0.5 line-clamp-1">
                      {m.subject}
                    </div>
                    <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
                      {m.preview}
                    </div>
                  </div>
                  <span className="text-[10px] text-text-muted whitespace-nowrap">
                    {formatRelative(m.receivedAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="luxury" className="overflow-hidden">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles size={17} className="text-purple-500" />
              <CardTitle>AI đã bóc tách — chờ duyệt</CardTitle>
            </div>
            <a href="/mail/auto-tasks" className="text-xs font-bold text-primary-700 hover:underline">
              Xem tất cả →
            </a>
          </CardHeader>
          <div className="divide-y divide-border max-h-[420px] overflow-y-auto">
            {pending.length === 0 ? (
              <div className="p-6 text-center text-sm text-text-muted">
                Không có task nào chờ duyệt
              </div>
            ) : (
              pending.map((t) => (
                <div key={t.id} className="px-5 py-3 hover:bg-surface-2/40">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-9 h-9 rounded-lg grid place-items-center text-white flex-shrink-0"
                      style={{
                        background: "linear-gradient(135deg, #A855F7, #7E22CE)",
                      }}
                    >
                      <Calendar size={14} strokeWidth={2.3} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#A855F7]/15 text-[#A855F7]">
                          {t.taskType === "meeting"
                            ? "Họp"
                            : t.taskType === "call"
                              ? "Gọi"
                              : t.taskType === "deadline"
                                ? "Deadline"
                                : t.taskType === "site-visit"
                                  ? "Khảo sát"
                                  : "Việc"}
                        </span>
                        <span className="text-[10px] font-bold text-success">
                          {t.aiConfidence}%
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-text leading-tight">
                        {t.title}
                      </h4>
                      <div className="text-[11px] text-text-muted mt-0.5">
                        {t.dueDate.split("-").reverse().slice(0, 2).join("/")}
                        {t.dueTime && ` · ${t.dueTime}`}
                        {t.location && ` · ${t.location}`}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 flex-shrink-0">
                      <button className="px-2 h-6 rounded text-[10px] font-bold text-white bg-success shadow-sm hover:bg-success/90">
                        Duyệt
                      </button>
                      <button className="px-2 h-6 rounded text-[10px] font-bold text-text-secondary bg-surface-2 hover:bg-surface-3">
                        Bỏ qua
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

function M365Logo() {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32">
      <rect x="2" y="2" width="13" height="13" fill="#F25022" />
      <rect x="17" y="2" width="13" height="13" fill="#7FBA00" />
      <rect x="2" y="17" width="13" height="13" fill="#00A4EF" />
      <rect x="17" y="17" width="13" height="13" fill="#FFB900" />
    </svg>
  );
}

function SyncStat({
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
      {hint && <div className="text-[10px] text-white/60 mt-1 truncate">{hint}</div>}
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

function Legend2({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
      <span className="font-bold text-text-secondary">{label}</span>
    </span>
  );
}
