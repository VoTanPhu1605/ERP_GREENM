"use client";

import { useState, useMemo } from "react";
import {
  Settings,
  Plus,
  Search,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Activity,
  Wrench,
  Gauge,
  ClipboardCheck,
  Truck,
  User,
  Building2,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  OPS_MAINTENANCE,
  type MaintenanceRecord,
  type MaintType,
  type MaintStatus,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

const TYPE_CONFIG: Record<
  MaintType,
  { label: string; icon: LucideIcon; color: string }
> = {
  preventive: { label: "Định kỳ", icon: Calendar, color: "#16A34A" },
  corrective: { label: "Sửa chữa", icon: Wrench, color: "#DC2626" },
  calibration: { label: "Hiệu chuẩn", icon: Gauge, color: "#A855F7" },
  inspection: { label: "Kiểm định", icon: ClipboardCheck, color: "#0EA5E9" },
};

const STATUS_CONFIG: Record<
  MaintStatus,
  { label: string; color: string; icon: LucideIcon }
> = {
  scheduled: { label: "Đã lên lịch", color: "#F59E0B", icon: Calendar },
  "in-progress": { label: "Đang làm", color: "#0EA5E9", icon: Activity },
  completed: { label: "Hoàn thành", color: "#16A34A", icon: CheckCircle2 },
  overdue: { label: "Quá hạn", color: "#DC2626", icon: AlertTriangle },
};

export default function MaintenancePage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return OPS_MAINTENANCE.filter((m) => {
      if (statusFilter !== "all" && m.status !== statusFilter) return false;
      if (typeFilter !== "all" && m.type !== typeFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          m.code.toLowerCase().includes(q) ||
          m.assetName.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q) ||
          (m.vendor?.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [query, statusFilter, typeFilter]);

  const stats = {
    total: OPS_MAINTENANCE.length,
    scheduled: OPS_MAINTENANCE.filter((m) => m.status === "scheduled").length,
    inProgress: OPS_MAINTENANCE.filter((m) => m.status === "in-progress").length,
    overdue: OPS_MAINTENANCE.filter((m) => m.status === "overdue").length,
    totalCost: OPS_MAINTENANCE.reduce((s, m) => s + (m.cost ?? 0), 0),
  };

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Lịch bảo trì
          </h1>
          <p className="text-md text-text-muted mt-1">
            {OPS_MAINTENANCE.length} bản ghi · Chi phí tháng{" "}
            <span className="font-bold text-text num">
              {formatVND(stats.totalCost)}
            </span>{" "}
            · {stats.overdue > 0 && <span className="text-danger font-bold">{stats.overdue} quá hạn ⚠</span>}
          </p>
        </div>
        <Button>
          <Plus size={16} />
          Lên lịch bảo trì
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat icon={Calendar} label="Đã lên lịch" value={stats.scheduled} color="#F59E0B" />
        <Stat icon={Activity} label="Đang thực hiện" value={stats.inProgress} color="#0EA5E9" />
        <Stat icon={AlertTriangle} label="Quá hạn" value={stats.overdue} color="#DC2626" pulse={stats.overdue > 0} />
        <Stat icon={CheckCircle2} label="Hoàn thành" value={OPS_MAINTENANCE.filter((m) => m.status === "completed").length} color="#16A34A" />
      </div>

      {/* Filter */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Tìm theo mã, tài sản, mô tả..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <Select
            label="Trạng thái"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: "all", label: "Tất cả" },
              ...Object.entries(STATUS_CONFIG).map(([k, c]) => ({ value: k, label: c.label })),
            ]}
          />
          <Select
            label="Loại"
            value={typeFilter}
            onChange={setTypeFilter}
            options={[
              { value: "all", label: "Tất cả" },
              ...Object.entries(TYPE_CONFIG).map(([k, c]) => ({ value: k, label: c.label })),
            ]}
          />
        </div>
      </Card>

      {/* Timeline list */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <CardTitle>Lịch bảo trì</CardTitle>
          <span className="text-sm text-text-muted">{filtered.length}/{OPS_MAINTENANCE.length}</span>
        </CardHeader>
        <div className="relative pl-12 pr-5 py-4">
          {/* Timeline rail */}
          <div className="absolute left-[26px] top-4 bottom-4 w-px bg-gradient-to-b from-border via-border-strong to-border" />
          <div className="space-y-3">
            {filtered.map((m) => (
              <MaintRow key={m.id} maint={m} />
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

function MaintRow({ maint: m }: { maint: MaintenanceRecord }) {
  const type = TYPE_CONFIG[m.type];
  const status = STATUS_CONFIG[m.status];
  const TypeIcon = type.icon;
  const StatusIcon = status.icon;
  const AssetIcon = m.assetType === "vehicle" ? Truck : Wrench;

  return (
    <div className="relative">
      {/* Timeline dot */}
      <div className="absolute -left-[26px] top-3.5">
        <div
          className={cn(
            "relative w-4 h-4 rounded-full border-2 border-surface",
            m.status === "overdue" && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${status.color}, ${status.color}CC)`,
            boxShadow: `0 0 0 2px ${status.color}30`,
          }}
        />
      </div>

      <div className={cn(
        "rounded-xl border bg-surface overflow-hidden",
        m.status === "overdue" ? "border-danger/40 shadow-md" : "border-border"
      )}>
        <div className="p-4 flex items-start gap-3">
          <div
            className="w-11 h-11 rounded-xl grid place-items-center text-white flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${type.color}, ${type.color}CC)`,
              boxShadow: `0 4px 12px -3px ${type.color}55`,
            }}
          >
            <TypeIcon size={17} strokeWidth={2.3} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="text-[10px] mono font-bold text-text-muted">
                {m.code}
              </span>
              <span
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
                style={{ background: `${status.color}15`, color: status.color }}
              >
                <StatusIcon size={10} strokeWidth={2.6} />
                {status.label}
              </span>
              <span
                className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
                style={{ background: `${type.color}15`, color: type.color }}
              >
                {type.label}
              </span>
              {m.assetType === "vehicle" ? (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-info-bg text-info">
                  <Truck size={10} />
                  Xe
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-warning-bg text-warning">
                  <Wrench size={10} />
                  Thiết bị
                </span>
              )}
            </div>

            <h3 className="text-md font-bold text-text leading-tight">
              {m.assetName}
            </h3>
            <p className="text-sm text-text-secondary mt-1 line-clamp-2 leading-snug">
              {m.description}
            </p>

            <div className="text-[11px] text-text-muted mt-2 flex items-center gap-3 flex-wrap">
              <span className="inline-flex items-center gap-1">
                <Calendar size={11} />
                Lịch:{" "}
                <span className="font-bold text-text">
                  {m.scheduledDate.split("-").reverse().join("/")}
                </span>
              </span>
              {m.completedDate && (
                <span className="inline-flex items-center gap-1 text-success">
                  <CheckCircle2 size={11} />
                  Xong:{" "}
                  <span className="font-bold">
                    {m.completedDate.split("-").reverse().join("/")}
                  </span>
                </span>
              )}
              {m.performedBy && (
                <span className="inline-flex items-center gap-1">
                  <User size={11} />
                  {m.performedBy}
                </span>
              )}
              {m.vendor && (
                <span className="inline-flex items-center gap-1">
                  <Building2 size={11} />
                  {m.vendor}
                </span>
              )}
              {m.hoursTaken && (
                <span className="inline-flex items-center gap-1">
                  <Clock size={11} />
                  {m.hoursTaken}h
                </span>
              )}
            </div>

            {m.partsReplaced && m.partsReplaced.length > 0 && (
              <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
                  Phụ tùng:
                </span>
                {m.partsReplaced.map((p, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-primary-50 text-primary-700"
                  >
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>

          {m.cost && (
            <div className="flex-shrink-0 text-right">
              <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
                Chi phí
              </div>
              <div className="num text-md font-bold text-text mt-0.5">
                {formatVND(m.cost)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  color,
  pulse,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  color: string;
  pulse?: boolean;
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
        className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-15"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-3">
        <div
          className={cn(
            "w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0",
            pulse && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 12px -3px ${color}55`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
            {label}
          </div>
          <div className="num text-2xl font-bold leading-none mt-1" style={{ color }}>
            {value}
          </div>
        </div>
      </div>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
        {label}
      </span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 pl-3 pr-8 rounded-lg bg-surface-2 border border-border text-xs font-bold text-text focus:outline-none focus:border-primary-500 appearance-none cursor-pointer"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
      </div>
    </div>
  );
}
