"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  AlertTriangle,
  ClipboardCheck,
  GraduationCap,
  CheckSquare,
  UserSquare2,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SubTab {
  href: string;
  label: string;
  icon: LucideIcon;
  match: (path: string) => boolean;
  color: string;
  badge?: string;
}

const TABS: SubTab[] = [
  {
    href: "/hse",
    label: "Tổng quan",
    icon: LayoutGrid,
    match: (p) => p === "/hse",
    color: "#EF4444",
  },
  {
    href: "/hse/incidents",
    label: "Sự cố",
    icon: AlertTriangle,
    match: (p) => p.startsWith("/hse/incidents"),
    color: "#DC2626",
    badge: "3",
  },
  {
    href: "/hse/checklist",
    label: "Checklist",
    icon: ClipboardCheck,
    match: (p) => p.startsWith("/hse/checklist"),
    color: "#F59E0B",
  },
  {
    href: "/hse/training",
    label: "Đào tạo & PPE",
    icon: GraduationCap,
    match: (p) => p.startsWith("/hse/training"),
    color: "#A855F7",
  },
  {
    href: "/hse/tasks",
    label: "Việc cần làm",
    icon: CheckSquare,
    match: (p) => p.startsWith("/hse/tasks"),
    color: "#F97316",
  },
  {
    href: "/khach-hang?from=hse",
    label: "Khách hàng",
    icon: UserSquare2,
    match: (p) => p.startsWith("/khach-hang"),
    color: "#16A34A",
  },
];

export function HseSubNav() {
  const pathname = usePathname();
  return (
    <div className="bg-surface border border-border rounded-xl shadow-sm mb-6 p-1.5">
      <div className="flex items-center gap-1 overflow-x-auto">
        {TABS.map((t) => {
          const isActive = t.match(pathname);
          const Icon = t.icon;
          return (
            <Link
              key={t.href}
              href={t.href}
              className={cn(
                "relative flex items-center gap-2 px-4 h-10 rounded-lg text-sm font-bold transition-all whitespace-nowrap",
                isActive
                  ? "text-white shadow-sm"
                  : "text-text-secondary hover:bg-surface-2 hover:text-text"
              )}
              style={
                isActive
                  ? {
                      background: `linear-gradient(135deg, ${t.color}, ${t.color}DD)`,
                      boxShadow: `0 4px 12px -2px ${t.color}55`,
                    }
                  : undefined
              }
            >
              <Icon size={16} strokeWidth={2.2} />
              <span>{t.label}</span>
              {t.badge && (
                <span
                  className={cn(
                    "inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold",
                    isActive ? "bg-white/25 text-white" : "bg-danger text-white"
                  )}
                >
                  {t.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
