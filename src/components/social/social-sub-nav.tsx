"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Newspaper,
  UserCircle,
  Users2,
  MessageSquare,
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
    href: "/social",
    label: "Bảng tin",
    icon: Newspaper,
    match: (p) => p === "/social",
    color: "#A855F7",
  },
  {
    href: "/social/profile",
    label: "Trang cá nhân",
    icon: UserCircle,
    match: (p) => p.startsWith("/social/profile"),
    color: "#22C55E",
  },
  {
    href: "/social/groups",
    label: "Cộng đồng",
    icon: Users2,
    match: (p) => p.startsWith("/social/groups"),
    color: "#F97316",
  },
  {
    href: "/social/messages",
    label: "Tin nhắn",
    icon: MessageSquare,
    match: (p) => p.startsWith("/social/messages"),
    color: "#0EA5E9",
  },
];

export function SocialSubNav() {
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
