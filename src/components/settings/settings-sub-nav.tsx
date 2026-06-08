"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  UserCircle,
  Lock,
  Bell,
  Palette,
  ShieldCheck,
  Plug,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export const SETTINGS_NAV: NavItem[] = [
  {
    href: "/settings/account",
    label: "Tài khoản",
    description: "Hồ sơ, email, ngôn ngữ",
    icon: UserCircle,
    color: "#22C55E",
  },
  {
    href: "/settings/security",
    label: "Bảo mật",
    description: "Mật khẩu, 2FA, phiên đăng nhập",
    icon: Lock,
    color: "#DC2626",
  },
  {
    href: "/settings/notifications",
    label: "Thông báo",
    description: "Email, in-app, mobile push",
    icon: Bell,
    color: "#F59E0B",
  },
  {
    href: "/settings/appearance",
    label: "Giao diện",
    description: "Theme, mật độ, ngôn ngữ",
    icon: Palette,
    color: "#A855F7",
  },
  {
    href: "/settings/privacy",
    label: "Quyền riêng tư",
    description: "Hiển thị, dữ liệu, audit",
    icon: ShieldCheck,
    color: "#0EA5E9",
  },
  {
    href: "/settings/integrations",
    label: "Tích hợp",
    description: "E-Invoice, ngân hàng, Slack",
    icon: Plug,
    color: "#EC4899",
  },
];

export function SettingsSubNav() {
  const pathname = usePathname();
  return (
    <nav className="bg-surface border border-border rounded-xl shadow-sm sticky top-6 overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-bg-subtle">
        <h2 className="text-md font-bold text-gradient-luxury">Cài đặt</h2>
        <p className="text-xs text-text-muted mt-0.5">
          Quản lý tài khoản và tùy chọn
        </p>
      </div>

      <div className="p-1.5 space-y-0.5">
        {SETTINGS_NAV.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-start gap-3 p-2.5 rounded-lg transition-all duration-200 ease-out-snap group",
                isActive
                  ? "bg-surface shadow-sm border border-border-strong"
                  : "border border-transparent hover:bg-surface-2"
              )}
            >
              <div className="relative flex-shrink-0">
                {isActive && (
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-lg blur-sm opacity-50"
                    style={{ background: item.color }}
                  />
                )}
                <div
                  className="relative w-9 h-9 rounded-lg grid place-items-center text-white"
                  style={{
                    background: isActive
                      ? `linear-gradient(135deg, ${item.color}, ${item.color}CC)`
                      : "var(--color-surface-3)",
                    boxShadow: isActive
                      ? `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 4px 10px -2px ${item.color}50`
                      : undefined,
                    color: isActive ? "white" : item.color,
                  }}
                >
                  <Icon size={16} strokeWidth={2.2} />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div
                  className={cn(
                    "text-sm font-bold leading-tight",
                    isActive ? "text-text" : "text-text-secondary group-hover:text-text"
                  )}
                >
                  {item.label}
                </div>
                <div className="text-[11px] text-text-muted mt-0.5 line-clamp-1">
                  {item.description}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
