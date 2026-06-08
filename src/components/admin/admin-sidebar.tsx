"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  ScrollText,
  Server,
  Palette,
  ArrowLeftRight,
  Sparkles,
  Lock,
  Building2,
  LayoutGrid,
  KeyRound,
  Workflow,
  Database,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdminTheme } from "./admin-theme-provider";

interface NavItem {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
  color: string;
  badge?: string;
}

const PRIMARY_NAV: NavItem[] = [
  {
    href: "/admin/overview",
    label: "Tổng quan",
    description: "Stats & charts hệ thống",
    icon: LayoutDashboard,
    color: "#16A34A",
  },
  {
    href: "/admin/users",
    label: "Người dùng",
    description: "13 tài khoản · 1 chờ duyệt",
    icon: Users,
    color: "#0EA5E9",
    badge: "1",
  },
  {
    href: "/admin/roles",
    label: "Vai trò & Quyền",
    description: "8 vai trò · ma trận quyền",
    icon: ShieldCheck,
    color: "#A855F7",
  },
  {
    href: "/admin/audit",
    label: "Audit logs",
    description: "Lịch sử mọi thao tác",
    icon: ScrollText,
    color: "#F59E0B",
    badge: "2",
  },
  {
    href: "/admin/system",
    label: "Hệ thống",
    description: "Health · backup · version",
    icon: Server,
    color: "#DC2626",
  },
];

const ORG_NAV: NavItem[] = [
  {
    href: "/admin/departments",
    label: "Phòng ban",
    description: "10 phòng · tổ chức + manager",
    icon: Building2,
    color: "#0F766E",
  },
  {
    href: "/admin/modules",
    label: "Module nghiệp vụ",
    description: "5 module · bật/tắt, cấu hình",
    icon: LayoutGrid,
    color: "#0EA5E9",
  },
  {
    href: "/admin/grants",
    label: "Phân quyền module",
    description: "Cấp quyền chéo · BDD → CN",
    icon: KeyRound,
    color: "#F59E0B",
    badge: "1",
  },
  {
    href: "/admin/workflows",
    label: "Quy trình",
    description: "15 quy trình · 18 đang chạy",
    icon: Workflow,
    color: "#A855F7",
  },
];

const DATA_NAV: NavItem[] = [
  {
    href: "/admin/database",
    label: "Cơ sở dữ liệu",
    description: "23 bảng · query · schema",
    icon: Database,
    color: "#DC2626",
  },
];

const SETTINGS_NAV: NavItem[] = [
  {
    href: "/admin/appearance",
    label: "Giao diện",
    description: "Tùy chỉnh màu admin",
    icon: Palette,
    color: "#EC4899",
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { theme } = useAdminTheme();
  const isDark = theme.mode === "dark";

  return (
    <aside
      className="flex flex-col h-full border-r overflow-hidden"
      style={{
        background: theme.sidebarBg,
        borderColor: theme.sidebarBorder,
      }}
    >
      {/* ============== HEADER ============== */}
      <div
        className="relative px-4 py-4 border-b overflow-hidden"
        style={{ borderColor: theme.sidebarBorder }}
      >
        <span
          aria-hidden
          className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${theme.brandFrom}, transparent 70%)`,
          }}
        />
        <div className="relative">
          <div className="flex items-center gap-1.5 mb-2">
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-[0.15em] text-white"
              style={{
                background: `linear-gradient(135deg, ${theme.brandFrom}, ${theme.brandTo})`,
                boxShadow: `0 4px 10px -2px ${theme.brandFrom}55`,
              }}
            >
              <Sparkles size={9} strokeWidth={2.5} />
              CONTROL ROOM
            </span>
          </div>
          <h2
            className="text-xl font-bold tracking-tight leading-tight"
            style={{
              backgroundImage: `linear-gradient(135deg, ${theme.brandFrom} 0%, ${theme.brandTo} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Quản trị viên
          </h2>
          <p
            className="text-[11px] mt-0.5 leading-tight"
            style={{ color: isDark ? "rgba(255,255,255,0.5)" : "#6B7280" }}
          >
            Truy cập đầy đủ — thao tác cẩn trọng
          </p>
        </div>
      </div>

      {/* ============== PRIMARY NAV ============== */}
      <nav className="flex-1 overflow-y-auto py-3">
        <SectionLabel isDark={isDark}>Quản trị hệ thống</SectionLabel>
        <div className="px-2 space-y-1">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              active={pathname.startsWith(item.href)}
              isDark={isDark}
            />
          ))}
        </div>

        <div className="px-3 mt-4 mb-2">
          <div
            className="h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${theme.sidebarBorder}, transparent)`,
            }}
          />
        </div>

        <SectionLabel isDark={isDark}>Quản trị tổ chức</SectionLabel>
        <div className="px-2 space-y-1">
          {ORG_NAV.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              active={pathname.startsWith(item.href)}
              isDark={isDark}
            />
          ))}
        </div>

        <div className="px-3 mt-4 mb-2">
          <div
            className="h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${theme.sidebarBorder}, transparent)`,
            }}
          />
        </div>

        <SectionLabel isDark={isDark}>Cơ sở dữ liệu</SectionLabel>
        <div className="px-2 space-y-1">
          {DATA_NAV.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              active={pathname.startsWith(item.href)}
              isDark={isDark}
            />
          ))}
        </div>

        <div className="px-3 mt-4 mb-2">
          <div
            className="h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${theme.sidebarBorder}, transparent)`,
            }}
          />
        </div>

        <SectionLabel isDark={isDark}>Cá nhân hóa</SectionLabel>
        <div className="px-2 space-y-1">
          {SETTINGS_NAV.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              active={pathname.startsWith(item.href)}
              isDark={isDark}
            />
          ))}
        </div>
      </nav>

      {/* ============== FOOTER: Quick actions ============== */}
      <div
        className="px-3 py-3 border-t space-y-1.5"
        style={{ borderColor: theme.sidebarBorder }}
      >
        <Link
          href="/home"
          className={cn(
            "flex items-center gap-2 px-2.5 h-9 rounded-lg text-xs font-bold transition-all"
          )}
          style={{
            background: isDark
              ? "rgba(255,255,255,0.05)"
              : "rgba(0,0,0,0.03)",
            color: isDark ? "rgba(255,255,255,0.7)" : "#374151",
          }}
        >
          <ArrowLeftRight
            size={13}
            strokeWidth={2.2}
            style={{ color: theme.accent }}
          />
          <span className="flex-1">Quay về ERP</span>
        </Link>

        <div
          className="flex items-start gap-2 px-2.5 py-2 rounded-lg"
          style={{
            background: `linear-gradient(135deg, ${theme.brandFrom}10, ${theme.brandTo}06)`,
            border: `1px solid ${theme.brandFrom}25`,
          }}
        >
          <Lock
            size={12}
            strokeWidth={2.3}
            className="flex-shrink-0 mt-0.5"
            style={{ color: theme.brandFrom }}
          />
          <p
            className="text-[10px] leading-tight"
            style={{
              color: isDark ? "rgba(255,255,255,0.55)" : "#6B7280",
            }}
          >
            Mọi thao tác đều được ghi audit log không thể xóa.
          </p>
        </div>
      </div>
    </aside>
  );
}

// ============== Section Label ==============
function SectionLabel({
  children,
  isDark,
}: {
  children: React.ReactNode;
  isDark: boolean;
}) {
  return (
    <div
      className="px-4 pb-1.5 text-[10px] font-bold uppercase tracking-[0.15em]"
      style={{ color: isDark ? "rgba(255,255,255,0.4)" : "#9CA3AF" }}
    >
      {children}
    </div>
  );
}

// ============== Nav Link ==============
function NavLink({
  item,
  active,
  isDark,
}: {
  item: NavItem;
  active: boolean;
  isDark: boolean;
}) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className={cn(
        "group relative flex items-start gap-2.5 p-2.5 rounded-lg transition-all duration-200 overflow-hidden",
        active && "shadow-sm"
      )}
      style={
        active
          ? {
              background: isDark
                ? `linear-gradient(135deg, ${item.color}22, ${item.color}0A)`
                : `linear-gradient(135deg, ${item.color}12, ${item.color}04)`,
              border: `1px solid ${item.color}40`,
              boxShadow: `0 4px 12px -4px ${item.color}30`,
            }
          : {
              border: "1px solid transparent",
            }
      }
    >
      {/* Active accent bar */}
      {active && (
        <span
          aria-hidden
          className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r-full"
          style={{
            background: `linear-gradient(180deg, ${item.color}, ${item.color}CC)`,
          }}
        />
      )}

      {/* Hover background */}
      {!active && (
        <span
          aria-hidden
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"
          style={{
            background: isDark
              ? "rgba(255,255,255,0.05)"
              : "rgba(0,0,0,0.03)",
          }}
        />
      )}

      <div className="relative flex-shrink-0">
        <div
          className="w-9 h-9 rounded-lg grid place-items-center text-white"
          style={{
            background: active
              ? `linear-gradient(135deg, ${item.color}, ${item.color}CC)`
              : isDark
                ? `${item.color}25`
                : `${item.color}15`,
            color: active ? "white" : item.color,
            boxShadow: active
              ? `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 6px 14px -3px ${item.color}55`
              : undefined,
          }}
        >
          <Icon size={15} strokeWidth={2.3} />
        </div>
      </div>

      <div className="relative flex-1 min-w-0 leading-tight">
        <div className="flex items-center gap-1.5">
          <span
            className={cn("text-sm font-bold")}
            style={{
              color: active
                ? isDark
                  ? "white"
                  : "#111827"
                : isDark
                  ? "rgba(255,255,255,0.85)"
                  : "#374151",
            }}
          >
            {item.label}
          </span>
          {item.badge && (
            <span
              className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[9px] font-bold text-white"
              style={{
                background: `linear-gradient(135deg, ${item.color}, ${item.color}DD)`,
                boxShadow: `0 2px 6px -1px ${item.color}55`,
              }}
            >
              {item.badge}
            </span>
          )}
        </div>
        <div
          className="text-[11px] mt-0.5 line-clamp-1"
          style={{
            color: isDark ? "rgba(255,255,255,0.5)" : "#9CA3AF",
          }}
        >
          {item.description}
        </div>
      </div>
    </Link>
  );
}
