"use client";

import { useState, useMemo } from "react";
import {
  Activity,
  Phone,
  Mail,
  Users,
  StickyNote,
  Plus,
  Search,
  Building2,
  Calendar,
  Clock,
  Paperclip,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  XCircle,
  PhoneOff,
  MapPin,
  Presentation,
  Send,
  FileSignature,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  CRM_ACTIVITIES,
  type CrmActivity,
  type ActivityKind,
} from "@/lib/mock-data";
import { formatRelative, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

const KIND_CONFIG: Record<
  ActivityKind,
  { label: string; icon: LucideIcon; color: string }
> = {
  call: { label: "Cuộc gọi", icon: Phone, color: "#16A34A" },
  email: { label: "Email", icon: Mail, color: "#0EA5E9" },
  meeting: { label: "Họp", icon: Users, color: "#A855F7" },
  note: { label: "Ghi chú", icon: StickyNote, color: "#94A3B8" },
  demo: { label: "Demo SP", icon: Presentation, color: "#F59E0B" },
  "site-visit": { label: "Khảo sát", icon: MapPin, color: "#F97316" },
  "proposal-sent": { label: "Gửi BG", icon: Send, color: "#EC4899" },
  "contract-signed": { label: "Ký HĐ", icon: FileSignature, color: "#15803D" },
};

const OUTCOME_CONFIG = {
  positive: { label: "Tích cực", color: "#16A34A", icon: CheckCircle2 },
  neutral: { label: "Trung tính", color: "#94A3B8", icon: AlertCircle },
  negative: { label: "Tiêu cực", color: "#DC2626", icon: XCircle },
  "no-answer": { label: "Không bắt máy", color: "#F59E0B", icon: PhoneOff },
};

export default function ActivitiesPage() {
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<string>("all");
  const [outcomeFilter, setOutcomeFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return CRM_ACTIVITIES.filter((a) => {
      if (kindFilter !== "all" && a.kind !== kindFilter) return false;
      if (outcomeFilter !== "all" && a.outcome !== outcomeFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.customer.toLowerCase().includes(q) ||
          a.contact.toLowerCase().includes(q) ||
          a.ownerName.toLowerCase().includes(q)
        );
      }
      return true;
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [query, kindFilter, outcomeFilter]);

  const stats = {
    total: CRM_ACTIVITIES.length,
    today: CRM_ACTIVITIES.filter((a) => a.timestamp.startsWith("2026-05-12")).length,
    calls: CRM_ACTIVITIES.filter((a) => a.kind === "call").length,
    meetings: CRM_ACTIVITIES.filter((a) => a.kind === "meeting").length,
  };

  // Group by date
  const byDate = filtered.reduce((acc, a) => {
    const date = a.timestamp.split("T")[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(a);
    return acc;
  }, {} as Record<string, CrmActivity[]>);

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            Hoạt động khách hàng
          </h1>
          <p className="text-md text-text-muted mt-1">
            Lịch sử tương tác: cuộc gọi, email, họp, demo, khảo sát · {CRM_ACTIVITIES.length} hoạt động
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Phone size={16} />
            Ghi cuộc gọi
          </Button>
          <Button>
            <Plus size={16} />
            Thêm hoạt động
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat icon={Activity} label="Tổng hoạt động" value={stats.total} color="#0F766E" />
        <Stat icon={Clock} label="Hôm nay" value={stats.today} color="#0EA5E9" />
        <Stat icon={Phone} label="Cuộc gọi" value={stats.calls} color="#16A34A" />
        <Stat icon={Users} label="Cuộc họp" value={stats.meetings} color="#A855F7" />
      </div>

      {/* Filter */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Tìm theo nội dung, KH, người liên hệ..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <FilterPill active={kindFilter === "all"} onClick={() => setKindFilter("all")} label="Tất cả loại" />
            {(Object.keys(KIND_CONFIG) as ActivityKind[]).slice(0, 5).map((k) => {
              const c = KIND_CONFIG[k];
              return (
                <FilterPill
                  key={k}
                  active={kindFilter === k}
                  onClick={() => setKindFilter(k)}
                  label={c.label}
                  color={c.color}
                  icon={c.icon}
                />
              );
            })}
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <FilterPill active={outcomeFilter === "all"} onClick={() => setOutcomeFilter("all")} label="Mọi kết quả" />
            <FilterPill active={outcomeFilter === "positive"} onClick={() => setOutcomeFilter("positive")} label="✓ Tích cực" color="#16A34A" />
            <FilterPill active={outcomeFilter === "negative"} onClick={() => setOutcomeFilter("negative")} label="✗ Tiêu cực" color="#DC2626" />
          </div>
        </div>
      </Card>

      {/* Timeline grouped by date */}
      <div className="space-y-6">
        {Object.entries(byDate).map(([date, items]) => (
          <div key={date}>
            <div className="flex items-center gap-3 mb-3">
              <div className="text-md font-bold text-text">
                {date === "2026-05-12" ? "Hôm nay" : date === "2026-05-11" ? "Hôm qua" : date.split("-").reverse().join("/")}
              </div>
              <div className="flex-1 h-px bg-border" />
              <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted">
                {items.length} hoạt động
              </div>
            </div>
            <div className="relative pl-12 space-y-3">
              <div className="absolute left-[18px] top-2 bottom-2 w-px bg-border" />
              {items.map((a) => (
                <ActivityCard key={a.id} activity={a} />
              ))}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <Card variant="luxury" className="p-12 text-center">
            <Activity size={32} className="mx-auto mb-2 text-text-muted" />
            <p className="text-sm text-text-muted">Không có hoạt động nào khớp bộ lọc.</p>
          </Card>
        )}
      </div>
    </div>
  );
}

function ActivityCard({ activity: a }: { activity: CrmActivity }) {
  const kind = KIND_CONFIG[a.kind];
  const KindIcon = kind.icon;
  const outcome = a.outcome ? OUTCOME_CONFIG[a.outcome] : null;
  const OutcomeIcon = outcome?.icon;

  return (
    <div className="relative">
      {/* Timeline dot */}
      <div className="absolute -left-[26px] top-3">
        <div
          className="w-8 h-8 rounded-full border-2 border-surface grid place-items-center text-white shadow-md"
          style={{
            background: `linear-gradient(135deg, ${kind.color}, ${kind.color}CC)`,
          }}
        >
          <KindIcon size={13} strokeWidth={2.4} />
        </div>
      </div>

      <Card variant="luxury" className="p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                style={{ background: `${kind.color}15`, color: kind.color }}
              >
                <KindIcon size={11} />
                {kind.label}
              </span>
              {outcome && OutcomeIcon && (
                <span
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold"
                  style={{ background: `${outcome.color}15`, color: outcome.color }}
                >
                  <OutcomeIcon size={11} />
                  {outcome.label}
                </span>
              )}
              {a.dealCode && (
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] mono font-bold bg-surface-2 text-text-secondary">
                  {a.dealCode}
                </span>
              )}
              {a.attachments && a.attachments > 0 && (
                <span className="inline-flex items-center gap-0.5 text-[10px] text-text-muted">
                  <Paperclip size={10} />
                  {a.attachments}
                </span>
              )}
            </div>

            <h4 className="text-sm font-bold text-text leading-tight">{a.title}</h4>
            <p className="text-sm text-text-secondary mt-1 leading-snug line-clamp-2">
              {a.description}
            </p>

            <div className="flex items-center gap-3 mt-2 text-[11px] text-text-muted flex-wrap">
              <span className="inline-flex items-center gap-1">
                <Building2 size={11} />
                <span className="font-semibold text-text">{a.customer}</span>
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                {a.contact}
              </span>
              {a.durationMin !== undefined && (
                <>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={10} />
                    {a.durationMin === 0 ? "—" : `${a.durationMin}p`}
                  </span>
                </>
              )}
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Avatar name={a.ownerName} size="sm" />
                <span className="font-semibold">{a.ownerName}</span>
              </span>
            </div>

            {/* Next step */}
            {a.nextStep && (
              <div className="mt-3 pt-3 border-t border-border flex items-center gap-2 text-xs">
                <ArrowRight size={13} className="text-warning flex-shrink-0" />
                <span className="text-text-muted">Bước tiếp:</span>
                <span className="font-bold text-text flex-1 truncate">{a.nextStep}</span>
                {a.nextStepDate && (
                  <span className="text-[10px] font-bold text-warning whitespace-nowrap">
                    <Calendar size={10} className="inline mr-0.5" />
                    {a.nextStepDate.split("-").reverse().slice(0, 2).join("/")}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Time */}
          <div className="text-right text-[10px] text-text-muted whitespace-nowrap flex-shrink-0">
            <div className="font-bold text-text num">
              {a.timestamp.split("T")[1].slice(0, 5)}
            </div>
            <div>{formatRelative(a.timestamp)}</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border p-4 luxury-edge"
      style={{
        background: `radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div aria-hidden className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-15" style={{ background: color }} />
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
        <div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-text-muted">{label}</div>
          <div className="num text-2xl font-bold leading-none mt-1" style={{ color }}>{value}</div>
        </div>
      </div>
    </div>
  );
}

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
        "inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap",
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
      {Icon && <Icon size={12} />}
      {label}
    </button>
  );
}
