"use client";

import { useMemo, useState } from "react";
import {
  ScrollText,
  Search,
  Filter,
  Download,
  Lock,
  Database,
  Shield,
  Server,
  AlertTriangle,
  AlertCircle,
  Info,
  ChevronDown,
  ChevronUp,
  Globe,
  Clock,
  User,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ADMIN_AUDIT, type AdminAuditEvent } from "@/lib/mock-data";
import { formatRelative, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

// ============ Cấu hình hiển thị ============
const CATEGORY_CONFIG: Record<
  AdminAuditEvent["category"],
  { label: string; icon: LucideIcon; color: string }
> = {
  auth: { label: "Xác thực", icon: Lock, color: "#0EA5E9" },
  data: { label: "Dữ liệu", icon: Database, color: "#16A34A" },
  permission: { label: "Phân quyền", icon: Shield, color: "#A855F7" },
  system: { label: "Hệ thống", icon: Server, color: "#F97316" },
};

const SEVERITY_CONFIG: Record<
  AdminAuditEvent["severity"],
  { label: string; icon: LucideIcon; color: string; bg: string }
> = {
  info: {
    label: "Info",
    icon: Info,
    color: "#0EA5E9",
    bg: "rgba(14,165,233,0.10)",
  },
  warning: {
    label: "Warning",
    icon: AlertCircle,
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.12)",
  },
  critical: {
    label: "Critical",
    icon: AlertTriangle,
    color: "#DC2626",
    bg: "rgba(220,38,38,0.12)",
  },
};

type CategoryKey = AdminAuditEvent["category"] | "all";
type SeverityKey = AdminAuditEvent["severity"] | "all";

export default function AdminAuditPage() {
  const [category, setCategory] = useState<CategoryKey>("all");
  const [severity, setSeverity] = useState<SeverityKey>("all");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return ADMIN_AUDIT.filter((e) => {
      if (category !== "all" && e.category !== category) return false;
      if (severity !== "all" && e.severity !== severity) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          e.actor.toLowerCase().includes(q) ||
          e.action.toLowerCase().includes(q) ||
          (e.target?.toLowerCase().includes(q) ?? false) ||
          e.ip.includes(q)
        );
      }
      return true;
    });
  }, [category, severity, query]);

  const stats = useMemo(() => {
    const total = ADMIN_AUDIT.length;
    const crit = ADMIN_AUDIT.filter((e) => e.severity === "critical").length;
    const warn = ADMIN_AUDIT.filter((e) => e.severity === "warning").length;
    const info = ADMIN_AUDIT.filter((e) => e.severity === "info").length;
    return { total, crit, warn, info };
  }, []);

  return (
    <div>
      {/* ============ Header ============ */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Audit logs
          </h1>
          <p className="text-md text-text-muted mt-1">
            Nhật ký mọi thao tác hệ thống — lưu trữ tối thiểu 12 tháng, chỉ
            BOD/IT-Admin truy cập.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Filter size={16} />
            Bộ lọc nâng cao
          </Button>
          <Button>
            <Download size={16} />
            Xuất CSV
          </Button>
        </div>
      </div>

      {/* ============ Stats row ============ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          icon={ScrollText}
          label="Tổng sự kiện"
          value={stats.total}
          color="#16A34A"
          hint="trong 48h gần nhất"
        />
        <StatCard
          icon={AlertTriangle}
          label="Critical"
          value={stats.crit}
          color="#DC2626"
          hint="cần điều tra"
          pulse={stats.crit > 0}
        />
        <StatCard
          icon={AlertCircle}
          label="Warning"
          value={stats.warn}
          color="#F59E0B"
          hint="theo dõi"
        />
        <StatCard
          icon={Info}
          label="Info"
          value={stats.info}
          color="#0EA5E9"
          hint="bình thường"
        />
      </div>

      {/* ============ Filter bar ============ */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 min-w-[260px]">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            />
            <input
              type="text"
              placeholder="Tìm theo user, hành động, IP, target..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500"
            />
          </div>

          {/* Category pills */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted mr-1">
              Loại
            </span>
            <FilterPill
              active={category === "all"}
              onClick={() => setCategory("all")}
              label="Tất cả"
            />
            {(Object.keys(CATEGORY_CONFIG) as AdminAuditEvent["category"][]).map(
              (k) => {
                const c = CATEGORY_CONFIG[k];
                return (
                  <FilterPill
                    key={k}
                    active={category === k}
                    onClick={() => setCategory(k)}
                    label={c.label}
                    color={c.color}
                    icon={c.icon}
                  />
                );
              }
            )}
          </div>

          {/* Severity pills */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted mr-1">
              Mức độ
            </span>
            <FilterPill
              active={severity === "all"}
              onClick={() => setSeverity("all")}
              label="Tất cả"
            />
            {(Object.keys(SEVERITY_CONFIG) as AdminAuditEvent["severity"][]).map(
              (k) => {
                const s = SEVERITY_CONFIG[k];
                return (
                  <FilterPill
                    key={k}
                    active={severity === k}
                    onClick={() => setSeverity(k)}
                    label={s.label}
                    color={s.color}
                    icon={s.icon}
                  />
                );
              }
            )}
          </div>
        </div>
      </Card>

      {/* ============ Timeline ============ */}
      <Card variant="luxury" className="overflow-hidden">
        <CardHeader>
          <div>
            <CardTitle>Dòng thời gian sự kiện</CardTitle>
            <p className="text-sm text-text-muted mt-0.5">
              Hiển thị{" "}
              <span className="num font-bold text-text">{filtered.length}</span>{" "}
              / {ADMIN_AUDIT.length} sự kiện · sắp xếp mới → cũ
            </p>
          </div>
        </CardHeader>

        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-surface-3 grid place-items-center">
              <Search size={22} className="text-text-muted" />
            </div>
            <p className="text-sm text-text-muted">
              Không tìm thấy sự kiện nào khớp bộ lọc hiện tại.
            </p>
          </div>
        ) : (
          <div className="relative pl-12 pr-5 py-4">
            {/* Vertical timeline rail */}
            <div className="absolute left-[26px] top-4 bottom-4 w-px bg-gradient-to-b from-border via-border-strong to-border" />

            <div className="space-y-3">
              {filtered.map((e) => (
                <AuditRow
                  key={e.id}
                  event={e}
                  expanded={expandedId === e.id}
                  onToggle={() =>
                    setExpandedId(expandedId === e.id ? null : e.id)
                  }
                />
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

// ============ Stat Card ============
function StatCard({
  icon: Icon,
  label,
  value,
  color,
  hint,
  pulse,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  color: string;
  hint: string;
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
        className="absolute -top-10 -right-10 w-28 h-28 rounded-full blur-3xl opacity-15"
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
          <div className="text-[11px] text-text-muted mt-0.5">{hint}</div>
        </div>
      </div>
    </div>
  );
}

// ============ Filter Pill ============
function FilterPill({
  active,
  onClick,
  label,
  color = "#16A34A",
  icon: Icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color?: string;
  icon?: LucideIcon;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-bold transition-all whitespace-nowrap",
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
      {Icon && <Icon size={13} strokeWidth={2.3} />}
      {label}
    </button>
  );
}

// ============ Audit Row ============
function AuditRow({
  event,
  expanded,
  onToggle,
}: {
  event: AdminAuditEvent;
  expanded: boolean;
  onToggle: () => void;
}) {
  const cat = CATEGORY_CONFIG[event.category];
  const sev = SEVERITY_CONFIG[event.severity];
  const CatIcon = cat.icon;
  const SevIcon = sev.icon;

  return (
    <div className="relative">
      {/* Timeline dot */}
      <div className="absolute -left-[26px] top-3.5">
        <div
          className={cn(
            "relative w-4 h-4 rounded-full border-2 border-surface",
            event.severity === "critical" && "animate-pulse"
          )}
          style={{
            background: `linear-gradient(135deg, ${sev.color}, ${sev.color}CC)`,
            boxShadow: `0 0 0 2px ${sev.color}30, 0 2px 6px -1px ${sev.color}50`,
          }}
        />
      </div>

      <div
        className={cn(
          "rounded-xl border transition-all overflow-hidden",
          expanded
            ? "border-border-strong shadow-md bg-surface"
            : "border-border bg-surface hover:bg-surface-2/40"
        )}
      >
        {/* Main row */}
        <button
          onClick={onToggle}
          className="w-full text-left p-3.5 flex items-start gap-3"
        >
          {/* Category icon */}
          <div
            className="w-9 h-9 rounded-lg grid place-items-center flex-shrink-0"
            style={{
              background: `${cat.color}15`,
              color: cat.color,
            }}
          >
            <CatIcon size={16} strokeWidth={2.2} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-sm font-bold text-text">{event.actor}</span>
              <span
                className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold"
                style={{
                  background: `${cat.color}15`,
                  color: cat.color,
                }}
              >
                {event.actorRole}
              </span>
              <span
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
                style={{
                  background: sev.bg,
                  color: sev.color,
                }}
              >
                <SevIcon size={10} strokeWidth={2.5} />
                {sev.label}
              </span>
            </div>

            <div className="text-sm text-text-secondary leading-snug">
              {event.action}
            </div>
            {event.target && (
              <div className="text-xs text-text-muted mt-0.5 line-clamp-1">
                <span className="font-semibold">→</span> {event.target}
              </div>
            )}

            <div className="flex items-center gap-3 mt-1.5 text-[11px] text-text-muted">
              <span className="inline-flex items-center gap-1">
                <Globe size={10} />
                <span className="mono">{event.ip}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock size={10} />
                {formatRelative(event.timestamp)}
              </span>
            </div>
          </div>

          <div className="text-text-muted">
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </button>

        {/* Expanded detail */}
        {expanded && (
          <div className="px-4 pb-4 pt-1 border-t border-border bg-bg-subtle/50">
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-3 text-xs">
              <DetailField label="Event ID" value={event.id} mono />
              <DetailField
                label="Thời điểm chính xác"
                value={formatDateTime(event.timestamp)}
              />
              <DetailField label="Actor" value={`${event.actor} (${event.actorRole})`} />
              <DetailField label="IP gốc" value={event.ip} mono />
              <DetailField label="Danh mục" value={cat.label} />
              <DetailField label="Mức độ" value={sev.label} />
              {event.target && (
                <div className="col-span-2">
                  <DetailField label="Target / Payload" value={event.target} />
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 mt-4">
              <button className="text-[11px] font-bold text-primary-700 hover:text-primary-900 inline-flex items-center gap-1">
                <User size={11} /> Xem profile actor
              </button>
              <span className="text-text-muted">·</span>
              <button className="text-[11px] font-bold text-primary-700 hover:text-primary-900 inline-flex items-center gap-1">
                <Globe size={11} /> Trace IP
              </button>
              {event.severity !== "info" && (
                <>
                  <span className="text-text-muted">·</span>
                  <button className="text-[11px] font-bold text-danger hover:text-danger inline-flex items-center gap-1">
                    <AlertTriangle size={11} /> Đánh dấu nghi vấn
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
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
      <div
        className={cn(
          "text-sm text-text font-semibold mt-0.5",
          mono && "mono"
        )}
      >
        {value}
      </div>
    </div>
  );
}
