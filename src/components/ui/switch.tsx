"use client";

import { useState, useId } from "react";
import { cn } from "@/lib/utils";

interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  size?: "sm" | "md";
}

export function Switch({
  checked,
  defaultChecked,
  onChange,
  disabled,
  label,
  size = "md",
}: SwitchProps) {
  const id = useId();
  const isControlled = checked !== undefined;
  const [internal, setInternal] = useState(defaultChecked ?? false);
  const value = isControlled ? checked : internal;

  function toggle() {
    if (disabled) return;
    const next = !value;
    if (!isControlled) setInternal(next);
    onChange?.(next);
  }

  const sizing =
    size === "sm"
      ? { track: "w-8 h-4", thumb: "w-3 h-3", on: "translate-x-4" }
      : { track: "w-10 h-5.5 h-[22px]", thumb: "w-4 h-4", on: "translate-x-[18px]" };

  return (
    <button
      role="switch"
      type="button"
      aria-checked={value}
      aria-labelledby={label ? id : undefined}
      onClick={toggle}
      disabled={disabled}
      className={cn(
        "relative shrink-0 rounded-full transition-all duration-200 ease-out-snap focus-visible:outline-none focus-visible:shadow-ring-primary disabled:opacity-50 disabled:cursor-not-allowed",
        sizing.track,
        value
          ? "shadow-inner"
          : "bg-surface-3 hover:bg-text-subtle"
      )}
      style={
        value
          ? {
              background:
                "linear-gradient(135deg, #22C55E 0%, #15803D 100%)",
              boxShadow: "0 2px 6px -1px rgba(34,197,94,0.4), 0 1px 0 0 rgba(255,255,255,0.3) inset",
            }
          : undefined
      }
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 rounded-full bg-white transition-transform duration-200 ease-out-snap shadow-sm",
          sizing.thumb,
          value && sizing.on
        )}
      />
    </button>
  );
}
