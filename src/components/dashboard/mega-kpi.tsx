"use client";

import {
  TrendingUp,
  Wallet,
  Building2,
  Users,
  UserSquare2,
  Receipt,
  ArrowUp,
  ArrowDown,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sparkline } from "@/components/charts/sparkline";

interface MegaKpiCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  unit?: string;
  delta: string;
  positive: boolean;
  detail: string;
  color: string;
  sparkline?: number[];
}

const KPIS: MegaKpiCardProps[] = [
  {
    icon: Wallet,
    label: "Doanh thu T4",
    value: "12,45",
    unit: "tỷ ₫",
    delta: "+12,3%",
    positive: true,
    detail: "Vượt target 3,8%",
    color: "#16A34A",
    sparkline: [8.2, 9.5, 7.8, 11.1, 11.08, 12.45],
  },
  {
    icon: TrendingUp,
    label: "Lợi nhuận",
    value: "3,35",
    unit: "tỷ ₫",
    delta: "+20,5%",
    positive: true,
    detail: "Tỷ suất 26,9%",
    color: "#D97706",
    sparkline: [1.7, 2.3, 1.7, 2.6, 2.78, 3.35],
  },
  {
    icon: Building2,
    label: "Dự án đang chạy",
    value: "7",
    delta: "+2",
    positive: true,
    detail: "Tiến độ TB 65%",
    color: "#F97316",
    sparkline: [4, 5, 6, 6, 7, 7],
  },
  {
    icon: Users,
    label: "Nhân sự",
    value: "152",
    delta: "+8",
    positive: true,
    detail: "44 VP / 108 CT",
    color: "#3B82F6",
    sparkline: [115, 121, 130, 138, 144, 152],
  },
  {
    icon: UserSquare2,
    label: "KH hoạt động",
    value: "23",
    delta: "+3",
    positive: true,
    detail: "23 cơ hội mở",
    color: "#0EA5E9",
    sparkline: [18, 19, 20, 21, 22, 23],
  },
  {
    icon: Receipt,
    label: "Công nợ phải thu",
    value: "8,2",
    unit: "tỷ ₫",
    delta: "-4,5%",
    positive: true,
    detail: "Giảm so T3",
    color: "#A855F7",
    sparkline: [9.1, 9.3, 9.0, 8.7, 8.5, 8.2],
  },
];

export function MegaKpiRow() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {KPIS.map((kpi) => (
        <MegaKpiCard key={kpi.label} {...kpi} />
      ))}
    </div>
  );
}

function MegaKpiCard({
  icon: Icon,
  label,
  value,
  unit,
  delta,
  positive,
  detail,
  color,
  sparkline,
}: MegaKpiCardProps) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border p-4 luxury-edge transition-all duration-300 ease-out-snap hover:-translate-y-1 hover:border-border-strong hover:shadow-luxury cursor-pointer"
      style={{
        background: `
          radial-gradient(ellipse 100% 80% at 0% 0%, ${color}10 0%, transparent 60%),
          linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)
        `,
      }}
    >
      {/* Glow blob hover */}
      <div
        aria-hidden
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-10 group-hover:opacity-30 transition-opacity duration-500"
        style={{ background: color }}
      />

      <div className="relative flex items-center gap-2 mb-2">
        {/* Icon premium */}
        <div className="relative flex-shrink-0">
          <div
            aria-hidden
            className="absolute inset-0 rounded-lg blur-md opacity-50 group-hover:opacity-70 transition-opacity"
            style={{ background: `linear-gradient(135deg, ${color}, ${color}AA)` }}
          />
          <div
            className="relative w-9 h-9 rounded-lg grid place-items-center text-white transition-transform duration-300 ease-out-snap group-hover:scale-110 group-hover:rotate-3"
            style={{
              background: `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)`,
              boxShadow: `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 6px 14px -3px ${color}55`,
            }}
          >
            {/* Inner shine */}
            <div
              aria-hidden
              className="absolute top-0.5 left-0.5 right-0.5 h-1/2 rounded-t-lg opacity-30"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.6), transparent)",
              }}
            />
            <Icon size={16} strokeWidth={2.2} className="relative" />
          </div>
        </div>
        <span className="text-[9px] uppercase font-bold tracking-[0.12em] text-text-muted leading-tight">
          {label}
        </span>
      </div>

      <div className="relative">
        <div className="flex items-baseline gap-1">
          <span
            className="num text-[26px] font-bold tracking-tight leading-none"
            style={{
              backgroundImage: `linear-gradient(135deg, ${color} 0%, var(--color-text) 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {value}
          </span>
          {unit && (
            <span className="text-xs text-text-muted font-medium">{unit}</span>
          )}
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[11px] text-text-muted truncate">{detail}</span>
          <span
            className={cn(
              "inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white shadow-sm flex-shrink-0"
            )}
            style={{
              background: positive
                ? "linear-gradient(135deg, #22C55E, #15803D)"
                : "linear-gradient(135deg, #EF4444, #B91C1C)",
            }}
          >
            {positive ? <ArrowUp size={9} /> : <ArrowDown size={9} />}
            {delta}
          </span>
        </div>

        {/* Mini sparkline */}
        {sparkline && (
          <div className="mt-2 -mx-1">
            <Sparkline data={sparkline} color={color} height={26} />
          </div>
        )}
      </div>
    </div>
  );
}
