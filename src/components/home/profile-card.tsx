"use client";

import { CalendarClock, FileText, Award } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { CURRENT_USER } from "@/lib/mock-data";

export function ProfileCard() {
  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-hidden sticky top-20">
      {/* Cover photo */}
      <div
        className="relative h-44"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(252,211,77,0.4) 0%, transparent 50%), radial-gradient(ellipse at bottom left, rgba(34,197,94,0.5) 0%, transparent 50%), linear-gradient(135deg, #15803D 0%, #166534 50%, #064E27 100%)",
        }}
      >
        {/* Decorative dots */}
        <svg
          aria-hidden
          className="absolute inset-0 w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="cover-dots"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cover-dots)" />
        </svg>

        {/* Sparkle decoration */}
        <div className="absolute inset-0 flex items-end justify-end p-4">
          <div className="text-white/80 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            <Award size={12} fill="currentColor" />
            Top performer Q2
          </div>
        </div>
      </div>

      {/* Avatar overlap */}
      <div className="px-5 pb-5 -mt-12">
        <div className="flex items-end justify-between mb-3">
          <div className="relative">
            <div
              aria-hidden
              className="absolute inset-0 rounded-full blur-md opacity-50"
              style={{ background: "rgba(34,197,94,0.5)" }}
            />
            <div
              className="relative w-24 h-24 rounded-full ring-4 ring-surface grid place-items-center text-white text-2xl font-bold"
              style={{
                background:
                  "linear-gradient(135deg, #22C55E 0%, #15803D 50%, #064E27 100%)",
                boxShadow:
                  "0 1px 0 0 rgba(255,255,255,0.3) inset, 0 8px 16px -4px rgba(34,197,94,0.4)",
              }}
            >
              {CURRENT_USER.name
                .split(" ")
                .slice(-2)
                .map((s) => s[0])
                .join("")
                .toUpperCase()}
              {/* Online dot */}
              <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-success ring-4 ring-surface" />
            </div>
          </div>
        </div>

        {/* Name + role */}
        <h3 className="text-xl font-bold text-text uppercase tracking-tight">
          {CURRENT_USER.name}
        </h3>
        <p className="text-sm text-text-secondary font-medium mt-0.5">
          {CURRENT_USER.roleLabel}
        </p>
        <p className="text-xs text-primary-700 font-bold uppercase tracking-wider mt-1">
          {CURRENT_USER.role} · Greenmark
        </p>

        {/* Stats */}
        <div className="mt-5 pt-4 border-t border-border space-y-2.5">
          <StatRow
            icon={CalendarClock}
            label="Bài viết lên lịch"
            value={10}
            color="#F97316"
          />
          <StatRow
            icon={FileText}
            label="Bài viết đã đăng"
            value={47}
            color="#16A34A"
          />
          <StatRow
            icon={Award}
            label="Lượt yêu thích"
            value="1,2k"
            color="#A855F7"
          />
        </div>

        {/* CTA */}
        <button
          className="mt-4 w-full h-9 rounded-lg text-sm font-bold text-white shadow-sm transition-all hover:shadow-md"
          style={{
            background:
              "linear-gradient(135deg, #22C55E 0%, #15803D 100%)",
          }}
        >
          Xem trang cá nhân
        </button>
      </div>
    </div>
  );
}

function StatRow({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: typeof CalendarClock;
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-md grid place-items-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
          }}
        >
          <Icon size={13} />
        </div>
        <span className="text-xs font-medium text-text-secondary">{label}</span>
      </div>
      <span
        className="num text-xs font-bold px-2 py-0.5 rounded-full text-white shadow-sm"
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}CC)`,
        }}
      >
        {value}
      </span>
    </div>
  );
}
