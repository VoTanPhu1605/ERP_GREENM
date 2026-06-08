"use client";

import {
  Briefcase,
  Users,
  Phone,
  MapPin,
  Flag,
  Wrench,
  Settings2,
  ClipboardCheck,
  FileBarChart,
  AlertTriangle,
  Package,
  UserPlus,
  GraduationCap,
  FileSignature,
  Wallet,
  CalendarCheck,
  Cake,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { TaskType, TaskStatus, TaskPriority } from "@/lib/mock-data";

// ============== TYPE ==============
export const TYPE_CONFIG: Record<
  TaskType,
  { label: string; icon: LucideIcon; color: string; bg: string }
> = {
  task: {
    label: "Việc",
    icon: Briefcase,
    color: "#475569",
    bg: "bg-surface-3 text-text-secondary",
  },
  meeting: {
    label: "Họp",
    icon: Users,
    color: "#0EA5E9",
    bg: "bg-info-bg text-info",
  },
  call: {
    label: "Gọi",
    icon: Phone,
    color: "#16A34A",
    bg: "bg-primary-100 text-primary-700",
  },
  "site-visit": {
    label: "Khảo sát",
    icon: MapPin,
    color: "#F97316",
    bg: "bg-warning-bg text-warning",
  },
  deadline: {
    label: "Deadline",
    icon: Flag,
    color: "#DC2626",
    bg: "bg-danger-bg text-danger",
  },
  // ===== Construction-specific =====
  installation: {
    label: "Thi công",
    icon: Wrench,
    color: "#F97316",
    bg: "bg-warning-bg text-warning",
  },
  tc: {
    label: "T&C",
    icon: Settings2,
    color: "#16A34A",
    bg: "bg-success-bg text-success",
  },
  handover: {
    label: "Nghiệm thu",
    icon: ClipboardCheck,
    color: "#D97706",
    bg: "bg-warning-bg text-warning",
  },
  report: {
    label: "Báo cáo",
    icon: FileBarChart,
    color: "#0EA5E9",
    bg: "bg-info-bg text-info",
  },
  incident: {
    label: "Sự cố",
    icon: AlertTriangle,
    color: "#DC2626",
    bg: "bg-danger-bg text-danger",
  },
  material: {
    label: "Vật tư",
    icon: Package,
    color: "#A855F7",
    bg: "bg-[#F3E8FF] text-[#7E22CE]",
  },
  // ===== HR-specific =====
  review: {
    label: "Đánh giá",
    icon: ClipboardCheck,
    color: "#0EA5E9",
    bg: "bg-info-bg text-info",
  },
  interview: {
    label: "Phỏng vấn",
    icon: Users,
    color: "#0EA5E9",
    bg: "bg-info-bg text-info",
  },
  onboarding: {
    label: "Onboarding",
    icon: UserPlus,
    color: "#16A34A",
    bg: "bg-primary-100 text-primary-700",
  },
  training: {
    label: "Đào tạo",
    icon: GraduationCap,
    color: "#A855F7",
    bg: "bg-[#F3E8FF] text-[#7E22CE]",
  },
  contract: {
    label: "Hợp đồng",
    icon: FileSignature,
    color: "#D97706",
    bg: "bg-warning-bg text-warning",
  },
  "payroll-task": {
    label: "Tính lương",
    icon: Wallet,
    color: "#16A34A",
    bg: "bg-success-bg text-success",
  },
  "leave-approval": {
    label: "Duyệt đơn",
    icon: CalendarCheck,
    color: "#F97316",
    bg: "bg-warning-bg text-warning",
  },
  anniversary: {
    label: "Sinh nhật",
    icon: Cake,
    color: "#EC4899",
    bg: "bg-[#FCE7F3] text-[#BE185D]",
  },
};

// ============== STATUS ==============
export const STATUS_CONFIG: Record<
  TaskStatus,
  { label: string; color: string; bg: string; dot: string }
> = {
  todo: {
    label: "Chưa làm",
    color: "text-text-secondary",
    bg: "bg-surface-2",
    dot: "bg-text-muted",
  },
  doing: {
    label: "Đang làm",
    color: "text-warning",
    bg: "bg-warning-bg",
    dot: "bg-warning",
  },
  review: {
    label: "Chờ duyệt",
    color: "text-info",
    bg: "bg-info-bg",
    dot: "bg-info",
  },
  done: {
    label: "Hoàn thành",
    color: "text-success",
    bg: "bg-success-bg",
    dot: "bg-success",
  },
  blocked: {
    label: "Bị chặn",
    color: "text-danger",
    bg: "bg-danger-bg",
    dot: "bg-danger",
  },
};

// ============== PRIORITY ==============
export const PRIORITY_CONFIG: Record<
  TaskPriority,
  { label: string; color: string; bg: string; dot: string }
> = {
  high: {
    label: "Cao",
    color: "text-danger",
    bg: "bg-danger-bg",
    dot: "bg-danger",
  },
  medium: {
    label: "Trung bình",
    color: "text-warning",
    bg: "bg-warning-bg",
    dot: "bg-warning",
  },
  low: {
    label: "Thấp",
    color: "text-info",
    bg: "bg-info-bg",
    dot: "bg-info",
  },
};

// ============== PROGRESS BAR ==============
export function ProgressBar({
  value,
  status,
  className,
}: {
  value?: number;
  status: TaskStatus;
  className?: string;
}) {
  const v = value ?? (status === "done" ? 100 : 0);
  const color =
    status === "done"
      ? "bg-success"
      : status === "blocked"
      ? "bg-danger"
      : status === "review"
      ? "bg-info"
      : status === "doing"
      ? "bg-warning"
      : "bg-text-subtle";

  return (
    <div className={cn("w-full h-1.5 bg-surface-3 rounded-full overflow-hidden", className)}>
      <div
        className={cn("h-full transition-all duration-500 ease-out-snap rounded-full", color)}
        style={{ width: `${v}%` }}
        role="progressbar"
        aria-valuenow={v}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
}

// ============== STATUS PILL ==============
export function StatusPill({ status }: { status: TaskStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 h-5 rounded text-[11px] font-semibold",
        cfg.bg,
        cfg.color
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", cfg.dot)} />
      {cfg.label}
    </span>
  );
}

// ============== TYPE PILL ==============
export function TypePill({ type }: { type?: TaskType }) {
  if (!type) return null;
  const cfg = TYPE_CONFIG[type];
  const Icon = cfg.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-1.5 h-5 rounded text-[10px] font-semibold",
        cfg.bg
      )}
    >
      <Icon size={10} />
      {cfg.label}
    </span>
  );
}

// ============== Format time ==============
export function formatTimeRange(start?: string, end?: string): string {
  if (!start) return "Cả ngày";
  if (!end) return start;
  return `${start} – ${end}`;
}
