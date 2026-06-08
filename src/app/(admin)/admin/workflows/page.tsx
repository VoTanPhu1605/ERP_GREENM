"use client";

import { useState, useMemo } from "react";
import {
  Workflow,
  Plus,
  Search,
  Edit,
  Eye,
  Play,
  Pause,
  CheckCircle2,
  Clock,
  Activity,
  TrendingUp,
  FileText,
  PauseCircle,
  PlayCircle,
  Archive,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ADMIN_WORKFLOWS,
  ADMIN_MODULE_CONFIGS,
  type AdminWorkflow,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STATUS_CONFIG = {
  active: { label: "Đang chạy", color: "#16A34A", icon: PlayCircle },
  draft: { label: "Bản nháp", color: "#F59E0B", icon: PauseCircle },
  archived: { label: "Lưu trữ", color: "#94A3B8", icon: Archive },
};

export default function AdminWorkflowsPage() {
  const [query, setQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return ADMIN_WORKFLOWS.filter((w) => {
      if (moduleFilter !== "all" && w.moduleId !== moduleFilter) return false;
      if (statusFilter !== "all" && w.status !== statusFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          w.name.toLowerCase().includes(q) ||
          w.code.toLowerCase().includes(q) ||
          w.owner.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, moduleFilter, statusFilter]);

  const stats = useMemo(() => {
    const active = ADMIN_WORKFLOWS.filter((w) => w.status === "active");
    const totalRuns = active.reduce((s, w) => s + w.runs30d, 0);
    const avgSuccess = active.length
      ? Math.round(
          active.reduce((s, w) => s + w.successRate, 0) / active.length
        )
      : 0;
    return {
      total: ADMIN_WORKFLOWS.length,
      active: active.length,
      totalRuns,
      avgSuccess,
    };
  }, []);

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Quy trình & Workflow
          </h1>
          <p className="text-md text-text-muted mt-1">
            Quản lý {ADMIN_WORKFLOWS.length} quy trình nghiệp vụ — quy trình BPM
            tự động hóa, cấu hình các bước duyệt và rẽ nhánh.
          </p>
        </div>
        <Button>
          <Plus size={16} />
          Tạo quy trình mới
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat
          icon={Workflow}
          label="Tổng quy trình"
          value={stats.total}
          color="#A855F7"
        />
        <Stat
          icon={PlayCircle}
          label="Đang chạy"
          value={stats.active}
          color="#16A34A"
        />
        <Stat
          icon={Activity}
          label="Lượt chạy 30d"
          value={stats.totalRuns}
          color="#0EA5E9"
        />
        <Stat
          icon={TrendingUp}
          label="Tỷ lệ thành công TB"
          value={`${stats.avgSuccess}%`}
          color="#F59E0B"
        />
      </div>

      {/* Filter bar */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[260px]">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Tìm quy trình theo tên, mã, owner..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              Module
            </span>
            <FilterPill
              active={moduleFilter === "all"}
              onClick={() => setModuleFilter("all")}
              label="Tất cả"
            />
            {ADMIN_MODULE_CONFIGS.map((m) => (
              <FilterPill
                key={m.moduleId}
                active={moduleFilter === m.moduleId}
                onClick={() => setModuleFilter(m.moduleId)}
                label={m.moduleName.split(" ")[0]}
                color={m.color}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
              Trạng thái
            </span>
            <FilterPill
              active={statusFilter === "all"}
              onClick={() => setStatusFilter("all")}
              label="Tất cả"
            />
            <FilterPill
              active={statusFilter === "active"}
              onClick={() => setStatusFilter("active")}
              label="Đang chạy"
              color="#16A34A"
            />
            <FilterPill
              active={statusFilter === "draft"}
              onClick={() => setStatusFilter("draft")}
              label="Nháp"
              color="#F59E0B"
            />
          </div>
        </div>
      </Card>

      {/* Workflow cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.length === 0 ? (
          <Card variant="luxury" className="lg:col-span-2 p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-surface-3 grid place-items-center">
              <Search size={22} className="text-text-muted" />
            </div>
            <p className="text-sm text-text-muted">
              Không có quy trình nào khớp bộ lọc.
            </p>
          </Card>
        ) : (
          filtered.map((w) => <WorkflowCard key={w.id} workflow={w} />)
        )}
      </div>
    </div>
  );
}

// ============ Workflow card ============
function WorkflowCard({ workflow: w }: { workflow: AdminWorkflow }) {
  const status = STATUS_CONFIG[w.status];
  const StatusIcon = status.icon;

  // Health based on success rate
  const isHealthy = w.successRate >= 90;
  const isWarning = w.successRate >= 70 && w.successRate < 90;

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${w.moduleColor}10 0%, transparent 60%), var(--color-surface)`,
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: `linear-gradient(90deg, ${w.moduleColor}, ${w.moduleColor}DD)`,
        }}
      />

      {/* Header */}
      <div className="flex items-start gap-3 mb-3 mt-1">
        <div
          className="w-11 h-11 rounded-xl grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${w.moduleColor}, ${w.moduleColor}CC)`,
            boxShadow: `0 4px 14px -3px ${w.moduleColor}55`,
          }}
        >
          <Workflow size={18} strokeWidth={2.2} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <span
              className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
              style={{
                background: `${w.moduleColor}15`,
                color: w.moduleColor,
              }}
            >
              {w.code}
            </span>
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{
                background: `${status.color}15`,
                color: status.color,
              }}
            >
              <StatusIcon size={10} strokeWidth={2.5} />
              {status.label}
            </span>
          </div>
          <h3 className="text-md font-bold text-text leading-tight">
            {w.name}
          </h3>
          <p className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
            {w.description}
          </p>
        </div>
      </div>

      {/* Workflow steps visualization */}
      <div className="mb-3">
        <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted mb-1.5">
          {w.steps} bước
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: w.steps }).map((_, i) => (
            <div key={i} className="flex items-center gap-1 flex-1">
              <div
                className="h-2 flex-1 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${w.moduleColor}${
                    i === 0 ? "" : "AA"
                  }, ${w.moduleColor}${i === w.steps - 1 ? "" : "AA"})`,
                  opacity: i === w.steps - 1 ? 0.5 : 1,
                }}
              />
              {i < w.steps - 1 && (
                <span className="text-text-muted text-[8px]">▸</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-2 mb-3 pt-3 border-t border-border">
        <Metric
          icon={Clock}
          label="TG TB"
          value={`${w.avgDurationDays}d`}
        />
        <Metric
          icon={Activity}
          label="30d"
          value={w.runs30d.toString()}
        />
        <Metric
          icon={CheckCircle2}
          label="Thành công"
          value={`${w.successRate}%`}
          color={
            isHealthy ? "#16A34A" : isWarning ? "#F59E0B" : "#DC2626"
          }
        />
        <Metric icon={FileText} label="Bước" value={w.steps.toString()} />
      </div>

      {/* Owner + actions */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="text-xs">
          <span className="text-text-muted">Owner: </span>
          <span className="font-bold text-text">{w.owner}</span>
          <span
            className="text-[10px] font-mono font-bold ml-1 px-1.5 py-0.5 rounded"
            style={{
              background: `${w.moduleColor}15`,
              color: w.moduleColor,
            }}
          >
            {w.ownerRole}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            className="w-7 h-7 rounded grid place-items-center text-text-muted hover:bg-surface-2 hover:text-text"
            title="Xem chi tiết"
          >
            <Eye size={13} />
          </button>
          <button
            className="w-7 h-7 rounded grid place-items-center text-text-muted hover:bg-surface-2 hover:text-text"
            title="Chỉnh sửa"
          >
            <Edit size={13} />
          </button>
          <button
            className="w-7 h-7 rounded grid place-items-center"
            style={{
              color: w.status === "active" ? "#F59E0B" : "#16A34A",
            }}
            title={w.status === "active" ? "Tạm dừng" : "Kích hoạt"}
          >
            {w.status === "active" ? (
              <Pause size={13} />
            ) : (
              <Play size={13} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============ Mini comps ============
function Stat({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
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
        className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-15"
        style={{ background: color }}
      />
      <div className="relative flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
            boxShadow: `0 4px 12px -3px ${color}55`,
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
        </div>
      </div>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  label,
  color = "#A855F7",
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "h-8 px-2.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap",
        active
          ? "text-white shadow-sm"
          : "bg-surface-2 text-text-secondary hover:bg-surface-3 hover:text-text border border-border"
      )}
      style={
        active
          ? {
              background: `linear-gradient(135deg, ${color}, ${color}DD)`,
              boxShadow: `0 4px 10px -2px ${color}55`,
            }
          : undefined
      }
    >
      {label}
    </button>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1 text-[9px] uppercase font-bold tracking-wider text-text-muted">
        <Icon size={9} />
        {label}
      </div>
      <div
        className="num text-sm font-bold leading-tight mt-0.5"
        style={{ color: color ?? "var(--color-text)" }}
      >
        {value}
      </div>
    </div>
  );
}
