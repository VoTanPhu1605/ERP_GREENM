"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  Settings2,
  Workflow,
  CircleUser,
  Search,
  Bell,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { CURRENT_USER } from "@/lib/mock-data";
import logo from "@/img/logo.png";

interface TopTab {
  href: string;
  label: string;
  icon: LucideIcon;
  match: (path: string) => boolean;
}

const TABS: TopTab[] = [
  {
    href: "/home",
    label: "TRANG CHỦ",
    icon: Home,
    match: (p) => p === "/home" || p === "/",
  },
  {
    href: "/kinh-doanh",
    label: "CRM",
    icon: Users,
    match: (p) => p.startsWith("/kinh-doanh"),
  },
  {
    href: "/dashboard",
    label: "HỆ THỐNG ERP",
    icon: Settings2,
    match: (p) => p === "/dashboard" || p.startsWith("/construction") || p.startsWith("/hr") || p.startsWith("/hse"),
  },
  {
    href: "/social",
    label: "VẬN HÀNH",
    icon: Workflow,
    match: (p) => p.startsWith("/social"),
  },
  {
    href: "/workspace",
    label: "BÀN LÀM VIỆC",
    icon: CircleUser,
    match: (p) => p.startsWith("/workspace"),
  },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-border shadow-sm">
      <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link href="/home" className="flex-shrink-0">
          <Image
            src={logo}
            alt="Green Mark"
            height={36}
            priority
            className="h-9 w-auto"
          />
        </Link>

        {/* Tabs */}
        <nav className="flex-1 flex items-center justify-center">
          <div className="flex items-center gap-1">
            {TABS.map((t) => {
              const isActive = t.match(pathname);
              const Icon = t.icon;
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  className={cn(
                    "relative flex items-center gap-2 px-5 h-16 text-sm font-bold uppercase tracking-wider transition-colors",
                    isActive
                      ? "text-text"
                      : "text-text-muted hover:text-text"
                  )}
                >
                  <Icon
                    size={18}
                    strokeWidth={2.2}
                    className={cn(
                      isActive ? "text-warning" : "text-text-muted"
                    )}
                  />
                  <span>{t.label}</span>
                  {/* Active underline */}
                  {isActive && (
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-3 right-3 h-[3px] rounded-t"
                      style={{
                        background:
                          "linear-gradient(90deg, #FB923C 0%, #F97316 50%, #C2410C 100%)",
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            className="w-10 h-10 rounded-lg grid place-items-center text-text-secondary hover:bg-surface-2"
            aria-label="Tìm kiếm"
          >
            <Search size={18} />
          </button>
          <button
            className="relative w-10 h-10 rounded-lg grid place-items-center text-text-secondary hover:bg-surface-2"
            aria-label="Thông báo"
          >
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full ring-2 ring-surface" />
          </button>
          <Avatar name={CURRENT_USER.name} size="md" online />
        </div>
      </div>
    </header>
  );
}
