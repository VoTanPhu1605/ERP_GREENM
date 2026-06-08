"use client";

import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { MODULES } from "@/lib/modules";
import { MODULE_HEALTH } from "@/lib/mock-data";

const STATUS_CONFIG = {
  excellent: {
    label: "Xuất sắc",
    color: "text-success",
    bg: "bg-success-bg",
    bar: "bg-success",
  },
  good: { label: "Tốt", color: "text-info", bg: "bg-info-bg", bar: "bg-info" },
  fair: {
    label: "Trung bình",
    color: "text-warning",
    bg: "bg-warning-bg",
    bar: "bg-warning",
  },
  poor: {
    label: "Cần chú ý",
    color: "text-danger",
    bg: "bg-danger-bg",
    bar: "bg-danger",
  },
} as const;

export function ModuleHealthGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {MODULE_HEALTH.map((h) => {
        const mod = MODULES.find((m) => m.id === h.id);
        if (!mod) return null;
        const Icon: LucideIcon = mod.icon;
        const status = STATUS_CONFIG[h.status];

        return (
          <Link
            key={h.id}
            href={mod.href}
            className="group relative overflow-hidden rounded-xl border border-border p-4 transition-all duration-300 ease-out-snap hover:-translate-y-1 hover:shadow-luxury hover:border-border-strong"
            style={{
              background: `
                radial-gradient(ellipse 100% 80% at 0% 0%, ${mod.tint}10 0%, transparent 60%),
                linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)
              `,
            }}
          >
            {/* Glow blob */}
            <div
              aria-hidden
              className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-15 group-hover:opacity-35 transition-opacity duration-500"
              style={{ background: mod.tint }}
            />

            <div className="relative flex items-center justify-between mb-3">
              {/* Icon */}
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute inset-0 rounded-lg blur-md opacity-50 group-hover:opacity-70 transition-opacity"
                  style={{
                    background: `linear-gradient(135deg, ${mod.gradient.from}, ${mod.gradient.to})`,
                  }}
                />
                <div
                  className="relative w-10 h-10 rounded-lg grid place-items-center text-white transition-transform duration-300 ease-out-snap group-hover:scale-110 group-hover:rotate-3"
                  style={{
                    background: `linear-gradient(135deg, ${mod.gradient.from} 0%, ${mod.gradient.to} 100%)`,
                    boxShadow: `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 6px 14px -3px ${mod.tint}55`,
                  }}
                >
                  <Icon size={18} strokeWidth={2.2} />
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-text-muted group-hover:text-primary-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </div>

            {/* Module name */}
            <div className="relative">
              <h3 className="text-md font-bold text-text">{mod.label}</h3>

              {/* Primary metric */}
              <div className="mt-2">
                <div className="text-[10px] uppercase font-semibold tracking-wider text-text-muted">
                  {h.primary.label}
                </div>
                <div
                  className="num text-2xl font-bold leading-none mt-0.5"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${mod.tint} 0%, var(--color-text) 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {h.primary.value}
                </div>
              </div>

              {/* Secondary metric */}
              <div className="text-[11px] text-text-muted mt-1">
                {h.secondary.label}:{" "}
                <span className="font-semibold text-text-secondary">
                  {h.secondary.value}
                </span>
              </div>

              {/* Health score bar */}
              <div className="mt-3 pt-3 border-t border-border">
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded",
                      status.bg,
                      status.color
                    )}
                  >
                    <span className={cn("w-1 h-1 rounded-full", status.bar)} />
                    {status.label}
                  </span>
                  <span className="num text-xs font-bold text-text">
                    {h.score}
                    <span className="text-text-muted font-normal">/100</span>
                  </span>
                </div>
                <div className="w-full h-1.5 bg-surface-3 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out-snap"
                    style={{
                      width: `${h.score}%`,
                      background: `linear-gradient(90deg, ${mod.gradient.from}, ${mod.gradient.to})`,
                    }}
                  />
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
