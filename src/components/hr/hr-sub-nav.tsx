"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  UsersRound,
  Clock,
  Wallet,
  CalendarRange,
  CheckSquare,
  Plug,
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
    href: "/hr",
    label: "Tổng quan",
    icon: LayoutGrid,
    match: (p) => p === "/hr",
    color: "#3B82F6",
  },
  {
    href: "/hr/employees",
    label: "Nhân viên",
    icon: UsersRound,
    match: (p) => p.startsWith("/hr/employees"),
    color: "#0EA5E9",
  },
  {
    href: "/hr/attendance",
    label: "Chấm công",
    icon: Clock,
    match: (p) => p.startsWith("/hr/attendance"),
    color: "#16A34A",
  },
  {
    href: "/hr/payroll",
    label: "Bảng lương",
    icon: Wallet,
    match: (p) => p.startsWith("/hr/payroll"),
    color: "#A855F7",
  },
  {
    href: "/hr/leaves",
    label: "Đơn từ",
    icon: CalendarRange,
    match: (p) => p.startsWith("/hr/leaves"),
    color: "#F59E0B",
    badge: "4",
  },
  {
    href: "/hr/tasks",
    label: "Việc cần làm",
    icon: CheckSquare,
    match: (p) => p.startsWith("/hr/tasks"),
    color: "#F97316",
  },
  {
    href: "/hr/integrations",
    label: "Tích hợp",
    icon: Plug,
    match: (p) => p.startsWith("/hr/integrations"),
    color: "#EC4899",
    badge: "3",
  },
  {
    href: "/khach-hang?from=hr",
    label: "Khách hàng",
    icon: UserSquare2,
    match: (p) => p.startsWith("/khach-hang"),
    color: "#0F766E",
  },
];

export function HrSubNav() {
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
                    isActive ? "bg-white/25 text-white" : "bg-warning text-white"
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
