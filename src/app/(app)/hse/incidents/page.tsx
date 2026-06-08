"use client";

import { useState, useMemo } from "react";
import {
  AlertTriangle,
  Plus,
  Search,
  Eye,
  Edit,
  Camera,
  MapPin,
  Users,
  Clock,
  ChevronDown,
  ChevronRight,
  ShieldAlert,
  Zap,
  Flame,
  Wrench,
  FlaskConical,
  HardHat,
  Leaf,
  HelpCircle,
  Filter,
  Download,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  HSE_INCIDENTS,
  type HseIncident,
  type IncidentType,
  type IncidentSeverity,
} from "@/lib/mock-data";
import { formatRelative, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

const TYPE_CONFIG: Record<
  IncidentType,
  { label: string; icon: LucideIcon; color: string }
> = {
  "slip-fall": { label: "Trượt ngã", icon: HardHat, color: "#F59E0B" },
  electric: { label: "Điện", icon: Zap, color: "#FACC15" },
  machinery: { label: "Máy móc", icon: Wrench, color: "#0EA5E9" },
  fire: { label: "Cháy", icon: Flame, color: "#DC2626" },
  chemical: { label: "Hóa chất", icon: FlaskConical, color: "#A855F7" },
  "ppe-violation": { label: "Vi phạm PPE", icon: HardHat, color: "#F97316" },
  environment: { label: "Môi trường", icon: Leaf, color: "#16A34A" },
  other: { label: "Khác", icon: HelpCircle, color: "#94A3B8" },
};

const SEVERITY_CONFIG: Record<
  IncidentSeverity,
  { label: string; color: string; weight: number }
> = {
  critical: { label: "Nghiêm trọng", color: "#7F1D1D", weight: 4 },
  major: { label: "Lớn", color: "#DC2626", weight: 3 },
  minor: { label: "Nhỏ", color: "#F59E0B", weight: 2 },
  "near-miss": { label: "Near-miss", color: "#94A3B8", weight: 1 },
};

const STATUS_CONFIG = {
  open: { label: "Mở", color: "#DC2626" },
  investigating: { label: "Đang điều tra", color: "#0EA5E9" },
  fixing: { label: "Đang khắc phục", color: "#F59E0B" },
  closed: { label: "Đã đóng", color: "#16A34A" },
};

export default function HseIncidentsPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(
    HSE_INCIDENTS[0].id
  );

  const filtered = useMemo(() => {
    return HSE_INCIDENTS.filter((i) => {
      if (statusFilter !== "all" && i.status !== statusFilter) return false;
      if (severityFilter !== "all" && i.severity !== severityFilter)
        return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          i.code.toLowerCase().includes(q) ||
          i.title.toLowerCase().includes(q) ||
          i.location.toLowerCase().includes(q) ||
          i.reportedBy.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, statusFilter, severityFilter]);

  const stats = {
    total: HSE_INCIDENTS.length,
    open: HSE_INCIDENTS.filter((i) => i.status !== "closed").length,
    critical: HSE_INCIDENTS.filter(
      (i) => i.severity === "critical" || i.severity === "major"
    ).length,
    nearMiss: HSE_INCIDENTS.filter((i) => i.severity === "near-miss").length,
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Sự cố HSE
          </h1>
          <p className="text-md text-text-muted mt-1">
            {HSE_INCIDENTS.length} sự cố · {stats.open} chưa đóng · 30 ngày
            qua
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Download size={16} />
            Xuất báo cáo
          </Button>
          <Button>
            <AlertTriangle size={16} />
            Báo sự cố mới
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat
          icon={AlertTriangle}
          label="Tổng sự cố"
          value={stats.total}
          color="#DC2626"
        />
        <Stat
          icon={ShieldAlert}
          label="Chưa đóng"
          value={stats.open}
          color="#F59E0B"
          pulse={stats.open > 0}
        />
        <Stat
          icon={Flame}
          label="Lớn / Nghiêm trọng"
          value={stats.critical}
          color="#7F1D1D"
        />
        <Stat
          icon={CheckCircle2}
          label="Near-miss"
          value={stats.nearMiss}
          color="#94A3B8"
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
              placeholder="Tìm theo mã sự cố, tiêu đề, vị trí, người báo..."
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
              { value: "open", label: "Mở" },
              { value: "investigating", label: "Đang điều tra" },
              { value: "fixing", label: "Đang khắc phục" },
              { value: "closed", label: "Đã đóng" },
            ]}
          />
          <Select
            label="Mức độ"
            value={severityFilter}
            onChange={setSeverityFilter}
            options={[
              { value: "all", label: "Tất cả" },
              { value: "critical", label: "Nghiêm trọng" },
              { value: "major", label: "Lớn" },
              { value: "minor", label: "Nhỏ" },
              { value: "near-miss", label: "Near-miss" },
            ]}
          />
        </div>
      </Card>

      {/* Incidents list */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <CardTitle>Danh sách sự cố</CardTitle>
          <span className="text-sm text-text-muted">
            {filtered.length} / {HSE_INCIDENTS.length}
          </span>
        </CardHeader>
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-surface-3 grid place-items-center">
              <Search size={22} className="text-text-muted" />
            </div>
            <p className="text-sm text-text-muted">
              Không có sự cố nào khớp bộ lọc.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((i) => (
              <IncidentItem
                key={i.id}
                incident={i}
                expanded={expandedId === i.id}
                onToggle={() =>
                  setExpandedId(expandedId === i.id ? null : i.id)
                }
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

function IncidentItem({
  incident: i,
  expanded,
  onToggle,
}: {
  incident: HseIncident;
  expanded: boolean;
  onToggle: () => void;
}) {
  const type = TYPE_CONFIG[i.type];
  const severity = SEVERITY_CONFIG[i.severity];
  const status = STATUS_CONFIG[i.status];
  const TypeIcon = type.icon;

  return (
    <div className="transition-colors">
      <button
        onClick={onToggle}
        className="w-full text-left px-5 py-4 hover:bg-surface-2/40 flex items-start gap-3"
      >
        {/* Severity stripe */}
        <div
          className="w-1 self-stretch rounded-full flex-shrink-0"
          style={{ background: severity.color }}
        />

        {/* Type icon */}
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
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-[10px] font-mono font-bold text-text-muted">
              {i.code}
            </span>
            <span
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
              style={{
                background: `${severity.color}15`,
                color: severity.color,
              }}
            >
              {severity.label}
            </span>
            <span
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{
                background: `${status.color}15`,
                color: status.color,
              }}
            >
              {status.label}
            </span>
            <span
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{
                background: `${type.color}15`,
                color: type.color,
              }}
            >
              {type.label}
            </span>
            {i.daysOpen > 2 && i.status !== "closed" && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-danger-bg text-danger animate-pulse">
                ⚠ {i.daysOpen}d mở
              </span>
            )}
          </div>
          <h3 className="text-md font-bold text-text leading-tight">
            {i.title}
          </h3>
          <div className="text-[11px] text-text-muted mt-1 flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1">
              <MapPin size={11} />
              {i.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users size={11} />
              {i.reportedBy}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock size={11} />
              {formatRelative(i.reportedAt)}
            </span>
            {i.photosCount > 0 && (
              <span className="inline-flex items-center gap-1">
                <Camera size={11} />
                {i.photosCount} ảnh
              </span>
            )}
          </div>
        </div>

        <div className="text-text-muted flex-shrink-0">
          {expanded ? (
            <ChevronDown size={16} />
          ) : (
            <ChevronRight size={16} />
          )}
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 pt-1 bg-bg-subtle/40 border-t border-border">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-4">
            {/* Left col: details */}
            <div className="lg:col-span-2 space-y-4">
              <Section title="Mô tả sự cố">
                <p className="text-sm text-text-secondary leading-relaxed">
                  {i.description}
                </p>
              </Section>

              {i.rootCause && (
                <Section title="Nguyên nhân gốc rễ" accent="#F59E0B">
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {i.rootCause}
                  </p>
                </Section>
              )}

              {i.correctiveAction && (
                <Section title="Hành động khắc phục (CAR)" accent="#16A34A">
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {i.correctiveAction}
                  </p>
                </Section>
              )}
            </div>

            {/* Right col: meta */}
            <div className="space-y-3">
              <MetaCard
                items={[
                  { label: "Báo cáo lúc", value: formatDateTime(i.reportedAt) },
                  { label: "Người báo", value: i.reportedBy },
                  i.project ? { label: "Dự án", value: i.project } : null,
                  i.affectedPerson
                    ? { label: "Người bị ảnh hưởng", value: i.affectedPerson }
                    : null,
                  i.injuryLevel
                    ? {
                        label: "Mức chấn thương",
                        value:
                          i.injuryLevel === "none"
                            ? "Không"
                            : i.injuryLevel === "first-aid"
                              ? "Sơ cứu tại chỗ"
                              : i.injuryLevel === "medical"
                                ? "Cần điều trị"
                                : "Nhập viện",
                      }
                    : null,
                  {
                    label: "Số nhân chứng",
                    value: `${i.witnessCount} người`,
                  },
                  i.closedAt
                    ? { label: "Đóng lúc", value: formatDateTime(i.closedAt) }
                    : null,
                ].filter(Boolean) as { label: string; value: string }[]}
              />

              <div className="flex gap-2">
                <Button variant="ghost" className="flex-1">
                  <Eye size={13} />
                  Hồ sơ đầy đủ
                </Button>
                {i.status !== "closed" && (
                  <Button className="flex-1">
                    <Edit size={13} />
                    Cập nhật
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({
  title,
  accent,
  children,
}: {
  title: string;
  accent?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div
        className="text-[10px] uppercase font-bold tracking-[0.15em] mb-1.5"
        style={{ color: accent ?? "var(--color-text-muted)" }}
      >
        {title}
      </div>
      {children}
    </div>
  );
}

function MetaCard({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-2.5">
      {items.map((item, i) => (
        <div
          key={i}
          className="flex items-start gap-3 text-xs"
        >
          <span className="text-[10px] uppercase tracking-wider font-bold text-text-muted w-24 flex-shrink-0 mt-0.5">
            {item.label}
          </span>
          <span className="font-semibold text-text flex-1 leading-snug">
            {item.value}
          </span>
        </div>
      ))}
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
