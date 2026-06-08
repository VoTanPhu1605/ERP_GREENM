"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Inbox,
  Sparkles,
  Settings,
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
  { href: "/mail", label: "Tổng quan", icon: LayoutGrid, match: (p) => p === "/mail", color: "#0078D4" },
  { href: "/mail/inbox", label: "Hộp thư", icon: Inbox, match: (p) => p.startsWith("/mail/inbox"), color: "#0EA5E9", badge: "18" },
  { href: "/mail/auto-tasks", label: "AI bóc tách", icon: Sparkles, match: (p) => p.startsWith("/mail/auto-tasks"), color: "#A855F7", badge: "5" },
  { href: "/mail/settings", label: "Cài đặt M365", icon: Settings, match: (p) => p.startsWith("/mail/settings"), color: "#16A34A" },
  { href: "/khach-hang?from=mail", label: "Khách hàng", icon: UserSquare2, match: (p) => p.startsWith("/khach-hang"), color: "#F59E0B" },
];

export function MailSubNav() {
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
                    isActive ? "bg-white/25 text-white" : "bg-info text-white"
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
