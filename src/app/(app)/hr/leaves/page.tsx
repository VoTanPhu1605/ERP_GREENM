"use client";

import { useState, useMemo } from "react";
import {
  CalendarRange,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  Hourglass,
  Plane,
  Heart,
  Briefcase,
  Home,
  Sparkles,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  HR_LEAVE_REQUESTS,
  type HrLeaveRequest,
  type LeaveType,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const LEAVE_TYPE_CONFIG: Record<
  LeaveType,
  { label: string; color: string; icon: LucideIcon }
> = {
  annual: { label: "Phép năm", color: "#16A34A", icon: Plane },
  sick: { label: "Nghỉ ốm", color: "#DC2626", icon: Heart },
  personal: { label: "Việc riêng", color: "#F59E0B", icon: Sparkles },
  wedding: { label: "Cưới", color: "#EC4899", icon: Sparkles },
  bereavement: { label: "Tang", color: "#475569", icon: Sparkles },
  maternity: { label: "Thai sản", color: "#EC4899", icon: Heart },
  wfh: { label: "Làm tại nhà", color: "#A855F7", icon: Home },
  business: { label: "Công tác", color: "#0EA5E9", icon: Briefcase },
};

const STATUS_CONFIG = {
  pending: { label: "Chờ duyệt", color: "#F59E0B", bg: "bg-warning-bg", icon: Hourglass },
  approved: { label: "Đã duyệt", color: "#16A34A", bg: "bg-success-bg", icon: CheckCircle2 },
  rejected: { label: "Từ chối", color: "#DC2626", bg: "bg-danger-bg", icon: XCircle },
};

export default function HrLeavesPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return HR_LEAVE_REQUESTS.filter((l) => {
      if (statusFilter !== "all" && l.status !== statusFilter) return false;
      if (typeFilter !== "all" && l.type !== typeFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          l.employeeName.toLowerCase().includes(q) ||
          l.department.toLowerCase().includes(q) ||
          l.reason.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, statusFilter, typeFilter]);

  const stats = {
    total: HR_LEAVE_REQUESTS.length,
    pending: HR_LEAVE_REQUESTS.filter((l) => l.status === "pending").length,
    approved: HR_LEAVE_REQUESTS.filter((l) => l.status === "approved").length,
    rejected: HR_LEAVE_REQUESTS.filter((l) => l.status === "rejected").length,
  };

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Đơn từ nhân viên
          </h1>
          <p className="text-md text-text-muted mt-1">
            {HR_LEAVE_REQUESTS.length} đơn ·{" "}
            <span className="font-bold text-warning">
              {stats.pending} chờ duyệt
            </span>{" "}
            · Tháng 5/2026
          </p>
        </div>
        <Button>
          <Plus size={16} />
          Tạo đơn cho NV
        </Button>
      </div>

      {/* Status cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          icon={CalendarRange}
          label="Tổng đơn T5"
          value={stats.total}
          color="#3B82F6"
        />
        <StatCard
          icon={Hourglass}
          label="Chờ duyệt"
          value={stats.pending}
          color="#F59E0B"
          pulse={stats.pending > 0}
        />
        <StatCard
          icon={CheckCircle2}
          label="Đã duyệt"
          value={stats.approved}
          color="#16A34A"
        />
        <StatCard
          icon={XCircle}
          label="Từ chối"
          value={stats.rejected}
          color="#DC2626"
        />
      </div>

      {/* Filter */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Tìm theo tên NV, phòng, lý do..."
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
              { value: "pending", label: "Chờ duyệt" },
              { value: "approved", label: "Đã duyệt" },
              { value: "rejected", label: "Từ chối" },
            ]}
          />
          <Select
            label="Loại đơn"
            value={typeFilter}
            onChange={setTypeFilter}
            options={[
              { value: "all", label: "Tất cả" },
              ...Object.entries(LEAVE_TYPE_CONFIG).map(([k, c]) => ({
                value: k,
                label: c.label,
              })),
            ]}
          />
        </div>
      </Card>

      {/* List */}
      {filtered.length === 0 ? (
        <Card variant="luxury" className="p-12 text-center">
          <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-surface-3 grid place-items-center">
            <Search size={22} className="text-text-muted" />
          </div>
          <p className="text-sm text-text-muted">
            Không có đơn nào khớp bộ lọc.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((l) => (
            <LeaveCard key={l.id} leave={l} />
          ))}
        </div>
      )}
    </div>
  );
}

function LeaveCard({ leave: l }: { leave: HrLeaveRequest }) {
  const type = LEAVE_TYPE_CONFIG[l.type];
  const status = STATUS_CONFIG[l.status];
  const TypeIcon = type.icon;
  const StatusIcon = status.icon;

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border bg-surface p-4 transition-all hover:shadow-md"
      style={{
        background: `radial-gradient(ellipse 100% 60% at 0% 0%, ${type.color}08 0%, transparent 60%), var(--color-surface)`,
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: `linear-gradient(90deg, ${type.color}, ${type.color}CC)`,
        }}
      />

      <div className="relative flex items-start gap-3 mt-1">
        <Avatar name={l.employeeName} size="md" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-bold text-text">{l.employeeName}</h3>
            <span className="text-[10px] text-text-muted">{l.department}</span>
          </div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{
                background: `${type.color}15`,
                color: type.color,
              }}
            >
              <TypeIcon size={11} strokeWidth={2.5} />
              {type.label}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold",
                status.bg
              )}
              style={{ color: status.color }}
            >
              <StatusIcon size={11} strokeWidth={2.5} />
              {status.label}
            </span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <div
            className="num text-2xl font-bold leading-none"
            style={{ color: type.color }}
          >
            {l.days}
          </div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
            ngày
          </div>
        </div>
      </div>

      {/* Date range */}
      <div className="mt-3 flex items-center gap-2 text-xs">
        <CalendarRange size={13} className="text-text-muted" />
        <span className="font-bold text-text">
          {l.fromDate.split("-").reverse().slice(0, 2).join("/")}
        </span>
        <span className="text-text-muted">→</span>
        <span className="font-bold text-text">
          {l.toDate.split("-").reverse().slice(0, 2).join("/")}
        </span>
        <span className="text-text-muted">·</span>
        <span className="text-text-muted">
          Gửi {l.submittedAt.split("-").reverse().slice(0, 2).join("/")}
        </span>
      </div>

      {/* Reason */}
      <p className="text-sm text-text-secondary mt-2 leading-snug line-clamp-2">
        <span className="font-bold">Lý do:</span> {l.reason}
      </p>

      {/* Footer actions */}
      <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
        {l.approvedBy ? (
          <div className="text-[11px] text-text-muted">
            {l.status === "approved" ? "Duyệt bởi" : "Xử lý bởi"}{" "}
            <span className="font-bold text-text">{l.approvedBy}</span>
          </div>
        ) : (
          <div className="text-[11px] text-text-muted">Chờ Trưởng phòng xử lý</div>
        )}
        {l.status === "pending" && (
          <div className="flex items-center gap-1">
            <button className="px-2.5 h-7 rounded text-[11px] font-bold text-danger bg-danger-bg hover:bg-danger/15">
              Từ chối
            </button>
            <button className="px-2.5 h-7 rounded text-[11px] font-bold text-white bg-success hover:bg-success/90 shadow-sm">
              Duyệt
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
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
        <ChevronDown
          size={12}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
        />
      </div>
    </div>
  );
}
