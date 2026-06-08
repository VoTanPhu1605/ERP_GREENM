import * as React from "react";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/format";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  online?: boolean;
}

const SIZE = {
  sm: "w-6 h-6 text-[10px]",
  md: "w-8 h-8 text-xs",
  lg: "w-10 h-10 text-base",
  xl: "w-14 h-14 text-lg",
};

export function Avatar({ name, size = "md", online, className, ...props }: AvatarProps) {
  return (
    <div className="relative inline-block">
      <div
        className={cn(
          "rounded-full bg-primary-100 text-primary-700 font-semibold grid place-items-center select-none",
          SIZE[size],
          className
        )}
        title={name}
        {...props}
      >
        {initials(name)}
      </div>
      {online !== undefined && (
        <span
          className={cn(
            "absolute bottom-0 right-0 w-2 h-2 rounded-full ring-2 ring-bg-subtle",
            online ? "bg-success" : "bg-text-subtle"
          )}
          aria-label={online ? "Online" : "Offline"}
        />
      )}
    </div>
  );
}
