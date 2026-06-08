"use client";

import { useState, useMemo } from "react";
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  X,
  Edit,
  Mail,
  ArrowRight,
  Bell,
  AlertTriangle,
  Filter,
  Search,
  Building2,
  Phone,
  ListTodo,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MAIL_EXTRACTED_TASKS,
  type MailExtractedTask,
  type ExtractTaskStatus,
} from "@/lib/mock-data";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  ExtractTaskStatus,
  { label: string; color: string; icon: LucideIcon }
> = {
  pending: { label: "Chờ duyệt", color: "#F59E0B", icon: AlertTriangle },
  accepted: { label: "Đã thêm vào todolist", color: "#16A34A", icon: CheckCircle2 },
  rejected: { label: "Đã bỏ qua", color: "#94A3B8", icon: X },
  modified: { label: "Đã sửa & thêm", color: "#0EA5E9", icon: Edit },
};

const TYPE_CONFIG: Record<
  string,
  { label: string; color: string; icon: LucideIcon }
> = {
  meeting: { label: "Họp", color: "#0EA5E9", icon: Users },
  call: { label: "Gọi", color: "#16A34A", icon: Phone },
  deadline: { label: "Deadline", color: "#DC2626", icon: AlertTriangle },
  "site-visit": { label: "Khảo sát", color: "#F97316", icon: MapPin },
  task: { label: "Việc", color: "#94A3B8", icon: ListTodo },
};

export default function MailAutoTasksPage() {
  const [statusFilter, setStatusFilter] = useState<string>("pending");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return MAIL_EXTRACTED_TASKS.filter((t) => {
      if (statusFilter !== "all" && t.status !== statusFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          t.emailSubject.toLowerCase().includes(q) ||
          t.emailFrom.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [statusFilter, query]);

  const stats = {
    pending: MAIL_EXTRACTED_TASKS.filter((t) => t.status === "pending").length,
    accepted: MAIL_EXTRACTED_TASKS.filter((t) => t.status === "accepted").length,
    rejected: MAIL_EXTRACTED_TASKS.filter((t) => t.status === "rejected").length,
    avgConfidence: Math.round(
      MAIL_EXTRACTED_TASKS.reduce((s, t) => s + t.aiConfidence, 0) /
        MAIL_EXTRACTED_TASKS.length
    ),
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-white"
              style={{ background: "linear-gradient(135deg, #A855F7, #7E22CE)" }}
            >
              <Sparkles size={10} strokeWidth={2.5} />
              AI POWERED
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gradient-luxury inline-block">
            AI bóc tách công việc từ Email
          </h1>
          <p className="text-md text-text-muted mt-1">
            AI tự động phát hiện lịch họp, hẹn, deadline từ email M365 → đề xuất
            thêm vào todolist + bật thông báo.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {stats.pending > 0 && (
            <Button>
              <CheckCircle2 size={16} />
              Duyệt tất cả ({stats.pending})
            </Button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Stat
          icon={AlertTriangle}
          label="Chờ duyệt"
          value={stats.pending}
          color="#F59E0B"
          pulse={stats.pending > 0}
        />
        <Stat icon={CheckCircle2} label="Đã thêm vào todolist" value={stats.accepted} color="#16A34A" />
        <Stat icon={X} label="Đã bỏ qua" value={stats.rejected} color="#94A3B8" />
        <Stat icon={Sparkles} label="AI accuracy" value={`${stats.avgConfidence}%`} color="#A855F7" textValue />
      </div>

      {/* Featured explainer */}
      <Card variant="luxury" className="mb-6 overflow-hidden">
        <div
          className="relative p-5"
          style={{
            background:
              "linear-gradient(135deg, rgba(168,85,247,0.06), rgba(168,85,247,0.02))",
          }}
        >
          <span
            aria-hidden
            className="absolute -top-12 -right-12 w-44 h-44 rounded-full blur-3xl opacity-25"
            style={{ background: "#A855F7" }}
          />
          <div className="relative flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl grid place-items-center text-white shadow-md"
                style={{ background: "linear-gradient(135deg, #0078D4, #005A9E)" }}
              >
                <Mail size={20} strokeWidth={2.3} />
              </div>
              <ArrowRight size={24} className="text-text-muted" />
              <div
                className="w-12 h-12 rounded-xl grid place-items-center text-white shadow-md"
                style={{ background: "linear-gradient(135deg, #A855F7, #7E22CE)" }}
              >
                <Sparkles size={20} strokeWidth={2.3} />
              </div>
              <ArrowRight size={24} className="text-text-muted" />
              <div
                className="w-12 h-12 rounded-xl grid place-items-center text-white shadow-md"
                style={{ background: "linear-gradient(135deg, #16A34A, #15803D)" }}
              >
                <ListTodo size={20} strokeWidth={2.3} />
              </div>
              <ArrowRight size={24} className="text-text-muted" />
              <div
                className="w-12 h-12 rounded-xl grid place-items-center text-white shadow-md"
                style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)" }}
              >
                <Bell size={20} strokeWidth={2.3} />
              </div>
            </div>
            <div className="flex-1 min-w-[280px]">
              <h3 className="text-md font-bold text-text leading-tight">
                Cách hoạt động: Email → AI phân tích → Tạo task → Nhắc nhở
              </h3>
              <p className="text-sm text-text-secondary mt-1 leading-snug">
                Mỗi email mới đến hộp thư M365 sẽ được AI phân tích trong 1-2
                giây để bóc tách lịch họp, deadline, yêu cầu. Bạn duyệt 1 lần,
                task tự xuất hiện trong todolist và sẽ có thông báo trước giờ
                hẹn.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Filter */}
      <Card variant="luxury" className="mb-6">
        <div className="p-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Tìm theo tiêu đề task, email, người gửi..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-2 border border-border text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary-500"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <FilterPill
              active={statusFilter === "all"}
              onClick={() => setStatusFilter("all")}
              label="Tất cả"
            />
            {(Object.keys(STATUS_CONFIG) as ExtractTaskStatus[]).map((k) => {
              const c = STATUS_CONFIG[k];
              return (
                <FilterPill
                  key={k}
                  active={statusFilter === k}
                  onClick={() => setStatusFilter(k)}
                  label={c.label}
                  color={c.color}
                  icon={c.icon}
                />
              );
            })}
          </div>
        </div>
      </Card>

      {/* Tasks list */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <Card variant="luxury" className="p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-surface-3 grid place-items-center">
              <Sparkles size={22} className="text-text-muted" />
            </div>
            <p className="text-sm text-text-muted">
              Không có task AI bóc tách nào khớp bộ lọc.
            </p>
          </Card>
        ) : (
          filtered.map((t) => <ExtractedTaskCard key={t.id} task={t} />)
        )}
      </div>
    </div>
  );
}

function ExtractedTaskCard({ task: t }: { task: MailExtractedTask }) {
  const status = STATUS_CONFIG[t.status];
  const type = TYPE_CONFIG[t.taskType];
  const StatusIcon = status.icon;
  const TypeIcon = type.icon;

  const isHighConfidence = t.aiConfidence >= 90;

  return (
    <Card
      variant="luxury"
      className={cn(
        "overflow-hidden transition-all",
        t.status === "pending" && "border-l-4"
      )}
      style={t.status === "pending" ? { borderLeftColor: type.color } : undefined}
    >
      {/* Source email banner */}
      <div className="px-5 py-2.5 bg-bg-subtle border-b border-border flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 text-xs min-w-0">
          <Mail size={13} className="text-info flex-shrink-0" />
          <span className="text-text-muted">Email từ:</span>
          <span className="font-bold text-text truncate">{t.emailFrom}</span>
          <span className="text-text-muted">·</span>
          <span className="text-text-muted truncate">
            {t.emailSubject}
          </span>
        </div>
        <span className="text-[10px] text-text-muted whitespace-nowrap">
          AI tách lúc {formatRelative(t.detectedAt)}
        </span>
      </div>

      <div className="p-5 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5">
        {/* Left: task details */}
        <div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider text-white"
              style={{
                background: `linear-gradient(135deg, ${type.color}, ${type.color}DD)`,
              }}
            >
              <TypeIcon size={11} strokeWidth={2.5} />
              {type.label}
            </span>
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold"
              style={{ background: `${status.color}15`, color: status.color }}
            >
              <StatusIcon size={11} strokeWidth={2.5} />
              {status.label}
            </span>
            {t.priority === "high" && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-danger-bg text-danger">
                ⚠ Ưu tiên cao
              </span>
            )}
            <span
              className={cn(
                "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ml-auto",
                isHighConfidence ? "bg-success-bg text-success" : "bg-warning-bg text-warning"
              )}
            >
              <Sparkles size={10} strokeWidth={2.5} />
              {t.aiConfidence}% confidence
            </span>
          </div>

          <h3 className="text-lg font-bold text-text leading-tight">
            {t.title}
          </h3>
          <p className="text-sm text-text-secondary mt-2 leading-snug">
            {t.description}
          </p>

          {/* Extracted fields */}
          <div className="grid grid-cols-2 gap-3 mt-4 p-3 rounded-lg bg-bg-subtle border border-border">
            <ExtractField
              icon={Calendar}
              label="Ngày"
              value={t.dueDate.split("-").reverse().join("/")}
              color={type.color}
            />
            {t.dueTime && (
              <ExtractField
                icon={Clock}
                label="Giờ"
                value={`${t.dueTime}${t.endTime ? ` – ${t.endTime}` : ""}`}
                color={type.color}
              />
            )}
            {t.location && (
              <ExtractField
                icon={MapPin}
                label="Địa điểm"
                value={t.location}
                color={type.color}
                className="col-span-2"
              />
            )}
            {t.participants && t.participants.length > 0 && (
              <ExtractField
                icon={Users}
                label="Tham gia"
                value={t.participants.join(", ")}
                color={type.color}
                className="col-span-2"
              />
            )}
            {t.linkedCustomer && (
              <ExtractField
                icon={Building2}
                label="Khách hàng"
                value={t.linkedCustomer}
                color={type.color}
              />
            )}
            {t.linkedProject && (
              <ExtractField
                icon={Building2}
                label="Dự án"
                value={t.linkedProject}
                color={type.color}
              />
            )}
            <ExtractField
              icon={Bell}
              label="Reminder trước"
              value={
                t.suggestedReminder >= 1440
                  ? `${t.suggestedReminder / 1440} ngày`
                  : t.suggestedReminder >= 60
                    ? `${t.suggestedReminder / 60} giờ`
                    : `${t.suggestedReminder} phút`
              }
              color={type.color}
            />
          </div>
        </div>

        {/* Right: actions */}
        <div className="lg:border-l lg:border-border lg:pl-5">
          {t.status === "pending" ? (
            <>
              <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted mb-2">
                AI đề xuất hành động
              </div>
              <div className="space-y-2">
                <Button className="w-full">
                  <CheckCircle2 size={14} />
                  Duyệt & thêm vào todolist
                </Button>
                <Button variant="ghost" className="w-full">
                  <Edit size={14} />
                  Sửa trước khi thêm
                </Button>
                <Button variant="ghost" className="w-full">
                  <X size={14} />
                  Bỏ qua
                </Button>
                <Button variant="ghost" className="w-full">
                  <Mail size={14} />
                  Mở email gốc
                </Button>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-[10px] uppercase tracking-wider font-bold text-text-muted mb-1.5">
                  Cảnh báo sẽ gửi:
                </div>
                <ul className="text-[11px] text-text-secondary space-y-0.5">
                  <li className="flex items-center gap-1.5">
                    <Bell size={9} className="text-warning" />
                    Push notification web
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Bell size={9} className="text-warning" />
                    Email reminder M365
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Bell size={9} className="text-warning" />
                    Zalo OA (nếu đăng ký)
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <div className="space-y-2">
              <div
                className="rounded-lg p-3 text-center"
                style={{
                  background: `${status.color}10`,
                  border: `1px solid ${status.color}30`,
                }}
              >
                <StatusIcon
                  size={24}
                  className="mx-auto mb-2"
                  style={{ color: status.color }}
                />
                <div
                  className="text-sm font-bold"
                  style={{ color: status.color }}
                >
                  {status.label}
                </div>
                {t.status === "accepted" && (
                  <div className="text-[10px] text-text-muted mt-1">
                    Task đã có trong todolist
                  </div>
                )}
              </div>
              {t.status === "accepted" && (
                <Button variant="ghost" className="w-full">
                  Xem trong todolist →
                </Button>
              )}
              <Button variant="ghost" className="w-full">
                <Mail size={14} />
                Mở email gốc
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

function ExtractField({
  icon: Icon,
  label,
  value,
  color,
  className,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  color: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div
        className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold mb-0.5"
        style={{ color }}
      >
        <Icon size={10} />
        {label}
      </div>
      <div className="text-sm font-bold text-text">{value}</div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  color,
  pulse,
  textValue,
}: {
  icon: LucideIcon;
  label: string;
  value: number | string;
  color: string;
  pulse?: boolean;
  textValue?: boolean;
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
            className={cn("font-bold leading-none mt-1", textValue ? "text-2xl" : "num text-2xl")}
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
      {Icon && <Icon size={12} strokeWidth={2.5} />}
      {label}
    </button>
  );
}
