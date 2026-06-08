"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Search,
  MoreVertical,
  ChevronDown,
  Home,
  CircleUser,
  ShieldCheck,
  Mail,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { CURRENT_USER } from "@/lib/mock-data";
import { MODULES, TOP_LINKS } from "@/lib/modules";
import logo from "@/img/logo.png";

const STORAGE_KEY = "greenmark-sidebar-expanded";

export function Sidebar() {
  const pathname = usePathname();

  // Auto-expand module nào đang active
  const initialFromPath = MODULES.filter((m) => pathname.startsWith(m.href)).map(
    (m) => m.id
  );
  const [expanded, setExpanded] = useState<string[]>(initialFromPath);

  // Khôi phục expanded state từ localStorage sau khi mount (tránh hydration mismatch)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        // Hợp nhất: state đã lưu + module đang active (luôn mở)
        const merged = Array.from(new Set([...parsed, ...initialFromPath]));
        setExpanded(merged);
      }
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist mỗi khi đổi
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expanded));
    } catch {
      // ignore quota errors
    }
  }, [expanded]);

  function toggle(id: string) {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  }

  return (
    <aside className="w-60 flex-shrink-0 bg-bg-subtle border-r border-border flex flex-col overflow-hidden">
      {/* ============== BRAND — Logo image + ERP tagline ============== */}
      <Link
        href="/home"
        className="relative flex items-center px-4 h-[72px] border-b border-border flex-shrink-0 overflow-hidden group"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(252, 211, 77, 0.08), transparent 60%), radial-gradient(ellipse at bottom left, rgba(34, 197, 94, 0.08), transparent 60%), var(--color-surface)",
        }}
        aria-label="Greenmark Engineering — Về Trang chủ"
      >
        {/* Subtle glow halo behind logo on hover */}
        <span
          aria-hidden
          className="absolute -left-4 top-1/2 -translate-y-1/2 w-32 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
          style={{ background: "rgba(34, 197, 94, 0.4)" }}
        />

        {/* Gradient accent line bottom */}
        <span
          aria-hidden
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(34,197,94,0.4), rgba(252,211,77,0.3), transparent)",
          }}
        />

        {/* Logo + ERP tagline */}
        <div className="relative flex flex-col gap-0.5">
          <Image
            src={logo}
            alt="Green Mark Engineering"
            height={32}
            priority
            className="h-8 w-auto select-none transition-transform duration-300 ease-out-snap group-hover:scale-[1.02]"
          />
          <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary-700/80 ml-[42px]">
            ERP · v1.0
          </div>
        </div>
      </Link>

      {/* ============== SEARCH (triggers Command Palette ⌘K) ============== */}
      <div className="p-3 pb-2 relative flex-shrink-0">
        <button
          onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
          className="relative w-full h-8 bg-surface border border-border rounded text-sm text-text-muted hover:border-primary-300 hover:text-text transition-colors flex items-center pl-8 pr-12"
        >
          <Search
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
            size={14}
          />
          <span className="text-left">Tìm kiếm hoặc nhảy nhanh...</span>
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono text-text-muted bg-surface-2 border border-border px-1.5 py-0.5 rounded">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* ============== NAV ============== */}
      <nav className="flex-1 overflow-y-auto pb-2">
        {/* ===== SECTION 1: CÁ NHÂN ===== */}
        <SectionLabel>Cá nhân</SectionLabel>
        <div className="px-3 space-y-1">
          <HomeLink active={pathname === "/home"} />
          <WorkspaceLink active={pathname.startsWith("/workspace")} />
        </div>

        {/* ===== SECTION 2: DỮ LIỆU CHUNG ===== */}
        <SectionLabel>Dữ liệu chung</SectionLabel>
        <div className="px-3 space-y-1">
          <DashboardLink active={pathname === "/dashboard"} />
          <CustomersLink active={pathname.startsWith("/khach-hang")} />
          <MailLink active={pathname.startsWith("/mail")} />
        </div>

        {/* ===== SECTION 3: MODULE NGHIỆP VỤ ===== */}
        <SectionLabel>Module nghiệp vụ</SectionLabel>

        <div className="px-2 space-y-0.5">
          {MODULES.map((m) => {
            const isExpanded = expanded.includes(m.id);
            const isActive = pathname.startsWith(m.href);
            const Icon = m.icon;

            return (
              <div key={m.id}>
                {/* Module trigger button */}
                <button
                  onClick={() => toggle(m.id)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-2 h-11 rounded-lg text-md font-medium transition-all duration-200 ease-out-snap",
                    isActive
                      ? "bg-surface text-text shadow-sm border border-border"
                      : "text-text-secondary hover:bg-surface-2 hover:text-text border border-transparent"
                  )}
                  aria-expanded={isExpanded}
                >
                  {/* Colored icon — sống động */}
                  <span
                    className="w-7 h-7 rounded-md grid place-items-center text-white flex-shrink-0 transition-transform duration-200 ease-out-snap group-hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${m.gradient.from}, ${m.gradient.to})`,
                      boxShadow: `0 2px 8px -2px ${m.gradient.from}80`,
                    }}
                  >
                    <Icon size={15} strokeWidth={2.2} />
                  </span>

                  <span className="flex-1 text-left truncate">{m.label}</span>

                  {/* Badge */}
                  {m.badge && (
                    <span
                      className={cn(
                        "text-[10px] font-bold px-1.5 rounded-full leading-[18px] flex-shrink-0",
                        m.badge.variant === "primary" && "bg-primary-200 text-primary-800",
                        m.badge.variant === "warning" && "bg-warning-bg text-warning",
                        m.badge.variant === "danger" && "bg-danger-bg text-danger"
                      )}
                    >
                      {m.badge.value}
                    </span>
                  )}

                  {/* Chevron */}
                  <ChevronDown
                    size={14}
                    className={cn(
                      "text-text-muted flex-shrink-0 transition-transform duration-200 ease-out-snap",
                      isExpanded && "rotate-180"
                    )}
                  />
                </button>

                {/* Sub-pages — collapse/expand */}
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-out-snap",
                    isExpanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="ml-9 mr-1 mt-1 mb-1.5 pl-3 border-l border-border space-y-px">
                      {m.pages.map((p) => {
                        const childActive = pathname === p.href;
                        const SubIcon = p.icon;
                        return (
                          <Link
                            key={p.href}
                            href={p.href}
                            className={cn(
                              "flex items-center gap-2 pl-2 pr-2 h-8 rounded text-sm transition-colors duration-150",
                              childActive
                                ? "bg-primary-50 text-primary-700 font-semibold"
                                : "text-text-secondary hover:bg-surface-2 hover:text-text"
                            )}
                          >
                            {SubIcon && (
                              <SubIcon
                                size={13}
                                strokeWidth={childActive ? 2.5 : 2}
                                className={cn(
                                  "flex-shrink-0",
                                  childActive ? "text-primary-700" : "text-text-muted"
                                )}
                              />
                            )}
                            <span className="truncate">{p.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ===== SECTION 4: HỆ THỐNG ===== */}
        <SectionLabel>Hệ thống</SectionLabel>
        <div className="px-3 space-y-1">
          <AdminLink active={pathname.startsWith("/admin")} />
          <SettingsLink active={pathname === "/settings"} />
        </div>
      </nav>

      {/* ============== USER FOOTER ============== */}
      <div className="flex items-center gap-3 px-4 py-3 border-t border-border bg-bg-subtle flex-shrink-0">
        <Avatar name={CURRENT_USER.name} size="md" online />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-text truncate">
            {CURRENT_USER.name}
          </div>
          <div className="text-xs text-text-muted truncate">
            {CURRENT_USER.role} · Greenmark
          </div>
        </div>
        <button
          className="w-7 h-7 rounded grid place-items-center text-text-muted hover:bg-surface-2 hover:text-text"
          aria-label="Tùy chọn"
        >
          <MoreVertical size={14} />
        </button>
      </div>
    </aside>
  );
}

// ============== Sub-components ==============
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-4 pt-4 pb-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted">
      {children}
    </div>
  );
}

function WorkspaceLink({ active }: { active: boolean }) {
  return (
    <Link
      href="/workspace"
      className={cn(
        "flex items-center gap-2.5 px-2 h-11 rounded-lg text-md font-medium transition-all duration-200 ease-out-snap",
        active
          ? "bg-surface text-text shadow-sm border border-border"
          : "text-text-secondary hover:bg-surface-2 hover:text-text border border-transparent"
      )}
    >
      <span
        className="w-7 h-7 rounded-md grid place-items-center text-white flex-shrink-0"
        style={{
          background: "linear-gradient(135deg, #22C55E 0%, #15803D 100%)",
          boxShadow: "0 2px 8px -2px rgba(34, 197, 94, 0.5)",
        }}
      >
        <CircleUser size={15} strokeWidth={2.2} />
      </span>
      <span className="flex-1 truncate">Bàn làm việc</span>
      <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold bg-success-bg text-success">
        5
      </span>
    </Link>
  );
}

function HomeLink({ active }: { active: boolean }) {
  return (
    <Link
      href="/home"
      className={cn(
        "flex items-center gap-2.5 px-2 h-11 rounded-lg text-md font-semibold transition-all duration-200 ease-out-snap",
        active
          ? "bg-surface text-text shadow-sm border border-primary-300"
          : "text-text-secondary hover:bg-surface-2 hover:text-text border border-transparent"
      )}
    >
      <span
        className="w-7 h-7 rounded-md grid place-items-center text-white flex-shrink-0"
        style={{
          background:
            "linear-gradient(135deg, #22C55E 0%, #15803D 50%, #D97706 100%)",
          boxShadow: "0 2px 8px -2px rgba(34, 197, 94, 0.5)",
        }}
      >
        <Home size={15} strokeWidth={2.2} />
      </span>
      <span className="flex-1 truncate">Trang chủ</span>
      {active && (
        <span className="text-[9px] font-bold uppercase tracking-wider text-primary-700 bg-primary-100 px-1.5 py-0.5 rounded">
          ★
        </span>
      )}
    </Link>
  );
}

function CustomersLink({ active }: { active: boolean }) {
  return (
    <Link
      href="/khach-hang"
      className={cn(
        "relative flex items-center gap-2.5 px-2 h-11 rounded-lg text-md font-medium transition-all duration-200 ease-out-snap overflow-hidden",
        active
          ? "bg-surface text-text shadow-sm border border-border"
          : "text-text-secondary hover:bg-surface-2 hover:text-text border border-transparent"
      )}
    >
      <span
        className="relative w-7 h-7 rounded-md grid place-items-center text-white flex-shrink-0"
        style={{
          background: "linear-gradient(135deg, #16A34A, #0F766E)",
          boxShadow: "0 2px 8px -2px rgba(22, 163, 74, 0.5)",
        }}
      >
        <Users size={15} strokeWidth={2.2} />
      </span>
      <span className="flex-1 truncate">Khách hàng</span>
      <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold bg-success-bg text-success">
        12
      </span>
    </Link>
  );
}

function MailLink({ active }: { active: boolean }) {
  return (
    <Link
      href="/mail"
      className={cn(
        "relative flex items-center gap-2.5 px-2 h-11 rounded-lg text-md font-medium transition-all duration-200 ease-out-snap overflow-hidden",
        active
          ? "bg-surface text-text shadow-sm border border-border"
          : "text-text-secondary hover:bg-surface-2 hover:text-text border border-transparent"
      )}
    >
      <span
        className="relative w-7 h-7 rounded-md grid place-items-center text-white flex-shrink-0"
        style={{
          background: "linear-gradient(135deg, #0078D4, #005A9E)",
          boxShadow: "0 2px 8px -2px rgba(0, 120, 212, 0.5)",
        }}
      >
        <Mail size={15} strokeWidth={2.2} />
      </span>
      <span className="flex-1 truncate">Hộp thư M365</span>
      <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold bg-info-bg text-info">
        18
      </span>
    </Link>
  );
}

function DashboardLink({ active }: { active: boolean }) {
  const Icon = TOP_LINKS.dashboard.icon;
  return (
    <Link
      href={TOP_LINKS.dashboard.href}
      className={cn(
        "flex items-center gap-2.5 px-2 h-11 rounded-lg text-md font-medium transition-all duration-200 ease-out-snap",
        active
          ? "bg-surface text-text shadow-sm border border-border"
          : "text-text-secondary hover:bg-surface-2 hover:text-text border border-transparent"
      )}
    >
      <span
        className="w-7 h-7 rounded-md grid place-items-center text-white flex-shrink-0"
        style={{
          background: `linear-gradient(135deg, ${TOP_LINKS.dashboard.gradient.from}, ${TOP_LINKS.dashboard.gradient.to})`,
          boxShadow: `0 2px 8px -2px ${TOP_LINKS.dashboard.gradient.from}80`,
        }}
      >
        <Icon size={15} strokeWidth={2.2} />
      </span>
      <span className="flex-1 truncate">Dashboard</span>
    </Link>
  );
}

function AdminLink({ active }: { active: boolean }) {
  return (
    <Link
      href="/admin"
      className={cn(
        "group relative flex items-center gap-2.5 px-2 h-10 rounded-lg text-md font-bold transition-all duration-200 ease-out-snap overflow-hidden",
        active
          ? "text-white shadow-md"
          : "text-text-secondary hover:bg-surface-2 hover:text-text border border-transparent"
      )}
      style={
        active
          ? {
              background:
                "linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)",
              boxShadow: "0 4px 12px -3px rgba(220, 38, 38, 0.5)",
            }
          : undefined
      }
    >
      {!active && (
        <span
          aria-hidden
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "linear-gradient(135deg, rgba(220,38,38,0.06) 0%, transparent 60%)",
          }}
        />
      )}
      <span
        className="relative w-7 h-7 rounded-md grid place-items-center flex-shrink-0"
        style={{
          background: active
            ? "rgba(255,255,255,0.18)"
            : "linear-gradient(135deg, #DC2626, #B91C1C)",
          color: "white",
          boxShadow: active
            ? "0 1px 0 0 rgba(255,255,255,0.3) inset"
            : "0 2px 6px -2px rgba(220, 38, 38, 0.5)",
        }}
      >
        <ShieldCheck size={15} strokeWidth={2.3} />
      </span>
      <span className="relative flex-1 truncate">Admin Console</span>
      <span
        className={cn(
          "relative text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded",
          active
            ? "bg-white/20 text-white"
            : "bg-danger-bg text-danger"
        )}
      >
        BOD
      </span>
    </Link>
  );
}

function SettingsLink({ active }: { active: boolean }) {
  const Icon = TOP_LINKS.settings.icon;
  return (
    <Link
      href={TOP_LINKS.settings.href}
      className={cn(
        "flex items-center gap-2.5 px-2 h-9 rounded-lg text-md font-medium transition-all duration-200 ease-out-snap",
        active
          ? "bg-surface text-text shadow-sm border border-border"
          : "text-text-secondary hover:bg-surface-2 hover:text-text border border-transparent"
      )}
    >
      <Icon size={16} className="flex-shrink-0 text-text-muted" />
      <span className="flex-1 truncate">Cài đặt</span>
    </Link>
  );
}
