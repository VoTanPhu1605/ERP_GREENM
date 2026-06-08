"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ShieldCheck,
  LogOut,
  Bell,
  ChevronDown,
  Palette,
  Activity,
  Sun,
  Moon,
} from "lucide-react";
import { useAdminTheme } from "./admin-theme-provider";
import { ADMIN_DEFAULT_THEME } from "@/lib/admin-theme";
import { CURRENT_USER } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/avatar";

export function AdminTopbar() {
  const { theme, setTheme } = useAdminTheme();
  const [now, setNow] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      const ss = String(d.getSeconds()).padStart(2, "0");
      setNow(`${hh}:${mm}:${ss}`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  function toggleMode() {
    setTheme({
      ...theme,
      mode: theme.mode === "dark" ? "light" : "dark",
    });
  }

  return (
    <header
      className="relative h-14 flex items-center justify-between px-4 sticky top-0 z-50 border-b shadow-md"
      style={{
        background: `linear-gradient(90deg, ${theme.topbarFrom} 0%, ${theme.topbarTo} 50%, ${theme.topbarFrom} 100%)`,
        color: theme.topbarText,
        borderColor: "rgba(0,0,0,0.2)",
      }}
    >
      {/* Animated stripe pattern overlay */}
      <span
        aria-hidden
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent 0 10px, rgba(255,255,255,0.15) 10px 12px)",
        }}
      />
      {/* Bottom glow line */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), rgba(252,211,77,0.5), rgba(255,255,255,0.4), transparent)",
        }}
      />

      {/* ============== LEFT: Brand + ADMIN MODE ============== */}
      <div className="relative flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-lg grid place-items-center bg-white/15 backdrop-blur-sm border border-white/20 shadow-inner"
            style={{ boxShadow: "0 1px 0 0 rgba(255,255,255,0.3) inset" }}
          >
            <ShieldCheck size={18} strokeWidth={2.4} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="text-md font-bold tracking-tight">
                Admin Console
              </span>
              <span className="hidden md:inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-[0.15em] bg-white/15 backdrop-blur border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-warning-300 animate-pulse" />
                ADMIN MODE
              </span>
            </div>
            <div className="text-[10px] font-semibold tracking-wider uppercase opacity-70">
              Greenmark ERP · BOD only · v1.0.5
            </div>
          </div>
        </div>
      </div>

      {/* ============== RIGHT: Actions ============== */}
      <div className="relative flex items-center gap-1.5">
        {/* Live clock */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 h-8 rounded-lg bg-white/10 border border-white/15 backdrop-blur text-xs font-bold mono">
          <Activity size={12} className="opacity-70" />
          <span className="tabular-nums">{now}</span>
        </div>

        {/* Mode toggle */}
        <button
          onClick={toggleMode}
          className="w-8 h-8 rounded-lg grid place-items-center bg-white/10 hover:bg-white/20 border border-white/15 transition-colors"
          aria-label={theme.mode === "dark" ? "Chuyển sáng" : "Chuyển tối"}
          title={theme.mode === "dark" ? "Chuyển sáng" : "Chuyển tối"}
        >
          {theme.mode === "dark" ? <Sun size={14} /> : <Moon size={14} />}
        </button>

        {/* Appearance shortcut */}
        <Link
          href="/admin/appearance"
          className="hidden md:inline-flex items-center gap-1 h-8 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold transition-colors"
          title="Tùy chỉnh giao diện"
        >
          <Palette size={13} />
          Giao diện
        </Link>

        {/* Notifications */}
        <button
          className="relative w-8 h-8 rounded-lg grid place-items-center bg-white/10 hover:bg-white/20 border border-white/15 transition-colors"
          aria-label="Thông báo"
        >
          <Bell size={14} />
          <span
            className="absolute top-1 right-1 w-2 h-2 rounded-full ring-2"
            style={{
              background: "#FCD34D",
              boxShadow: "0 0 8px rgba(252,211,77,0.8)",
              ["--tw-ring-color" as never]: theme.topbarTo,
            }}
          />
        </button>

        {/* User chip */}
        <div className="ml-1.5 hidden sm:flex items-center gap-2 h-9 pl-1 pr-3 rounded-full bg-white/10 border border-white/15">
          <Avatar name={CURRENT_USER.name} size="sm" />
          <div className="leading-tight">
            <div className="text-xs font-bold">{CURRENT_USER.name}</div>
            <div className="text-[9px] uppercase tracking-wider opacity-70 font-bold">
              ★ {CURRENT_USER.role} · Super Admin
            </div>
          </div>
          <ChevronDown size={12} className="opacity-60" />
        </div>

        {/* Exit to ERP */}
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 h-9 px-3 ml-1 rounded-lg text-xs font-bold transition-all border"
          style={{
            background: "rgba(255,255,255,0.95)",
            color: ADMIN_DEFAULT_THEME.accent,
            borderColor: "rgba(255,255,255,0.4)",
            boxShadow: "0 4px 12px -2px rgba(0,0,0,0.25)",
          }}
        >
          <LogOut size={13} strokeWidth={2.5} />
          Thoát Admin
        </Link>
      </div>
    </header>
  );
}
