"use client";

import { Calendar, Search, Sparkles, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CURRENT_USER } from "@/lib/mock-data";

interface DashboardHeroProps {
  period: string;
  onPeriodChange: (period: string) => void;
  onOpenSearch: () => void;
}

const PERIODS = [
  { id: "today", label: "Hôm nay" },
  { id: "week", label: "Tuần này" },
  { id: "month", label: "Tháng này" },
  { id: "quarter", label: "Quý này" },
  { id: "year", label: "Năm 2026" },
];

export function DashboardHero({
  period,
  onPeriodChange,
  onOpenSearch,
}: DashboardHeroProps) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Chào buổi sáng" : hour < 18 ? "Chào buổi chiều" : "Chào buổi tối";

  return (
    <div
      className="relative rounded-2xl px-7 py-6 mb-6 overflow-hidden border border-border luxury-edge"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 0% 0%, rgba(34, 197, 94, 0.14) 0%, transparent 50%),
          radial-gradient(ellipse 60% 50% at 100% 0%, rgba(252, 211, 77, 0.10) 0%, transparent 50%),
          radial-gradient(ellipse 40% 80% at 50% 100%, rgba(168, 85, 247, 0.06) 0%, transparent 60%),
          linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)
        `,
      }}
    >
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="absolute -top-32 -right-24 w-80 h-80 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: "#22C55E" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-16 left-1/4 w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "#FCD34D" }}
      />

      {/* Dot pattern */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="dash-dots" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#16A34A" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dash-dots)" />
      </svg>

      <div className="relative flex flex-col lg:flex-row lg:items-center gap-4 mb-5">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="inline-block w-6 h-px"
              style={{
                background: "linear-gradient(90deg, transparent, #16A34A)",
              }}
            />
            <Sun size={12} className="text-amber-600" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-700">
              CEO Dashboard · Greenmark Engineering
            </span>
            <Sparkles size={12} className="text-amber-500" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight leading-tight">
            <span className="text-gradient-luxury">
              {greeting}, {CURRENT_USER.name.split(" ").slice(-1)[0]}
            </span>
            <span className="ml-2 text-2xl">👋</span>
          </h1>
          <p className="text-md text-text-secondary mt-1.5">
            Tổng quan tình hình hoạt động — cập nhật real-time, lọc theo thời gian.
          </p>
        </div>

        {/* Search */}
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 h-10 px-4 bg-surface border border-border-strong rounded-lg text-md text-text-muted hover:bg-surface-2 hover:border-primary-300 transition-all min-w-[260px] shadow-sm"
          >
            <Search size={16} />
            <span className="flex-1 text-left">Tìm KH, dự án, việc...</span>
            <kbd className="text-[10px] font-mono bg-surface-2 border border-border px-1.5 py-0.5 rounded">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      {/* Period filter — luxury pills */}
      <div className="relative flex items-center gap-2 flex-wrap">
        <Calendar size={13} className="text-text-muted" />
        <span className="text-xs font-semibold text-text-muted mr-2">Khoảng thời gian:</span>
        <div className="flex bg-surface border border-border rounded-lg p-1 shadow-sm">
          {PERIODS.map((p) => {
            const isActive = period === p.id;
            return (
              <button
                key={p.id}
                onClick={() => onPeriodChange(p.id)}
                className={cn(
                  "px-3 h-8 rounded text-sm font-semibold transition-all whitespace-nowrap",
                  isActive
                    ? "text-white shadow-sm"
                    : "text-text-secondary hover:bg-surface-2 hover:text-text"
                )}
                style={
                  isActive
                    ? {
                        background:
                          "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
                        boxShadow: "0 2px 8px -2px rgba(22,163,74,0.4)",
                      }
                    : undefined
                }
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-text-muted ml-auto">
          📅 Cập nhật lần cuối: <span className="num font-semibold text-text">29/04/2026 09:42</span>
        </span>
      </div>
    </div>
  );
}
