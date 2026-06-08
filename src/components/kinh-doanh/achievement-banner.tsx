import { Trophy, Sparkles, Crown } from "lucide-react";

interface AchievementBannerProps {
  title: string;
  description: string;
  highlight?: string;
}

/**
 * LUXURY Achievement Banner
 * - Gradient mesh nền nhiều lớp (xanh → vàng → hồng)
 * - Animated shine sweep khi hover
 * - Floating gold particles
 * - Trophy icon với glow ring + crown badge
 * - Gradient border (gold → emerald → gold)
 */
export function AchievementBanner({
  title,
  description,
  highlight,
}: AchievementBannerProps) {
  return (
    <div className="relative mb-6 group cursor-default">
      {/* Animated gradient border layer */}
      <div
        aria-hidden
        className="absolute -inset-px rounded-2xl opacity-90 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, #FCD34D 0%, #16A34A 35%, #22C55E 60%, #FBBF24 100%)",
        }}
      />

      <div
        className="relative overflow-hidden rounded-2xl shimmer floating-dots"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 0% 50%, rgba(34, 197, 94, 0.15) 0%, transparent 60%), radial-gradient(ellipse 60% 100% at 100% 50%, rgba(252, 211, 77, 0.18) 0%, transparent 60%), linear-gradient(135deg, #FFFBEB 0%, #FEFCE8 25%, #F0FDF4 50%, #DCFCE7 75%, #FFEDD5 100%)",
        }}
      >
        {/* Inner highlight */}
        <span
          aria-hidden
          className="absolute top-0 left-12 right-12 h-px opacity-60"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)",
          }}
        />

        {/* Sparkles */}
        <Sparkles
          size={16}
          className="absolute top-3 right-40 text-amber-500 opacity-70 animate-pulse"
        />
        <Sparkles
          size={11}
          className="absolute bottom-4 right-16 text-amber-400 opacity-60"
        />
        <Sparkles
          size={9}
          className="absolute top-8 right-72 text-emerald-500 opacity-50"
        />

        <div className="relative flex items-center gap-5 px-6 py-5">
          {/* Trophy with crown + glow */}
          <div className="relative flex-shrink-0">
            {/* Outer glow */}
            <div
              aria-hidden
              className="absolute inset-0 rounded-2xl blur-xl opacity-60"
              style={{
                background:
                  "linear-gradient(135deg, #16A34A 0%, #FCD34D 100%)",
              }}
            />
            {/* Trophy box */}
            <div
              className="relative w-14 h-14 rounded-2xl grid place-items-center text-white"
              style={{
                background:
                  "linear-gradient(135deg, #16A34A 0%, #15803D 40%, #D97706 100%)",
                boxShadow:
                  "0 1px 0 0 rgba(255,255,255,0.3) inset, 0 12px 24px -6px rgba(217, 119, 6, 0.5), 0 4px 8px -2px rgba(22, 163, 74, 0.4)",
              }}
            >
              {/* Inner shine */}
              <div
                aria-hidden
                className="absolute top-1 left-1 right-1 h-1/3 rounded-t-xl opacity-40"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.7), transparent)",
                }}
              />
              <Trophy size={26} strokeWidth={2.2} className="relative" />
            </div>

            {/* Crown badge floating */}
            <div
              className="absolute -top-2 -right-2 w-7 h-7 rounded-full grid place-items-center text-white shadow-md"
              style={{
                background:
                  "linear-gradient(135deg, #FCD34D 0%, #D97706 100%)",
              }}
            >
              <Crown size={13} strokeWidth={2.5} fill="currentColor" />
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-xl font-bold tracking-tight leading-none">
                <span className="text-gradient-luxury">{title}</span>
              </h2>
              {highlight && (
                <span
                  className="num text-lg font-bold px-2.5 py-1 rounded-md text-white shadow-md whitespace-nowrap"
                  style={{
                    background:
                      "linear-gradient(135deg, #16A34A 0%, #15803D 50%, #D97706 100%)",
                    boxShadow:
                      "0 1px 0 0 rgba(255,255,255,0.3) inset, 0 4px 12px -2px rgba(22, 163, 74, 0.5)",
                  }}
                >
                  {highlight}
                </span>
              )}
            </div>
            <p className="text-sm text-text-secondary mt-1.5 leading-relaxed">
              {description}
            </p>
          </div>

          {/* Top performer badge */}
          <div className="hidden md:block flex-shrink-0">
            <div
              className="rounded-xl px-4 py-3 border text-center"
              style={{
                background:
                  "linear-gradient(135deg, rgba(252, 211, 77, 0.15), rgba(217, 119, 6, 0.05))",
                borderColor: "rgba(217, 119, 6, 0.3)",
              }}
            >
              <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-gradient-gold">
                ★ TOP ★
              </div>
              <div className="text-xs font-semibold text-amber-900 mt-0.5">
                Đội Kinh doanh
              </div>
              <div className="text-[10px] text-amber-700 mt-0.5">
                Q2/2026
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
