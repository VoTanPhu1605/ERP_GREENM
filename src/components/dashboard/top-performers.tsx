"use client";

import { Trophy, Medal, Award, ArrowUp } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { TOP_PERFORMERS } from "@/lib/mock-data";

const RANK_ICONS = [
  { Icon: Trophy, color: "#D97706", glow: "#FCD34D" }, // gold
  { Icon: Medal, color: "#94A3B8", glow: "#CBD5E1" }, // silver
  { Icon: Award, color: "#92400E", glow: "#D97706" }, // bronze
];

export function TopPerformers() {
  return (
    <div className="divide-y divide-border">
      {TOP_PERFORMERS.map((p, idx) => {
        const rankCfg = idx < 3 ? RANK_ICONS[idx] : null;
        const RankIcon = rankCfg?.Icon;

        return (
          <div
            key={p.name}
            className="flex items-center gap-3 px-5 py-3 hover:bg-surface-2/50 transition-colors group cursor-pointer"
          >
            {/* Rank badge */}
            <div className="relative flex-shrink-0">
              {rankCfg && RankIcon ? (
                <>
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-full blur-md opacity-50 group-hover:opacity-80 transition-opacity"
                    style={{ background: rankCfg.glow }}
                  />
                  <div
                    className="relative w-9 h-9 rounded-full grid place-items-center text-white"
                    style={{
                      background: `linear-gradient(135deg, ${rankCfg.glow}, ${rankCfg.color})`,
                      boxShadow: `0 1px 0 0 rgba(255,255,255,0.4) inset, 0 4px 10px -2px ${rankCfg.color}66`,
                    }}
                  >
                    <RankIcon size={16} strokeWidth={2.2} fill="currentColor" />
                  </div>
                </>
              ) : (
                <div className="w-9 h-9 rounded-full grid place-items-center bg-surface-2 text-text-muted text-xs font-bold border border-border">
                  #{idx + 1}
                </div>
              )}
            </div>

            {/* Avatar + Info */}
            <Avatar name={p.name} size="md" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-md font-semibold text-text truncate">
                  {p.name}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-1.5 rounded">
                  {p.role}
                </span>
              </div>
              <div className="text-xs text-text-muted mt-0.5">
                {p.department} · {p.metric}:{" "}
                <span className="font-semibold text-text-secondary">
                  {p.metricValue}
                </span>
              </div>
            </div>

            {/* Score + delta */}
            <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
              <div className="flex items-center gap-1.5">
                <span
                  className="num text-lg font-bold tracking-tight"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #16A34A, #D97706)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {p.score}
                </span>
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded text-white shadow-sm"
                )}
                style={{
                  background: p.positive
                    ? "linear-gradient(135deg, #22C55E, #15803D)"
                    : "linear-gradient(135deg, #EF4444, #B91C1C)",
                }}
              >
                {p.positive && <ArrowUp size={9} />}
                {p.delta}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
