"use client";

import { useState, useMemo } from "react";
import {
  Plug,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  RefreshCw,
  XCircle,
  ArrowRight,
  Clock,
  Database,
  Map,
  History,
  ListOrdered,
  GitBranch,
  Power,
  Calendar,
  Users,
  Wallet,
  Building2,
  Activity,
  Search,
  Eye,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FASTWORK_ACCOUNT,
  FASTWORK_KPIS,
  FASTWORK_FIELD_MAPPINGS,
  FASTWORK_SYNC_LOGS,
  FASTWORK_MIGRATION_PLAN,
  FASTWORK_CONFLICTS,
  FASTWORK_SYNC_TREND,
  type FastWorkFieldMapping,
  type FastWorkSyncLog,
  type MigrationStep,
  type DataConflict,
} from "@/lib/mock-data";
import { ChartTooltip } from "@/components/charts/chart-tooltip";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { formatRelative, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

type Tab = "overview" | "mapping" | "history" | "plan" | "conflicts";

const MODULE_ICONS: Record<string, LucideIcon> = {
  employees: Users,
  attendance: Clock,
  leave: Calendar,
  payroll: Wallet,
  departments: Building2,
  all: GitBranch,
};

const MODULE_LABELS: Record<string, string> = {
  employees: "Nhân viên",
  attendance: "Chấm công",
  leave: "Đơn từ",
  payroll: "Lương",
  departments: "Phòng ban",
  all: "Tất cả",
};

const MAPPING_STATUS = {
  ok: { label: "Đã map", color: "#16A34A", icon: CheckCircle2 },
  warning: { label: "Cảnh báo", color: "#F59E0B", icon: AlertCircle },
  conflict: { label: "Xung đột", color: "#DC2626", icon: AlertTriangle },
  skipped: { label: "Bỏ qua", color: "#94A3B8", icon: XCircle },
};

const SYNC_STATUS = {
  success: { label: "Thành công", color: "#16A34A", icon: CheckCircle2 },
  partial: { label: "Một phần", color: "#F59E0B", icon: AlertCircle },
  failed: { label: "Thất bại", color: "#DC2626", icon: XCircle },
  "in-progress": { label: "Đang chạy", color: "#0EA5E9", icon: RefreshCw },
};

const STEP_STATUS = {
  completed: { label: "Hoàn thành", color: "#16A34A", icon: CheckCircle2 },
  "in-progress": { label: "Đang chạy", color: "#0EA5E9", icon: Activity },
  pending: { label: "Chờ", color: "#94A3B8", icon: Clock },
  blocked: { label: "Bị chặn", color: "#DC2626", icon: AlertTriangle },
};

const CONFLICT_STATUS = {
  open: { label: "Mở", color: "#DC2626" },
  "resolved-fw": { label: "Dùng FW", color: "#0EA5E9" },
  "resolved-erp": { label: "Dùng ERP", color: "#16A34A" },
  ignored: { label: "Bỏ qua", color: "#94A3B8" },
};

export default function HrIntegrationsPage() {
  const [tab, setTab] = useState<Tab>("overview");

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-white"
            style={{ background: "linear-gradient(135deg, #1E40AF, #3B82F6)" }}
          >
            <Plug size={10} strokeWidth={2.5} />
            FASTWORK INTEGRATION
          </span>
        </div>
        <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
          Tích hợp & Migration FastWork
        </h1>
        <p className="text-md text-text-muted mt-1">
          Đồng bộ chấm công, lương, đơn từ từ FastWork → ERP. Kế hoạch thay thế
          FastWork hoàn toàn vào cuối Q2.
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6 inline-flex items-center gap-1 p-1 bg-surface-2 rounded-xl border border-border overflow-x-auto">
        <TabButton icon={Database} label="Tổng quan" active={tab === "overview"} onClick={() => setTab("overview")} color="#0EA5E9" />
        <TabButton icon={Map} label="Field mapping" active={tab === "mapping"} onClick={() => setTab("mapping")} color="#A855F7" />
        <TabButton icon={History} label="Lịch sử sync" active={tab === "history"} onClick={() => setTab("history")} color="#F59E0B" />
        <TabButton icon={ListOrdered} label="Kế hoạch migration" active={tab === "plan"} onClick={() => setTab("plan")} color="#16A34A" />
        <TabButton icon={AlertTriangle} label="Xung đột dữ liệu" active={tab === "conflicts"} onClick={() => setTab("conflicts")} color="#DC2626" badge={FASTWORK_KPIS.openConflicts > 0 ? FASTWORK_KPIS.openConflicts : undefined} />
      </div>

      {tab === "overview" && <OverviewTab />}
      {tab === "mapping" && <MappingTab />}
      {tab === "history" && <HistoryTab />}
      {tab === "plan" && <PlanTab />}
      {tab === "conflicts" && <ConflictsTab />}
    </div>
  );
}

// ============ OVERVIEW TAB ============
function OverviewTab() {
  const lastSyncMin = Math.round(
    (Date.now() - new Date(FASTWORK_ACCOUNT.lastSyncAt).getTime()) / 60000
  );

  return (
    <div className="space-y-6">
      {/* Connection banner */}
      <Card variant="luxury" className="overflow-hidden">
        <div
          className="relative p-6"
          style={{
            background:
              "linear-gradient(135deg, #1E3A8A 0%, #1E40AF 50%, #3B82F6 100%)",
          }}
        >
          <span
            aria-hidden
            className="absolute -top-10 -right-10 w-64 h-64 rounded-full blur-3xl opacity-30"
            style={{ background: "#60A5FA" }}
          />

          <div className="relative flex items-start gap-4 flex-wrap text-white">
            <div
              className="w-16 h-16 rounded-2xl bg-white text-blue-700 grid place-items-center flex-shrink-0 shadow-lg font-bold text-lg"
              style={{ boxShadow: "0 8px 24px -6px rgba(0,0,0,0.3)" }}
            >
              FW
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h2 className="text-2xl font-bold">FastWork → Greenmark ERP</h2>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-success-bg/40 text-success-100 border border-success-300/40">
                  <CheckCircle2 size={11} />
                  Đã kết nối
                </span>
              </div>
              <p className="text-sm text-white/85 mono">
                {FASTWORK_ACCOUNT.apiEndpoint}
              </p>
              <p className="text-xs text-white/70 mt-2">
                Workspace:{" "}
                <span className="font-bold">{FASTWORK_ACCOUNT.workspaceName}</span>{" "}
                · Kết nối bởi{" "}
                <span className="font-bold">{FASTWORK_ACCOUNT.connectedBy}</span>{" "}
                ({FASTWORK_ACCOUNT.connectedAt.split("T")[0].split("-").reverse().join("/")})
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" className="bg-white/10 text-white hover:bg-white/20 border border-white/15">
                <RefreshCw size={14} />
                Sync ngay
              </Button>
              <Button className="bg-white text-blue-700 hover:bg-white/95">
                Cấu hình API
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
            <HeroStat
              label="Migration tiến độ"
              value={`${FASTWORK_KPIS.migrationProgress}%`}
              hint={`${FASTWORK_ACCOUNT.totalRecordsMigrated.toLocaleString("vi-VN")} / ${FASTWORK_ACCOUNT.totalRecordsInFastWork.toLocaleString("vi-VN")} records`}
            />
            <HeroStat
              label="Còn"
              value={`${FASTWORK_KPIS.daysRemaining} ngày`}
              hint={`Hoàn thành dự kiến ${FASTWORK_ACCOUNT.estimatedCompletionDate.split("-").reverse().join("/")}`}
            />
            <HeroStat
              label="Sync gần nhất"
              value={`${lastSyncMin}p`}
              hint={`Mỗi ${FASTWORK_ACCOUNT.syncIntervalMin}p · ${FASTWORK_KPIS.avgLatencyMs}ms`}
            />
            <HeroStat
              label="Xung đột dữ liệu"
              value={FASTWORK_KPIS.openConflicts}
              hint="cần resolve"
              alert={FASTWORK_KPIS.openConflicts > 0}
            />
          </div>

          {/* Migration progress bar */}
          <div className="relative mt-5">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-bold text-white/70 mb-1">
              <span>Tổng tiến độ Migration</span>
              <span className="num font-bold">
                {FASTWORK_KPIS.migrationProgress}% hoàn thành
              </span>
            </div>
            <div className="h-2 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-warning-300 to-success rounded-full"
                style={{ width: `${FASTWORK_KPIS.migrationProgress}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          icon={Map}
          label="Field mappings"
          value={`${FASTWORK_KPIS.okMappings}/${FASTWORK_KPIS.totalMappings}`}
          delta={`${FASTWORK_KPIS.warningMappings} cảnh báo`}
          color="#A855F7"
        />
        <KpiCard
          icon={Activity}
          label="Sync 24h qua"
          value={FASTWORK_KPIS.syncs24h.toString()}
          delta={`${FASTWORK_KPIS.recordsSyncedToday} records hôm nay`}
          color="#0EA5E9"
        />
        <KpiCard
          icon={AlertTriangle}
          label="Conflict mở"
          value={FASTWORK_KPIS.openConflicts.toString()}
          delta="cần resolve"
          color="#DC2626"
          alert={FASTWORK_KPIS.openConflicts > 0}
        />
        <KpiCard
          icon={Zap}
          label="Avg latency"
          value={`${FASTWORK_KPIS.avgLatencyMs}ms`}
          delta="API FW response"
          color="#F59E0B"
        />
      </div>

      {/* Activity chart */}
      <Card variant="luxury">
        <CardHeader>
          <div>
            <CardTitle>Hoạt động đồng bộ 14 ngày</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Records succeed / fail / skipped mỗi ngày
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <Legend2 color="#16A34A" label="Succeeded" />
            <Legend2 color="#DC2626" label="Failed" />
            <Legend2 color="#94A3B8" label="Skipped" />
          </div>
        </CardHeader>
        <div className="p-5 pt-0">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={FASTWORK_SYNC_TREND}
              margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="day" stroke="var(--color-text-muted)" fontSize={10} tickLine={false} axisLine={false} dy={6} interval={1} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} tickLine={false} axisLine={false} width={40} tickFormatter={(v) => v > 999 ? `${(v / 1000).toFixed(0)}k` : v} />
              <Tooltip cursor={{ fill: "var(--color-surface-2)" }} content={<ChartTooltip />} />
              <Bar dataKey="succeeded" stackId="a" fill="#16A34A" />
              <Bar dataKey="failed" stackId="a" fill="#DC2626" />
              <Bar dataKey="skipped" stackId="a" fill="#94A3B8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

// ============ MAPPING TAB ============
function MappingTab() {
  const [moduleFilter, setModuleFilter] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return FASTWORK_FIELD_MAPPINGS.filter((m) => {
      if (moduleFilter !== "all" && m.module !== moduleFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          m.fwField.toLowerCase().includes(q) ||
          m.fwLabel.toLowerCase().includes(q) ||
          m.erpField.toLowerCase().includes(q) ||
          m.erpLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [moduleFilter, query]);

  const moduleStats = ["employees", "attendance", "leave", "payroll", "departments"].map((mod) => ({
    mod,
    label: MODULE_LABELS[mod],
    count: FASTWORK_FIELD_MAPPINGS.filter((m) => m.module === mod).length,
    icon: MODULE_ICONS[mod],
  }));

  return (
    <div className="space-y-6">
      {/* Stats per module */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {moduleStats.map((m) => {
          const Icon = m.icon;
          const isActive = moduleFilter === m.mod;
          return (
            <button
              key={m.mod}
              onClick={() => setModuleFilter(isActive ? "all" : m.mod)}
              className={cn(
                "rounded-xl border p-3 transition-all text-left",
                isActive
                  ? "border-primary-500 shadow-md bg-primary-50/30"
                  : "border-border bg-surface hover:-translate-y-0.5"
              )}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-lg grid place-items-center text-white"
                  style={{ background: "linear-gradient(135deg, #A855F7, #7E22CE)" }}
                >
                  <Icon size={15} strokeWidth={2.3} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
                    {m.label}
                  </div>
                  <div className="num text-xl font-bold text-text leading-none mt-0.5">
                    {m.count}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <Card variant="luxury">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[260px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Tìm field theo tên FW hoặc ERP..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <Button variant="ghost">
            <Plug size={14} />
            Thêm mapping
          </Button>
        </div>
      </Card>

      {/* Mappings grid */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <CardTitle>Field mappings · FastWork → ERP</CardTitle>
          <span className="text-sm text-text-muted">
            {filtered.length}/{FASTWORK_FIELD_MAPPINGS.length}
          </span>
        </CardHeader>
        <div className="divide-y divide-border">
          {filtered.map((m) => (
            <MappingRow key={m.id} mapping={m} />
          ))}
        </div>
      </Card>
    </div>
  );
}

function MappingRow({ mapping: m }: { mapping: FastWorkFieldMapping }) {
  const status = MAPPING_STATUS[m.status];
  const StatusIcon = status.icon;

  return (
    <div className="px-5 py-3 hover:bg-surface-2/40">
      <div className="flex items-start gap-3 flex-wrap">
        {/* Status icon */}
        <div
          className="w-8 h-8 rounded-lg grid place-items-center flex-shrink-0"
          style={{ background: `${status.color}15`, color: status.color }}
        >
          <StatusIcon size={14} strokeWidth={2.3} />
        </div>

        {/* FW field */}
        <div className="flex-1 min-w-[200px]">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700">
              FastWork
            </span>
            <span className="text-[10px] mono font-bold text-text-muted">
              {m.fwField}
            </span>
            <span className="text-[9px] text-text-muted">
              ({m.fwType})
            </span>
          </div>
          <div className="text-sm font-bold text-text leading-tight">
            {m.fwLabel}
          </div>
        </div>

        <div className="flex items-center text-text-muted">
          <ArrowRight size={14} />
        </div>

        {/* ERP field */}
        <div className="flex-1 min-w-[200px]">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-success-bg text-success">
              ERP
            </span>
            <span className="text-[10px] mono font-bold text-text-muted">
              {m.erpField}
            </span>
            {m.erpType !== "—" && (
              <span className="text-[9px] text-text-muted">({m.erpType})</span>
            )}
          </div>
          <div className="text-sm font-bold text-text leading-tight">
            {m.erpLabel}
          </div>
        </div>

        {/* Status badge */}
        <span
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold whitespace-nowrap"
          style={{ background: `${status.color}15`, color: status.color }}
        >
          {status.label}
        </span>
      </div>

      {(m.transformation || m.sampleValue || m.note) && (
        <div className="mt-2 ml-11 pl-3 border-l-2 border-border space-y-1">
          {m.transformation && (
            <div className="text-[11px] text-text-secondary">
              <span className="font-bold text-text-muted uppercase tracking-wider">
                Transform:
              </span>{" "}
              <span className="mono">{m.transformation}</span>
            </div>
          )}
          {m.sampleValue && (
            <div className="text-[11px] text-text-secondary">
              <span className="font-bold text-text-muted uppercase tracking-wider">
                Mẫu:
              </span>{" "}
              <span className="mono font-bold text-text">{m.sampleValue}</span>
            </div>
          )}
          {m.note && (
            <div
              className="text-[11px] leading-snug"
              style={{ color: status.color }}
            >
              <span className="font-bold uppercase tracking-wider">Ghi chú:</span>{" "}
              {m.note}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============ HISTORY TAB ============
function HistoryTab() {
  return (
    <Card variant="luxury" className="overflow-hidden">
      <CardHeader>
        <div>
          <CardTitle>Lịch sử đồng bộ</CardTitle>
          <p className="text-sm text-text-muted mt-0.5">
            {FASTWORK_SYNC_LOGS.length} lần sync gần nhất
          </p>
        </div>
      </CardHeader>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-bg-subtle">
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-4 py-2.5">Thời điểm</th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">Module</th>
              <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">Loại</th>
              <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">Records</th>
              <th className="text-right text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">Thời gian</th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">Trigger</th>
              <th className="text-center text-[10px] font-bold uppercase tracking-wider text-text-muted px-3 py-2.5">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {FASTWORK_SYNC_LOGS.map((l) => (
              <SyncLogRow key={l.id} log={l} />
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function SyncLogRow({ log: l }: { log: FastWorkSyncLog }) {
  const status = SYNC_STATUS[l.status];
  const StatusIcon = status.icon;

  return (
    <>
      <tr className="border-b border-border hover:bg-surface-2/40">
        <td className="px-4 py-3 text-xs">
          <div className="font-bold text-text num">
            {l.startedAt.split("T")[1].slice(0, 5)}
          </div>
          <div className="text-[10px] text-text-muted">
            {l.startedAt.split("T")[0].split("-").reverse().slice(0, 2).join("/")}
          </div>
        </td>
        <td className="px-3 py-3 text-sm font-bold text-text">{l.module}</td>
        <td className="px-3 py-3 text-center">
          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-2 text-text-secondary">
            {l.type === "full-import" ? "Full" : l.type === "incremental" ? "Incremental" : "Manual"}
          </span>
        </td>
        <td className="px-3 py-3 text-right">
          <div className="text-sm font-bold text-text num">
            {l.recordsTotal}
          </div>
          <div className="text-[10px]">
            <span className="text-success">✓{l.recordsSucceeded}</span>
            {l.recordsFailed > 0 && <span className="text-danger ml-1">✗{l.recordsFailed}</span>}
            {l.recordsSkipped > 0 && <span className="text-text-muted ml-1">−{l.recordsSkipped}</span>}
          </div>
        </td>
        <td className="px-3 py-3 text-right num text-sm text-text-secondary">
          {l.durationSec < 60 ? `${l.durationSec}s` : `${Math.floor(l.durationSec / 60)}p${l.durationSec % 60}s`}
        </td>
        <td className="px-3 py-3 text-xs text-text-secondary">{l.triggeredBy}</td>
        <td className="px-3 py-3 text-center">
          <span
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
            style={{ background: `${status.color}15`, color: status.color }}
          >
            <StatusIcon size={10} strokeWidth={2.5} />
            {status.label}
          </span>
        </td>
      </tr>
      {l.errorMessage && (
        <tr className="border-b border-border bg-danger-bg/20">
          <td colSpan={7} className="px-4 py-2 text-[11px] text-danger">
            <AlertCircle size={11} className="inline mr-1" />
            <span className="font-bold">Error:</span> {l.errorMessage}
          </td>
        </tr>
      )}
    </>
  );
}

// ============ PLAN TAB ============
function PlanTab() {
  return (
    <Card variant="luxury" className="overflow-hidden">
      <CardHeader>
        <div>
          <CardTitle>Kế hoạch chuyển đổi (Migration Roadmap)</CardTitle>
          <p className="text-sm text-text-muted mt-0.5">
            8 bước · Bắt đầu 15/04/2026 · Dự kiến hoàn thành 30/06/2026
          </p>
        </div>
      </CardHeader>
      <div className="p-5 relative">
        {/* Timeline rail */}
        <div className="absolute left-[44px] top-8 bottom-8 w-px bg-gradient-to-b from-border via-border-strong to-border" />

        <div className="space-y-4">
          {FASTWORK_MIGRATION_PLAN.map((step) => (
            <PlanStep key={step.id} step={step} />
          ))}
        </div>
      </div>
    </Card>
  );
}

function PlanStep({ step }: { step: MigrationStep }) {
  const status = STEP_STATUS[step.status];
  const StatusIcon = status.icon;
  const ModuleIcon = MODULE_ICONS[step.module] ?? GitBranch;

  return (
    <div className="relative pl-16">
      {/* Step number circle */}
      <div className="absolute left-0 top-0">
        <div
          className={cn(
            "relative w-10 h-10 rounded-full border-4 border-surface grid place-items-center font-bold text-white text-sm shadow-md",
            step.status === "in-progress" && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${status.color}, ${status.color}DD)`,
          }}
        >
          {step.order}
        </div>
      </div>

      {/* Card */}
      <div
        className={cn(
          "rounded-xl border bg-surface overflow-hidden",
          step.status === "in-progress" ? "border-info/30 shadow-md" : "border-border"
        )}
      >
        <div className="p-4">
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-lg grid place-items-center text-white flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${status.color}, ${status.color}CC)`,
              }}
            >
              <ModuleIcon size={15} strokeWidth={2.3} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3 className="text-md font-bold text-text leading-tight">
                  {step.name}
                </h3>
                <span
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
                  style={{ background: `${status.color}15`, color: status.color }}
                >
                  <StatusIcon size={11} strokeWidth={2.5} />
                  {status.label}
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-2 text-text-secondary">
                  {MODULE_LABELS[step.module]}
                </span>
                <span className="text-[10px] text-text-muted ml-auto">
                  ~{step.estimatedDays} ngày
                </span>
              </div>
              <p className="text-sm text-text-secondary leading-snug">
                {step.description}
              </p>

              {/* Progress */}
              {step.recordsTotal > 1 && (
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className="text-text-muted">
                      <span className="font-bold text-text num">
                        {step.recordsDone.toLocaleString("vi-VN")}
                      </span>{" "}
                      / {step.recordsTotal.toLocaleString("vi-VN")} records
                    </span>
                    <span className="font-bold num" style={{ color: status.color }}>
                      {step.progress}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${step.progress}%`,
                        background: `linear-gradient(90deg, ${status.color}, ${status.color}CC)`,
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Dates */}
              <div className="flex items-center gap-3 mt-2 text-[10px] text-text-muted">
                {step.startedAt && (
                  <span>
                    Bắt đầu:{" "}
                    <span className="font-bold text-text">
                      {step.startedAt.split("-").reverse().join("/")}
                    </span>
                  </span>
                )}
                {step.completedAt && (
                  <span className="text-success">
                    ✓ Xong:{" "}
                    <span className="font-bold">
                      {step.completedAt.split("-").reverse().join("/")}
                    </span>
                  </span>
                )}
              </div>

              {/* Blockers */}
              {step.blockers && step.blockers.length > 0 && (
                <div className="mt-3 p-2 rounded-lg bg-warning-bg/50 border border-warning/30">
                  <div className="text-[10px] uppercase tracking-wider font-bold text-warning mb-0.5">
                    ⚠ Cần xử lý
                  </div>
                  <ul className="text-[11px] text-text-secondary space-y-0.5">
                    {step.blockers.map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ CONFLICTS TAB ============
function ConflictsTab() {
  return (
    <Card variant="luxury" className="overflow-hidden">
      <CardHeader>
        <div>
          <CardTitle>Xung đột dữ liệu</CardTitle>
          <p className="text-sm text-text-muted mt-0.5">
            Trường hợp dữ liệu FastWork và ERP khác nhau — cần quyết định dùng giá trị nào
          </p>
        </div>
      </CardHeader>
      <div className="divide-y divide-border">
        {FASTWORK_CONFLICTS.map((c) => (
          <ConflictRow key={c.id} conflict={c} />
        ))}
      </div>
    </Card>
  );
}

function ConflictRow({ conflict: c }: { conflict: DataConflict }) {
  const status = CONFLICT_STATUS[c.status];
  const isOpen = c.status === "open";

  return (
    <div
      className={cn(
        "px-5 py-4",
        isOpen ? "bg-warning-bg/10 hover:bg-warning-bg/20" : "hover:bg-surface-2/40"
      )}
    >
      <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-surface-2 text-text-secondary">
            {c.module}
          </span>
          <span className="text-sm font-bold text-text">{c.recordName}</span>
          <span className="text-[10px] mono text-text-muted">({c.recordId})</span>
        </div>
        <span
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
          style={{ background: `${status.color}15`, color: status.color }}
        >
          {status.label}
        </span>
      </div>

      <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted mb-2">
        Field: <span className="mono text-text">{c.field}</span>
      </div>

      {/* Side by side comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div
          className={cn(
            "rounded-lg border p-3",
            c.status === "resolved-fw" ? "border-blue-500 bg-blue-50/30" : "border-border"
          )}
        >
          <div className="flex items-center gap-1.5 mb-1">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700">
              FastWork
            </span>
            {c.status === "resolved-fw" && (
              <span className="text-[10px] font-bold text-blue-700">✓ Đã chọn</span>
            )}
          </div>
          <div className="text-sm font-bold text-text mono">
            {c.fwValue || "(trống)"}
          </div>
        </div>
        <div
          className={cn(
            "rounded-lg border p-3",
            c.status === "resolved-erp" ? "border-success bg-success-bg/30" : "border-border"
          )}
        >
          <div className="flex items-center gap-1.5 mb-1">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-success-bg text-success">
              ERP
            </span>
            {c.status === "resolved-erp" && (
              <span className="text-[10px] font-bold text-success">✓ Đã chọn</span>
            )}
          </div>
          <div className="text-sm font-bold text-text mono">
            {c.erpValue || "(trống)"}
          </div>
        </div>
      </div>

      {c.resolution && (
        <div className="text-[11px] text-text-muted mt-2">
          <span className="font-bold uppercase tracking-wider">Quyết định:</span>{" "}
          {c.resolution}
        </div>
      )}

      {isOpen && (
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
          <Button variant="ghost" className="text-blue-700 hover:bg-blue-50 flex-1">
            Dùng giá trị FastWork
          </Button>
          <Button variant="ghost" className="text-success hover:bg-success-bg flex-1">
            Dùng giá trị ERP
          </Button>
          <Button variant="ghost" className="flex-1">
            Bỏ qua
          </Button>
        </div>
      )}
    </div>
  );
}

// ============ Shared components ============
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
        <span aria-hidden className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-warning-300 animate-pulse" />
      )}
      <div className="text-[10px] uppercase tracking-wider font-bold text-white/70">{label}</div>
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
      className="relative overflow-hidden rounded-xl border border-border p-4 luxury-edge"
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
          <div className="num text-2xl font-bold leading-none mt-1" style={{ color }}>
            {value}
          </div>
          <div className="text-[10px] text-text-muted mt-0.5">{delta}</div>
        </div>
      </div>
    </div>
  );
}

function TabButton({
  icon: Icon,
  label,
  active,
  onClick,
  color,
  badge,
}: {
  icon: LucideIcon;
  label: string;
  active: boolean;
  onClick: () => void;
  color: string;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 px-4 h-10 rounded-lg text-sm font-bold transition-all whitespace-nowrap"
      )}
      style={
        active
          ? {
              background: `linear-gradient(135deg, ${color}, ${color}DD)`,
              color: "white",
              boxShadow: `0 4px 12px -2px ${color}55`,
            }
          : { color: "var(--color-text-secondary)" }
      }
    >
      <Icon size={15} strokeWidth={2.3} />
      {label}
      {badge && (
        <span
          className={cn(
            "inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold",
            active ? "bg-white/25" : "bg-danger text-white"
          )}
        >
          {badge}
        </span>
      )}
    </button>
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
