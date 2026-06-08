import { cn } from "@/lib/utils";

interface SettingRowProps {
  label: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
  /** Layout: horizontal (control bên phải) hoặc stacked (control xuống dưới) */
  layout?: "horizontal" | "stacked";
}

/**
 * Một dòng cài đặt: label + description trái, control phải.
 */
export function SettingRow({
  label,
  description,
  children,
  className,
  layout = "horizontal",
}: SettingRowProps) {
  return (
    <div
      className={cn(
        "py-4 px-5",
        layout === "horizontal" && "flex items-center justify-between gap-4",
        className
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="text-md font-semibold text-text">{label}</div>
        {description && (
          <p className="text-sm text-text-muted mt-0.5 leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {children && (
        <div
          className={cn(
            "flex-shrink-0",
            layout === "stacked" && "mt-3 w-full"
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

interface SettingSectionProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  accent?: string;
  children: React.ReactNode;
}

/**
 * Section group — tiêu đề ở trên, các SettingRow chia bằng border-b.
 */
export function SettingSection({
  title,
  description,
  icon,
  accent = "#16A34A",
  children,
}: SettingSectionProps) {
  return (
    <div
      className="rounded-xl border border-border bg-surface shadow-sm overflow-hidden mb-5 luxury-edge"
      style={{
        background: `radial-gradient(ellipse 100% 60% at 0% 0%, ${accent}06 0%, transparent 60%), linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-subtle) 100%)`,
      }}
    >
      <div className="flex items-start gap-3 px-5 py-4 border-b border-border">
        {icon && (
          <div
            className="w-10 h-10 rounded-lg grid place-items-center text-white flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${accent}, ${accent}CC)`,
              boxShadow: `0 1px 0 0 rgba(255,255,255,0.3) inset, 0 4px 10px -2px ${accent}40`,
            }}
          >
            {icon}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="text-md font-bold text-text">{title}</h3>
          {description && (
            <p className="text-sm text-text-muted mt-0.5">{description}</p>
          )}
        </div>
      </div>
      <div className="divide-y divide-border">{children}</div>
    </div>
  );
}
