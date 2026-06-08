import { Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModuleHeroProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: { from: string; to: string };
  tint?: string;
  actions?: React.ReactNode;
  className?: string;
}

/**
 * Luxury Module Hero — mesh gradient + animated glow ring + gradient text.
 * Mục tiêu: cảm giác premium, đáng tiền — không lòe loẹt.
 */
export function ModuleHero({
  title,
  description,
  icon: Icon,
  gradient,
  tint,
  actions,
  className,
}: ModuleHeroProps) {
  const accent = tint ?? gradient.from;

  return (
    <div
      className={cn(
        "relative rounded-2xl px-7 py-6 mb-6 overflow-hidden border border-border luxury-edge",
        className
      )}
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 0% 0%, ${accent}12 0%, transparent 50%),
          radial-gradient(ellipse 60% 50% at 100% 0%, ${gradient.to}10 0%, transparent 50%),
          radial-gradient(ellipse 40% 80% at 50% 100%, #FCD34D08 0%, transparent 60%),
          linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)
        `,
      }}
    >
      {/* Decorative blob — top right */}
      <div
        aria-hidden
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: accent }}
      />
      {/* Decorative blob — gold accent */}
      <div
        aria-hidden
        className="absolute -bottom-16 left-1/3 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "#FCD34D" }}
      />
      {/* Decorative blob — secondary */}
      <div
        aria-hidden
        className="absolute -bottom-12 right-32 w-40 h-40 rounded-full blur-2xl opacity-15 pointer-events-none"
        style={{ background: gradient.to }}
      />

      {/* Premium dot pattern */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`luxury-dots-${accent.slice(1)}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.4" fill={accent} />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#luxury-dots-${accent.slice(1)})`}
        />
      </svg>

      {/* Content */}
      <div className="relative flex items-start gap-6">
        {/* Premium icon — glow ring animated */}
        <div className="relative flex-shrink-0">
          <div
            aria-hidden
            className="absolute inset-0 rounded-2xl blur-xl opacity-50"
            style={{
              background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
            }}
          />
          <div
            className="relative w-[72px] h-[72px] rounded-2xl grid place-items-center text-white transition-transform duration-300 ease-out-snap hover:scale-105 group"
            style={{
              background: `linear-gradient(135deg, ${gradient.from} 0%, ${gradient.to} 100%)`,
              boxShadow: `
                0 1px 0 0 rgba(255, 255, 255, 0.3) inset,
                0 -8px 16px -4px rgba(0, 0, 0, 0.15) inset,
                0 16px 32px -8px ${accent}66,
                0 4px 8px -2px ${accent}40
              `,
            }}
          >
            {/* Inner shine */}
            <div
              aria-hidden
              className="absolute top-1 left-1 right-1 h-1/3 rounded-t-xl opacity-30"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.6), transparent)",
              }}
            />
            <Icon size={32} strokeWidth={1.75} className="relative" />

            {/* Tiny sparkle */}
            <Sparkles
              size={12}
              className="absolute -top-1 -right-1 text-amber-300 opacity-90"
              fill="currentColor"
            />
          </div>
        </div>

        {/* Title + description */}
        <div className="flex-1 min-w-0 pt-1">
          {/* Premium tagline */}
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="inline-block w-6 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${accent})`,
              }}
            />
            <span
              className="text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{ color: accent }}
            >
              Greenmark Engineering
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight leading-none">
            <span className="text-gradient-luxury">{title}</span>
          </h1>
          <p className="text-md text-text-secondary mt-3 max-w-2xl leading-relaxed">
            {description}
          </p>
        </div>

        {actions && (
          <div className="flex gap-2 flex-shrink-0 pt-2">{actions}</div>
        )}
      </div>
    </div>
  );
}
