"use client";

import { type TooltipProps } from "recharts";

interface CustomTooltipProps extends TooltipProps<number, string> {
  formatter?: (value: number, name: string) => [string, string];
}

/**
 * Tooltip thống nhất cho mọi chart — nhỏ gọn, không rối.
 */
export function ChartTooltip({ active, payload, label, formatter }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      className="rounded-lg shadow-lg border border-border bg-surface p-3 text-sm"
      style={{ minWidth: 160 }}
    >
      {label && (
        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
          {label}
        </div>
      )}
      <div className="flex flex-col gap-1">
        {payload.map((entry, idx) => {
          const [valStr, nameStr] = formatter
            ? formatter(entry.value as number, entry.name as string)
            : [String(entry.value), entry.name as string];
          return (
            <div key={idx} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: entry.color || entry.fill }}
                />
                <span className="text-xs text-text-secondary truncate">{nameStr}</span>
              </div>
              <span className="num text-sm font-semibold text-text">{valStr}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
