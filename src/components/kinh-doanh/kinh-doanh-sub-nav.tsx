"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  UserSquare2,
  Target,
  FileText,
  CheckSquare,
  Kanban,
  FileSignature,
  Activity,
  BarChart3,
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
    href: "/kinh-doanh",
    label: "Tổng quan",
    icon: LayoutGrid,
    match: (p) => p === "/kinh-doanh",
    color: "#16A34A",
  },
  {
    href: "/kinh-doanh/customers",
    label: "Khách hàng",
    icon: UserSquare2,
    match: (p) => p.startsWith("/kinh-doanh/customers"),
    color: "#22C55E",
  },
  {
    href: "/kinh-doanh/leads",
    label: "Cơ hội",
    icon: Target,
    match: (p) => p.startsWith("/kinh-doanh/leads"),
    color: "#0EA5E9",
  },
  {
    href: "/kinh-doanh/pipeline",
    label: "Pipeline",
    icon: Kanban,
    match: (p) => p.startsWith("/kinh-doanh/pipeline"),
    color: "#A855F7",
  },
  {
    href: "/kinh-doanh/quotations",
    label: "Báo giá",
    icon: FileText,
    match: (p) => p.startsWith("/kinh-doanh/quotations"),
    color: "#F59E0B",
  },
  {
    href: "/kinh-doanh/contracts",
    label: "Hợp đồng",
    icon: FileSignature,
    match: (p) => p.startsWith("/kinh-doanh/contracts"),
    color: "#EC4899",
  },
  {
    href: "/kinh-doanh/activities",
    label: "Hoạt động",
    icon: Activity,
    match: (p) => p.startsWith("/kinh-doanh/activities"),
    color: "#0F766E",
  },
  {
    href: "/kinh-doanh/reports",
    label: "Báo cáo",
    icon: BarChart3,
    match: (p) => p.startsWith("/kinh-doanh/reports"),
    color: "#DC2626",
  },
  {
    href: "/kinh-doanh/tasks",
    label: "Việc cần làm",
    icon: CheckSquare,
    match: (p) => p.startsWith("/kinh-doanh/tasks"),
    color: "#F97316",
  },
];

export function KinhDoanhSubNav() {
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
