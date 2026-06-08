"use client";

import Link from "next/link";
import {
  UserPlus,
  Target,
  FileText,
  CheckSquare,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickActionProps {
  href: string;
  label: string;
  icon: LucideIcon;
  gradient: { from: string; to: string };
  shortcut?: string;
}

const ACTIONS: QuickActionProps[] = [
  {
    href: "/kinh-doanh/customers",
    label: "Khách hàng mới",
    icon: UserPlus,
    gradient: { from: "#22C55E", to: "#15803D" },
    shortcut: "C",
  },
  {
    href: "/kinh-doanh/leads",
    label: "Cơ hội mới",
    icon: Target,
    gradient: { from: "#0EA5E9", to: "#0369A1" },
    shortcut: "L",
  },
  {
    href: "/kinh-doanh/quotations/new",
    label: "Tạo báo giá",
    icon: FileText,
    gradient: { from: "#F59E0B", to: "#B45309" },
    shortcut: "Q",
  },
  {
    href: "/kinh-doanh/tasks",
    label: "Việc cần làm",
    icon: CheckSquare,
    gradient: { from: "#A855F7", to: "#7E22CE" },
    shortcut: "T",
  },
  {
    href: "#",
    label: "Gọi điện KH",
    icon: Phone,
    gradient: { from: "#EC4899", to: "#BE185D" },
  },
];

export function QuickActions() {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
          ⚡ Hành động nhanh
        </h3>
        <span className="text-xs text-text-muted">
          Bấm phím tắt để tạo nhanh
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {ACTIONS.map((a) => (
          <QuickActionCard key={a.label} {...a} />
        ))}
      </div>
    </div>
  );
}

function QuickActionCard({ href, label, icon: Icon, gradient, shortcut }: QuickActionProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-surface",
        "transition-all duration-300 ease-out-snap",
        "hover:border-transparent hover:-translate-y-0.5 hover:shadow-lg"
      )}
    >
      {/* Gradient overlay on hover */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(135deg, ${gradient.from}10, ${gradient.to}05)`,
        }}
      />

      {/* Decorative glow blob */}
      <div
        aria-hidden
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"
        style={{ background: gradient.from }}
      />

      <div className="relative flex items-center gap-3 p-4">
        <div
          className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0 transition-transform duration-300 ease-out-snap group-hover:scale-110 group-hover:rotate-3"
          style={{
            background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
            boxShadow: `0 4px 12px -2px ${gradient.from}50`,
          }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-text leading-tight">
            {label}
          </div>
          {shortcut && (
            <div className="flex items-center gap-1 mt-0.5">
              <kbd className="text-[10px] font-mono text-text-muted bg-surface-2 border border-border px-1 rounded">
                {shortcut}
              </kbd>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
