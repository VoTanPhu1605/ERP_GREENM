"use client";

import { useState, useMemo } from "react";
import {
  Trophy,
  TrendingUp,
  Clock,
  Award,
  Shield,
  ShieldAlert,
  Sparkles,
  Star,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  Users,
  type LucideIcon,
} from "lucide-react";
import { ModuleHero } from "@/components/ui/module-hero";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BID_COMPARISON, BID_CRITERIA, type BidEntry } from "@/lib/mock-data";
import { formatVND } from "@/lib/format";
import { cn } from "@/lib/utils";

const TECH_LABEL: Record<string, { label: string; color: string }> = {
  tier1: { label: "Tier 1 (Daikin/Carrier)", color: "#16A34A" },
  mixed: { label: "Mixed brands", color: "#F59E0B" },
  local: { label: "Local brands", color: "#DC2626" },
};

export default function BidComparisonPage() {
  const [selected, setSelected] = useState<string[]>(
    BID_COMPARISON.map((b) => b.id)
  );

  const visible = useMemo(
    () => BID_COMPARISON.filter((b) => selected.includes(b.id)),
    [selected]
  );

  const lowestPrice = Math.min(...visible.map((b) => b.totalPrice));
  const fastestTimeline = Math.min(...visible.map((b) => b.timeline));
  const longestWarranty = Math.max(...visible.map((b) => b.warranty));
  const highestQuality = Math.max(...visible.map((b) => b.qualityScore));
  const lowestRisk = Math.min(...visible.map((b) => b.riskScore));
  const mostExp = Math.max(...visible.map((b) => b.experienceProjects));

  // Recommendation: weighted score
  const scored = visible.map((b) => {
    const priceScore =
      ((Math.max(...visible.map((x) => x.totalPrice)) - b.totalPrice) /
        (Math.max(...visible.map((x) => x.totalPrice)) - lowestPrice || 1)) *
      100;
    const qualityScore = b.qualityScore;
    const timelineScore =
      ((Math.max(...visible.map((x) => x.timeline)) - b.timeline) /
        (Math.max(...visible.map((x) => x.timeline)) - fastestTimeline || 1)) *
      100;
    const expScore = (b.experienceProjects / mostExp) * 100;
    const warrantyScore = (b.warranty / longestWarranty) * 100;
    const riskScore = 100 - b.riskScore;

    const total =
      (priceScore * BID_CRITERIA.price.weight +
        qualityScore * BID_CRITERIA.quality.weight +
        timelineScore * BID_CRITERIA.timeline.weight +
        expScore * BID_CRITERIA.experience.weight +
        warrantyScore * BID_CRITERIA.warranty.weight +
        riskScore * BID_CRITERIA.risk.weight) /
      100;

    return { ...b, score: Math.round(total) };
  });

  const winner = scored.reduce(
    (max, b) => (b.score > max.score ? b : max),
    scored[0]
  );

  return (
    <div>
      <ModuleHero
        title="So sánh hồ sơ thầu"
        description={`Phân tích ${BID_COMPARISON.length} HSDT cho dự án "${BID_COMPARISON[0].projectName}". Recommendation engine cân nhắc 6 tiêu chí có trọng số.`}
        icon={Trophy}
        gradient={{ from: "#F59E0B", to: "#B45309" }}
        tint="#D97706"
        actions={
          <>
            <Button variant="secondary">
              <Sparkles size={16} />
              Phân tích AI
            </Button>
            <Button variant="gold">
              <Award size={16} />
              Chọn phương án
            </Button>
          </>
        }
      />

      {/* ============ Recommendation banner ============ */}
      <div
        className="relative rounded-2xl border-2 mb-6 overflow-hidden"
        style={{
          borderColor: "#FCD34D",
          background:
            "radial-gradient(ellipse at top right, rgba(252,211,77,0.25), transparent 50%), radial-gradient(ellipse at bottom left, rgba(34,197,94,0.20), transparent 50%), linear-gradient(135deg, #FFFBEB 0%, #FEFCE8 50%, #DCFCE7 100%)",
        }}
      >
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-30 pointer-events-none" style={{ background: "#FCD34D" }} />
        <div className="relative flex items-center gap-5 p-6">
          <div className="relative flex-shrink-0">
            <div
              aria-hidden
              className="absolute inset-0 rounded-2xl blur-lg opacity-60"
              style={{
                background: "linear-gradient(135deg, #FCD34D, #16A34A)",
              }}
            />
            <div
              className="relative w-16 h-16 rounded-2xl grid place-items-center text-white"
              style={{
                background:
                  "linear-gradient(135deg, #FCD34D 0%, #D97706 50%, #16A34A 100%)",
                boxShadow:
                  "0 1px 0 0 rgba(255,255,255,0.4) inset, 0 12px 24px -6px rgba(217,119,6,0.5)",
              }}
            >
              <Trophy size={28} strokeWidth={2} fill="currentColor" />
            </div>
            <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-success grid place-items-center text-white text-xs font-bold ring-2 ring-white">
              <Sparkles size={12} fill="currentColor" />
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700 mb-1">
              ★ AI RECOMMENDATION ★
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              <span className="text-gradient-luxury">{winner.bidderName}</span>{" "}
              <span className="text-text-secondary text-lg font-semibold">
                là phương án tốt nhất
              </span>
            </h2>
            <p className="text-md text-text-secondary mt-1">
              Score{" "}
              <span className="num font-bold text-amber-800 text-xl">
                {winner.score}/100
              </span>{" "}
              · Giá <span className="num font-bold">{formatVND(winner.totalPrice)}</span>{" "}
              · Tỷ lệ thắng{" "}
              <span className="num font-bold text-success">
                {winner.winProbability}%
              </span>
            </p>
          </div>
          <div className="hidden md:block flex-shrink-0">
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(BID_CRITERIA).map(([k, c]) => (
                <div
                  key={k}
                  className="text-center px-2.5 py-1.5 rounded-md bg-white/60 backdrop-blur-sm border border-amber-200"
                >
                  <div className="text-[9px] uppercase font-bold tracking-wider text-amber-800">
                    {c.label}
                  </div>
                  <div className="num text-sm font-bold text-amber-900">
                    {c.weight}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ============ Bid selector ============ */}
      <div className="mb-5 flex items-center gap-3 flex-wrap">
        <span className="text-sm font-bold uppercase tracking-wider text-text-muted">
          Hiển thị:
        </span>
        {BID_COMPARISON.map((b) => {
          const isSelected = selected.includes(b.id);
          return (
            <button
              key={b.id}
              onClick={() =>
                setSelected((prev) =>
                  prev.includes(b.id)
                    ? prev.filter((x) => x !== b.id)
                    : [...prev, b.id]
                )
              }
              className={cn(
                "px-3 h-9 rounded-lg text-sm font-bold transition-all border",
                isSelected
                  ? b.bidderType === "internal"
                    ? "bg-primary-50 text-primary-700 border-primary-300"
                    : "bg-surface-2 text-text border-border-strong"
                  : "bg-surface text-text-muted border-border hover:border-border-strong"
              )}
            >
              {b.bidderType === "internal" && "★ "}
              {b.bidderName}
            </button>
          );
        })}
      </div>

      {/* ============ Comparison table side-by-side ============ */}
      <Card variant="luxury" className="mb-6 overflow-hidden">
        <div
          className="grid divide-x divide-border"
          style={{
            gridTemplateColumns: `200px repeat(${visible.length}, minmax(0, 1fr))`,
          }}
        >
          {/* Header row */}
          <div className="bg-bg-subtle p-4">
            <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted">
              Tiêu chí
            </span>
          </div>
          {visible.map((b) => {
            const winnerScore = scored.find((s) => s.id === b.id)!.score;
            const isWinner = winnerScore === Math.max(...scored.map((s) => s.score));
            return (
              <div
                key={b.id}
                className={cn(
                  "p-4 relative",
                  b.bidderType === "internal" &&
                    "bg-gradient-to-br from-primary-50/40 to-transparent",
                  isWinner && "ring-2 ring-amber-400 ring-inset"
                )}
              >
                {isWinner && (
                  <div
                    className="absolute -top-px -right-px px-2 py-0.5 rounded-bl-md text-[10px] font-bold text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, #FCD34D, #D97706)",
                    }}
                  >
                    🏆 BEST
                  </div>
                )}
                {b.bidderType === "internal" && (
                  <div className="text-[10px] font-bold uppercase tracking-wider text-primary-700 mb-0.5">
                    ★ Greenmark
                  </div>
                )}
                <div className="text-md font-bold text-text leading-tight">
                  {b.bidderName}
                </div>
                <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                  Score: <span className="num">{winnerScore}/100</span>
                </div>
              </div>
            );
          })}

          {/* Rows */}
          <CompareRow label="Tổng giá thầu" icon={Award}>
            {visible.map((b) => {
              const isLowest = b.totalPrice === lowestPrice;
              return (
                <CompareCell key={b.id} highlight={isLowest ? "win" : "neutral"}>
                  <div className="num text-xl font-bold tracking-tight">
                    {(b.totalPrice / 1_000_000_000).toFixed(2)} tỷ
                  </div>
                  {isLowest && (
                    <div className="text-[10px] font-bold text-success mt-0.5">
                      💰 RẺ NHẤT
                    </div>
                  )}
                </CompareCell>
              );
            })}
          </CompareRow>

          <CompareRow label="Cấu trúc giá" icon={Wrench}>
            {visible.map((b) => (
              <CompareCell key={b.id}>
                <BreakdownBar breakdown={b.breakdown} total={b.totalPrice} />
              </CompareCell>
            ))}
          </CompareRow>

          <CompareRow label="Thời gian thi công" icon={Clock}>
            {visible.map((b) => {
              const isFastest = b.timeline === fastestTimeline;
              return (
                <CompareCell key={b.id} highlight={isFastest ? "win" : "neutral"}>
                  <div className="num text-md font-bold">
                    {b.timeline} ngày
                  </div>
                  <div className="text-[11px] text-text-muted">
                    ≈ {Math.round(b.timeline / 30)} tháng
                  </div>
                  {isFastest && (
                    <div className="text-[10px] font-bold text-success mt-0.5">
                      ⚡ NHANH NHẤT
                    </div>
                  )}
                </CompareCell>
              );
            })}
          </CompareRow>

          <CompareRow label="Bảo hành" icon={Shield}>
            {visible.map((b) => {
              const isLongest = b.warranty === longestWarranty;
              return (
                <CompareCell key={b.id} highlight={isLongest ? "win" : "neutral"}>
                  <div className="num text-md font-bold">{b.warranty} tháng</div>
                  {isLongest && (
                    <div className="text-[10px] font-bold text-success mt-0.5">
                      🛡 DÀI NHẤT
                    </div>
                  )}
                </CompareCell>
              );
            })}
          </CompareRow>

          <CompareRow label="Điểm chất lượng" icon={Star}>
            {visible.map((b) => {
              const isBest = b.qualityScore === highestQuality;
              return (
                <CompareCell key={b.id} highlight={isBest ? "win" : "neutral"}>
                  <div className="flex items-center gap-2">
                    <div className="num text-md font-bold">{b.qualityScore}</div>
                    <span className="text-text-muted text-xs">/100</span>
                  </div>
                  <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full"
                      style={{
                        width: `${b.qualityScore}%`,
                        background:
                          b.qualityScore >= 85
                            ? "linear-gradient(90deg, #22C55E, #15803D)"
                            : b.qualityScore >= 70
                            ? "linear-gradient(90deg, #FB923C, #C2410C)"
                            : "linear-gradient(90deg, #EF4444, #B91C1C)",
                      }}
                    />
                  </div>
                </CompareCell>
              );
            })}
          </CompareRow>

          <CompareRow label="Chuẩn vật tư" icon={Wrench}>
            {visible.map((b) => {
              const cfg = TECH_LABEL[b.techStack];
              return (
                <CompareCell key={b.id}>
                  <span
                    className="inline-flex items-center px-2 py-1 rounded text-[11px] font-bold"
                    style={{
                      background: `${cfg.color}15`,
                      color: cfg.color,
                    }}
                  >
                    {cfg.label}
                  </span>
                </CompareCell>
              );
            })}
          </CompareRow>

          <CompareRow label="Kinh nghiệm" icon={Users}>
            {visible.map((b) => {
              const isMost = b.experienceProjects === mostExp;
              return (
                <CompareCell key={b.id} highlight={isMost ? "win" : "neutral"}>
                  <div className="num text-md font-bold">
                    {b.experienceProjects}
                  </div>
                  <div className="text-[11px] text-text-muted">dự án tương tự</div>
                </CompareCell>
              );
            })}
          </CompareRow>

          <CompareRow label="Mức rủi ro" icon={ShieldAlert}>
            {visible.map((b) => {
              const isLow = b.riskScore === lowestRisk;
              return (
                <CompareCell key={b.id} highlight={isLow ? "win" : b.riskScore > 40 ? "lose" : "neutral"}>
                  <div className="flex items-center gap-2">
                    <div className="num text-md font-bold">{b.riskScore}</div>
                    <span className="text-text-muted text-xs">/100</span>
                  </div>
                  <div
                    className={cn(
                      "text-[10px] font-bold mt-0.5",
                      b.riskScore < 25
                        ? "text-success"
                        : b.riskScore < 45
                        ? "text-warning"
                        : "text-danger"
                    )}
                  >
                    {b.riskScore < 25
                      ? "Thấp"
                      : b.riskScore < 45
                      ? "Trung bình"
                      : "CAO ⚠"}
                  </div>
                </CompareCell>
              );
            })}
          </CompareRow>

          <CompareRow label="Tỷ lệ thắng dự đoán" icon={TrendingUp}>
            {visible.map((b) => (
              <CompareCell key={b.id}>
                <div className="flex items-center gap-2">
                  <div
                    className="num text-2xl font-bold tracking-tight"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${
                        b.winProbability >= 70
                          ? "#16A34A, #15803D"
                          : b.winProbability >= 50
                          ? "#F59E0B, #B45309"
                          : "#EF4444, #B91C1C"
                      })`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {b.winProbability}%
                  </div>
                </div>
                <div className="h-2 bg-surface-3 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full"
                    style={{
                      width: `${b.winProbability}%`,
                      background:
                        b.winProbability >= 70
                          ? "linear-gradient(90deg, #22C55E, #15803D)"
                          : b.winProbability >= 50
                          ? "linear-gradient(90deg, #F59E0B, #D97706)"
                          : "linear-gradient(90deg, #EF4444, #B91C1C)",
                    }}
                  />
                </div>
              </CompareCell>
            ))}
          </CompareRow>
        </div>
      </Card>

      {/* ============ Highlights & weaknesses ============ */}
      <div
        className="grid gap-4 mb-6"
        style={{
          gridTemplateColumns: `repeat(${visible.length}, minmax(0, 1fr))`,
        }}
      >
        {visible.map((b) => (
          <Card key={b.id} variant="luxury">
            <CardHeader>
              <CardTitle className="text-sm">{b.bidderName}</CardTitle>
              {b.bidderType === "internal" && (
                <span className="text-[10px] font-bold uppercase text-primary-700 bg-primary-50 px-1.5 py-0.5 rounded">
                  ★ Của ta
                </span>
              )}
            </CardHeader>
            <div className="p-4 space-y-3">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-success mb-2 flex items-center gap-1">
                  <CheckCircle2 size={11} />
                  Điểm mạnh
                </div>
                <ul className="space-y-1.5">
                  {b.highlights.map((h, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-text-secondary leading-snug pl-4 relative"
                    >
                      <span className="absolute left-0 top-0.5 text-success font-bold">
                        ✓
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-danger mb-2 flex items-center gap-1">
                  <AlertTriangle size={11} />
                  Điểm yếu
                </div>
                <ul className="space-y-1.5">
                  {b.weaknesses.map((w, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-text-muted leading-snug pl-4 relative"
                    >
                      <span className="absolute left-0 top-0.5 text-danger font-bold">
                        ✗
                      </span>
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 border-t border-border">
                <div className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
                  References
                </div>
                <div className="flex flex-wrap gap-1">
                  {b.references.map((r) => (
                    <span
                      key={r}
                      className="text-[10px] font-semibold text-info bg-info-bg px-1.5 py-0.5 rounded"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ============ Sub-components ============

function CompareRow({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="bg-bg-subtle px-4 py-3 flex items-center gap-2 border-t border-border">
        <Icon size={14} className="text-text-muted" />
        <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
          {label}
        </span>
      </div>
      {children}
    </>
  );
}

function CompareCell({
  children,
  highlight = "neutral",
}: {
  children: React.ReactNode;
  highlight?: "win" | "lose" | "neutral";
}) {
  return (
    <div
      className={cn(
        "px-4 py-3 border-t border-border",
        highlight === "win" && "bg-success-bg/30",
        highlight === "lose" && "bg-danger-bg/30"
      )}
    >
      {children}
    </div>
  );
}

function BreakdownBar({
  breakdown,
  total,
}: {
  breakdown: BidEntry["breakdown"];
  total: number;
}) {
  const items = [
    { key: "material", label: "VL", value: breakdown.material, color: "#16A34A" },
    { key: "labor", label: "NC", value: breakdown.labor, color: "#0EA5E9" },
    { key: "equipment", label: "TB", value: breakdown.equipment, color: "#F59E0B" },
    { key: "management", label: "QL", value: breakdown.management, color: "#A855F7" },
  ];
  return (
    <div className="space-y-1.5">
      <div className="flex h-2 rounded-full overflow-hidden border border-border">
        {items.map((it) => (
          <div
            key={it.key}
            style={{
              width: `${(it.value / total) * 100}%`,
              background: `linear-gradient(135deg, ${it.color}, ${it.color}CC)`,
            }}
            title={`${it.label}: ${formatVND(it.value)}`}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-1 text-[10px] font-semibold">
        {items.map((it) => (
          <span key={it.key} className="inline-flex items-center gap-1">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: it.color }}
            />
            <span className="text-text-muted">{it.label}</span>
            <span className="text-text num">
              {Math.round((it.value / total) * 100)}%
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
