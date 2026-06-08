import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-sm h-[22px] px-2 text-xs font-medium",
  {
    variants: {
      variant: {
        success: "bg-success-bg text-success",
        warning: "bg-warning-bg text-warning",
        danger: "bg-danger-bg text-danger",
        info: "bg-info-bg text-info",
        neutral: "bg-surface-2 text-text-muted",
        primary: "bg-primary-100 text-primary-700",
      },
    },
    defaultVariants: { variant: "primary" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

export function Badge({ className, variant, dot = true, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props}>
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-90" aria-hidden />
      )}
      {children}
    </span>
  );
}

// Status mapping helper for ERP document statuses
export type DocumentStatus =
  | "draft"
  | "pending"
  | "approved"
  | "rejected"
  | "canceled"
  | "done";

const STATUS_MAP: Record<
  DocumentStatus,
  { label: string; variant: BadgeProps["variant"] }
> = {
  draft: { label: "Nháp", variant: "info" },
  pending: { label: "Chờ duyệt", variant: "warning" },
  approved: { label: "Đã duyệt", variant: "success" },
  rejected: { label: "Từ chối", variant: "danger" },
  canceled: { label: "Đã hủy", variant: "neutral" },
  done: { label: "Hoàn thành", variant: "success" },
};

export function StatusBadge({ status }: { status: DocumentStatus }) {
  const cfg = STATUS_MAP[status];
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>;
}
