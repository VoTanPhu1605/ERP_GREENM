"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Building2,
  Hammer,
  Trophy,
  Users2,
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
}

const TABS: SubTab[] = [
  {
    href: "/construction",
    label: "Tổng quan",
    icon: LayoutGrid,
    match: (p) => p === "/construction",
    color: "#F97316",
  },
  {
    href: "/construction/projects",
    label: "Dự án",
    icon: Building2,
    match: (p) => p.startsWith("/construction/projects"),
    color: "#0EA5E9",
  },
  {
    href: "/construction/progress",
    label: "Tiến độ",
    icon: Hammer,
    match: (p) => p.startsWith("/construction/progress"),
    color: "#16A34A",
  },
  {
    href: "/construction/tasks",
    label: "Việc cần làm",
    icon: CheckSquare,
    match: (p) => p.startsWith("/construction/tasks"),
    color: "#FB923C",
  },
  {
    href: "/construction/bids",
    label: "Đấu thầu",
    icon: Trophy,
    match: (p) => p.startsWith("/construction/bids"),
    color: "#D97706",
  },
  {
    href: "/construction/subcontractors",
    label: "Nhà thầu phụ",
    icon: Users2,
    match: (p) => p.startsWith("/construction/subcontractors"),
    color: "#A855F7",
  },
  {
    href: "/khach-hang?from=construction",
    label: "Khách hàng",
    icon: UserSquare2,
    match: (p) => p.startsWith("/khach-hang"),
    color: "#16A34A",
  },
];

export function ConstructionSubNav() {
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
            </Link>
          );
        })}
      </div>
    </div>
  );
}
