"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useMemo } from "react";
import {
  Bell,
  Sparkles,
  CalendarCheck,
  AlertTriangle,
  AlertCircle,
  Target,
  Wallet,
  Settings,
  CheckCircle2,
  X,
  Filter,
  type LucideIcon,
} from "lucide-react";
import {
  MAIL_EXTRACTED_TASKS,
  HR_LEAVE_REQUESTS,
  HSE_INCIDENTS,
  PIPELINE_DEALS,
  CRM_CONTRACTS,
  OPS_MAINTENANCE,
  HSE_CERTIFICATIONS,
} from "@/lib/mock-data";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  source: "mail" | "hr" | "hse" | "sales" | "contract" | "ops";
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  timestamp: string;
  href: string;
  icon: LucideIcon;
  color: string;
  category: string;
}

const SOURCE_CONFIG = {
  mail: { label: "Mail", color: "#0078D4" },
  hr: { label: "Nhân sự", color: "#3B82F6" },
  hse: { label: "HSE", color: "#DC2626" },
  sales: { label: "Kinh doanh", color: "#16A34A" },
  contract: { label: "Hợp đồng", color: "#EC4899" },
  ops: { label: "Vận hành", color: "#F97316" },
};

export function NotificationCenter() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "high">("all");
  const ref = useRef<HTMLDivElement>(null);

  // Build notifications from cross-module data
  const notifications = useMemo<Notification[]>(() => {
    const items: Notification[] = [];

    // 1. Mail AI extracted pending tasks
    MAIL_EXTRACTED_TASKS.filter((t) => t.status === "pending").forEach((t) => {
      items.push({
        id: `mail-${t.id}`,
        source: "mail",
        priority: t.priority,
        title: t.title,
        description: `Từ email · ${t.emailFrom} · ${t.aiConfidence}% confidence`,
        timestamp: t.detectedAt,
        href: "/mail/auto-tasks",
        icon: Sparkles,
        color: "#A855F7",
        category: "AI bóc tách task",
      });
    });

    // 2. HR pending leave requests
    HR_LEAVE_REQUESTS.filter((l) => l.status === "pending").forEach((l) => {
      items.push({
        id: `leave-${l.id}`,
        source: "hr",
        priority: l.type === "sick" ? "high" : "medium",
        title: `${l.employeeName} xin nghỉ ${l.days} ngày`,
        description: `${l.type === "annual" ? "Phép năm" : l.type === "sick" ? "Nghỉ ốm" : "Đơn từ"} · ${l.fromDate.split("-").reverse().slice(0, 2).join("/")} → ${l.toDate.split("-").reverse().slice(0, 2).join("/")}`,
        timestamp: l.submittedAt + "T08:00:00",
        href: "/hr/leaves",
        icon: CalendarCheck,
        color: "#F59E0B",
        category: "Đơn từ chờ duyệt",
      });
    });

    // 3. HSE open incidents
    HSE_INCIDENTS.filter((i) => i.status !== "closed").forEach((i) => {
      items.push({
        id: `inc-${i.id}`,
        source: "hse",
        priority: i.severity === "critical" || i.severity === "major" ? "high" : "medium",
        title: i.title,
        description: `${i.code} · ${i.location} · ${i.severity}`,
        timestamp: i.reportedAt,
        href: "/hse/incidents",
        icon: AlertTriangle,
        color: "#DC2626",
        category: "Sự cố HSE",
      });
    });

    // 4. Sales deals with overdue next action
    PIPELINE_DEALS.filter((d) => {
      if (["won", "lost"].includes(d.stage)) return false;
      if (!d.nextActionDue) return false;
      return new Date(d.nextActionDue) <= new Date("2026-05-13");
    }).forEach((d) => {
      items.push({
        id: `deal-${d.id}`,
        source: "sales",
        priority: d.riskLevel === "high" ? "high" : "medium",
        title: `Deal "${d.title}" cần follow-up`,
        description: `${d.customer} · ${(d.value / 1_000_000).toFixed(0)}M · ${d.nextAction}`,
        timestamp: d.nextActionDue + "T08:00:00",
        href: "/kinh-doanh/pipeline",
        icon: Target,
        color: "#0EA5E9",
        category: "Deal cần xử lý",
      });
    });

    // 5. Contracts with due payments
    CRM_CONTRACTS.forEach((c) => {
      c.paymentMilestones.filter((m) => m.status === "due" || m.status === "overdue").forEach((m) => {
        items.push({
          id: `pay-${c.id}-${m.id}`,
          source: "contract",
          priority: m.status === "overdue" ? "high" : "medium",
          title: `Đến hạn thu: ${m.name}`,
          description: `${c.customer} · ${c.code} · ${(m.amount / 1_000_000).toFixed(0)}M`,
          timestamp: m.dueDate + "T08:00:00",
          href: "/kinh-doanh/contracts",
          icon: Wallet,
          color: m.status === "overdue" ? "#DC2626" : "#F59E0B",
          category: "Lịch thu tiền",
        });
      });
    });

    // 6. Overdue maintenance
    OPS_MAINTENANCE.filter((m) => m.status === "overdue" || m.status === "scheduled").slice(0, 3).forEach((m) => {
      items.push({
        id: `mnt-${m.id}`,
        source: "ops",
        priority: m.status === "overdue" ? "high" : "low",
        title: `Bảo trì: ${m.assetName}`,
        description: `${m.code} · ${m.scheduledDate.split("-").reverse().slice(0, 2).join("/")}`,
        timestamp: m.scheduledDate + "T08:00:00",
        href: "/van-hanh/maintenance",
        icon: Settings,
        color: m.status === "overdue" ? "#DC2626" : "#94A3B8",
        category: "Bảo trì",
      });
    });

    // 7. Expiring certifications
    HSE_CERTIFICATIONS.filter((c) => c.status === "expiring-soon" || c.status === "expired").forEach((c) => {
      items.push({
        id: `cert-${c.id}`,
        source: "hse",
        priority: c.status === "expired" ? "high" : "medium",
        title: `Chứng chỉ ${c.status === "expired" ? "đã hết hạn" : "sắp hết"}: ${c.employeeName}`,
        description: `${c.certName} · ${c.status === "expired" ? `quá ${Math.abs(c.daysToExpiry)} ngày` : `còn ${c.daysToExpiry} ngày`}`,
        timestamp: "2026-05-12T08:00:00",
        href: "/hse/training",
        icon: AlertCircle,
        color: c.status === "expired" ? "#DC2626" : "#F59E0B",
        category: "Chứng chỉ",
      });
    });

    return items.sort((a, b) => {
      const pOrder = { high: 0, medium: 1, low: 2 };
      if (pOrder[a.priority] !== pOrder[b.priority]) return pOrder[a.priority] - pOrder[b.priority];
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });
  }, []);

  const filtered = useMemo(() => {
    if (filter === "high") return notifications.filter((n) => n.priority === "high");
    return notifications;
  }, [filter, notifications]);

  const highCount = notifications.filter((n) => n.priority === "high").length;

  // Click outside
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (open && ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  // Group by category
  const grouped = useMemo(() => {
    const map: Record<string, Notification[]> = {};
    filtered.forEach((n) => {
      if (!map[n.category]) map[n.category] = [];
      map[n.category].push(n);
    });
    return map;
  }, [filtered]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="relative w-9 h-9 rounded grid place-items-center text-text-secondary hover:bg-surface-2 hover:text-text transition-colors"
        aria-label="Thông báo"
      >
        <Bell size={18} />
        {notifications.length > 0 && (
          <span
            className={cn(
              "absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full grid place-items-center text-[9px] font-bold text-white ring-2 ring-surface",
              highCount > 0 ? "bg-danger animate-pulse" : "bg-warning"
            )}
          >
            {notifications.length > 99 ? "99+" : notifications.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-[420px] bg-surface rounded-xl shadow-luxury border border-border overflow-hidden flex flex-col max-h-[80vh]">
          {/* Header */}
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <div>
              <div className="text-md font-bold text-text">Thông báo</div>
              <div className="text-[11px] text-text-muted">
                <span className="num font-bold text-text">{notifications.length}</span> tổng ·{" "}
                <span className="text-danger font-bold">{highCount} ưu tiên cao</span>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-7 h-7 rounded grid place-items-center text-text-muted hover:bg-surface-2 hover:text-text"
            >
              <X size={14} />
            </button>
          </div>

          {/* Filter tabs */}
          <div className="px-3 py-2 border-b border-border bg-bg-subtle flex items-center gap-2">
            <button
              onClick={() => setFilter("all")}
              className={cn(
                "h-7 px-2.5 rounded text-xs font-bold transition-colors",
                filter === "all" ? "bg-primary-600 text-white shadow-sm" : "text-text-muted hover:bg-surface-2"
              )}
            >
              Tất cả ({notifications.length})
            </button>
            <button
              onClick={() => setFilter("high")}
              className={cn(
                "h-7 px-2.5 rounded text-xs font-bold transition-colors inline-flex items-center gap-1",
                filter === "high" ? "bg-danger text-white shadow-sm" : "text-text-muted hover:bg-surface-2"
              )}
            >
              <AlertTriangle size={11} />
              Ưu tiên cao ({highCount})
            </button>
            <button className="ml-auto text-[11px] font-bold text-primary-700 hover:underline">
              Đánh dấu đã đọc
            </button>
          </div>

          {/* Notifications list */}
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="p-12 text-center">
                <CheckCircle2 size={32} className="mx-auto mb-2 text-success" />
                <p className="text-sm text-text-muted">Không có thông báo nào</p>
              </div>
            ) : (
              Object.entries(grouped).map(([category, items]) => (
                <div key={category} className="mb-1">
                  <div className="px-4 pt-3 pb-1 text-[10px] uppercase tracking-wider font-bold text-text-muted">
                    {category} ({items.length})
                  </div>
                  {items.map((n) => (
                    <NotificationItem key={n.id} notification={n} onClose={() => setOpen(false)} />
                  ))}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t border-border bg-bg-subtle">
            <Link
              href="/admin/audit"
              onClick={() => setOpen(false)}
              className="text-xs font-bold text-primary-700 hover:underline"
            >
              Xem audit log đầy đủ →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function NotificationItem({
  notification: n,
  onClose,
}: {
  notification: Notification;
  onClose: () => void;
}) {
  const Icon = n.icon;
  const source = SOURCE_CONFIG[n.source];

  return (
    <Link
      href={n.href}
      onClick={onClose}
      className="flex items-start gap-3 px-4 py-2.5 hover:bg-surface-2/60 transition-colors border-l-2 border-transparent hover:border-l-primary-500"
    >
      <div
        className={cn(
          "w-9 h-9 rounded-lg grid place-items-center text-white flex-shrink-0",
          n.priority === "high" && "ring-2 ring-danger/30"
        )}
        style={{
          background: `linear-gradient(135deg, ${n.color}, ${n.color}CC)`,
          boxShadow: `0 4px 10px -3px ${n.color}55`,
        }}
      >
        <Icon size={14} strokeWidth={2.4} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
          <span
            className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider"
            style={{ background: `${source.color}15`, color: source.color }}
          >
            {source.label}
          </span>
          {n.priority === "high" && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-danger-bg text-danger animate-pulse">
              ⚠ Ưu tiên
            </span>
          )}
        </div>
        <div className="text-sm font-bold text-text leading-tight line-clamp-1">{n.title}</div>
        <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">{n.description}</div>
        <div className="text-[10px] text-text-muted mt-0.5">{formatRelative(n.timestamp)}</div>
      </div>
    </Link>
  );
}
