"use client";

import { useState, useMemo } from "react";
import {
  Wrench,
  Search,
  Plus,
  Download,
  Activity,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Pause,
  MapPin,
  User,
  Calendar,
  ChevronDown,
  ChevronRight,
  Hammer,
  Flame,
  Gauge,
  Wind,
  Ruler,
  HardHat,
  Plug,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  OPS_EQUIPMENT,
  type Equipment,
  type EquipStatus,
  type EquipCategory,
} from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

const CATEGORY_CONFIG: Record<
  EquipCategory,
  { label: string; icon: LucideIcon; color: string }
> = {
  "hand-tool": { label: "Dụng cụ tay", icon: Hammer, color: "#94A3B8" },
  "power-tool": { label: "Dụng cụ điện", icon: Plug, color: "#F97316" },
  measure: { label: "Đo lường", icon: Ruler, color: "#0EA5E9" },
  welding: { label: "Hàn", icon: Flame, color: "#DC2626" },
  "ac-equip": { label: "Thiết bị điện lạnh", icon: Wind, color: "#16A34A" },
  scaffold: { label: "Giàn giáo", icon: HardHat, color: "#F59E0B" },
  hoist: { label: "Cẩu/Nâng", icon: Gauge, color: "#A855F7" },
  safety: { label: "An toàn", icon: ShieldCheck, color: "#EF4444" },
};

const STATUS_CONFIG: Record<
  EquipStatus,
  { label: string; color: string; icon: LucideIcon }
> = {
  available: { label: "Sẵn sàng", color: "#16A34A", icon: CheckCircle2 },
  "in-use": { label: "Đang dùng", color: "#0EA5E9", icon: Activity },
  maintenance: { label: "Đang BT", color: "#F59E0B", icon: Wrench },
  broken: { label: "Hỏng", color: "#DC2626", icon: XCircle },
  retired: { label: "Thanh lý", color: "#94A3B8", icon: Pause },
};

export default function EquipmentPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return OPS_EQUIPMENT.filter((e) => {
      if (statusFilter !== "all" && e.status !== statusFilter) return false;
      if (categoryFilter !== "all" && e.category !== categoryFilter)
        return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          e.name.toLowerCase().includes(q) ||
          e.code.toLowerCase().includes(q) ||
          e.brand.toLowerCase().includes(q) ||
          e.model.toLowerCase().includes(q) ||
          (e.assignedTo?.toLowerCase().includes(q) ?? false) ||
          (e.project?.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [query, statusFilter, categoryFilter]);

  const stats = {
    total: OPS_EQUIPMENT.length,
    inUse: OPS_EQUIPMENT.filter((e) => e.status === "in-use").length,
    available: OPS_EQUIPMENT.filter((e) => e.status === "available").length,
    issue: OPS_EQUIPMENT.filter(
      (e) => e.status === "broken" || e.status === "maintenance"
    ).length,
    totalValue: OPS_EQUIPMENT.reduce((s, e) => s + e.purchasePrice, 0),
    avgUtil: Math.round(
      OPS_EQUIPMENT.reduce((s, e) => s + e.utilizationPct, 0) /
        OPS_EQUIPMENT.length
    ),
  };

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Thiết bị & Dụng cụ
          </h1>
          <p className="text-md text-text-muted mt-1">
            {OPS_EQUIPMENT.length} thiết bị · Tổng giá trị{" "}
            <span className="font-bold text-text num">
              {(stats.totalValue / 1_000_000).toFixed(0)}M ₫
            </span>{" "}
            · Utilization TB {stats.avgUtil}%
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Download size={16} />
            Xuất Excel
          </Button>
          <Button>
            <Plus size={16} />
            Thêm thiết bị
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat icon={Wrench} label="Tổng thiết bị" value={stats.total} color="#0EA5E9" />
        <Stat icon={Activity} label="Đang dùng" value={stats.inUse} color="#16A34A" />
        <Stat icon={CheckCircle2} label="Sẵn sàng" value={stats.available} color="#94A3B8" />
        <Stat
          icon={AlertTriangle}
          label="Cần xử lý"
          value={stats.issue}
          color="#DC2626"
          pulse={stats.issue > 0}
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
              placeholder="Tìm theo tên, mã, brand, model, dự án..."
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
              { value: "in-use", label: "Đang dùng" },
              { value: "available", label: "Sẵn sàng" },
              { value: "maintenance", label: "Bảo trì" },
              { value: "broken", label: "Hỏng" },
            ]}
          />
          <Select
            label="Loại"
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={[
              { value: "all", label: "Tất cả" },
              ...Object.entries(CATEGORY_CONFIG).map(([k, c]) => ({
                value: k,
                label: c.label,
              })),
            ]}
          />
        </div>
      </Card>

      {/* List */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <CardTitle>Danh sách thiết bị</CardTitle>
          <span className="text-sm text-text-muted">
            {filtered.length} / {OPS_EQUIPMENT.length}
          </span>
        </CardHeader>
        <div className="divide-y divide-border">
          {filtered.map((e) => (
            <EquipmentRow
              key={e.id}
              equipment={e}
              expanded={expandedId === e.id}
              onToggle={() => setExpandedId(expandedId === e.id ? null : e.id)}
            />
          ))}
        </div>
      </Card>
    </div>
  );
}

function EquipmentRow({
  equipment: e,
  expanded,
  onToggle,
}: {
  equipment: Equipment;
  expanded: boolean;
  onToggle: () => void;
}) {
  const cat = CATEGORY_CONFIG[e.category];
  const status = STATUS_CONFIG[e.status];
  const CatIcon = cat.icon;
  const StatusIcon = status.icon;

  return (
    <div className="transition-colors">
      <button
        onClick={onToggle}
        className="w-full text-left px-5 py-3.5 hover:bg-surface-2/40 flex items-center gap-3"
      >
        <div
          className="w-11 h-11 rounded-xl grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${cat.color}, ${cat.color}CC)`,
            boxShadow: `0 4px 12px -3px ${cat.color}55`,
          }}
        >
          <CatIcon size={17} strokeWidth={2.3} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <span className="text-[10px] mono font-bold text-text-muted">
              {e.code}
            </span>
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{
                background: `${status.color}15`,
                color: status.color,
              }}
            >
              <StatusIcon size={10} strokeWidth={2.6} />
              {status.label}
            </span>
            <span
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{
                background: `${cat.color}15`,
                color: cat.color,
              }}
            >
              {cat.label}
            </span>
          </div>
          <h3 className="text-sm font-bold text-text leading-tight">{e.name}</h3>
          <div className="text-[11px] text-text-muted mt-0.5 flex items-center gap-3 flex-wrap">
            <span>
              {e.brand} {e.model}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={10} />
              {e.location}
            </span>
            {e.assignedTo && (
              <span className="inline-flex items-center gap-1">
                <User size={10} />
                {e.assignedTo}
              </span>
            )}
          </div>
        </div>

        {/* Utilization bar */}
        <div className="hidden md:flex flex-col items-end flex-shrink-0 w-32">
          <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
            Utilization
          </div>
          <div
            className="num text-md font-bold leading-tight"
            style={{
              color:
                e.utilizationPct >= 70
                  ? "#16A34A"
                  : e.utilizationPct >= 40
                    ? "#F59E0B"
                    : "#94A3B8",
            }}
          >
            {e.utilizationPct}%
          </div>
          <div className="h-1 w-24 bg-surface-3 rounded-full overflow-hidden mt-1">
            <div
              className="h-full rounded-full"
              style={{
                width: `${e.utilizationPct}%`,
                background:
                  e.utilizationPct >= 70
                    ? "#16A34A"
                    : e.utilizationPct >= 40
                      ? "#F59E0B"
                      : "#94A3B8",
              }}
            />
          </div>
        </div>

        <div className="text-text-muted flex-shrink-0">
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-4 pt-1 bg-bg-subtle/40 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-4">
          <DetailField label="Serial No" value={e.serialNo ?? "—"} mono />
          <DetailField label="Ngày mua" value={e.purchaseDate.split("-").reverse().join("/")} />
          <DetailField label="Hết bảo hành" value={e.warrantyEnd?.split("-").reverse().join("/") ?? "—"} />
          <DetailField label="Bảo trì gần nhất" value={e.lastMaintenance?.split("-").reverse().join("/") ?? "—"} />
          <DetailField label="Bảo trì tiếp theo" value={e.nextMaintenance?.split("-").reverse().join("/") ?? "—"} />
          <DetailField label="Tổng giờ chạy" value={`${e.totalHours.toLocaleString("vi-VN")} h`} />
          <DetailField label="Giá mua" value={formatVND(e.purchasePrice)} />
          {e.project && <DetailField label="Dự án" value={e.project} />}
          {e.assignedTo && <DetailField label="Đang giao cho" value={e.assignedTo} />}
        </div>
      )}
    </div>
  );
}

function DetailField({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
        {label}
      </div>
      <div className={cn("text-sm font-semibold text-text mt-0.5", mono && "mono")}>
        {value}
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
