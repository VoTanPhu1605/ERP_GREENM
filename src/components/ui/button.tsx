import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 font-medium rounded transition-all duration-200 ease-out-snap focus-visible:outline-none focus-visible:shadow-ring-primary disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap overflow-hidden",
  {
    variants: {
      variant: {
        primary:
          "text-white bg-[linear-gradient(135deg,_#22C55E_0%,_#16A34A_50%,_#15803D_100%)] hover:bg-[linear-gradient(135deg,_#16A34A_0%,_#15803D_50%,_#166534_100%)] active:bg-primary-800 shadow-sm hover:shadow-[0_8px_20px_-6px_rgba(34,197,94,0.5)] shimmer",
        secondary:
          "bg-surface text-text border border-border-strong hover:bg-surface-2 hover:border-primary-300",
        ghost: "bg-transparent text-text hover:bg-surface-2",
        danger:
          "text-white bg-[linear-gradient(135deg,_#F87171_0%,_#DC2626_50%,_#B91C1C_100%)] hover:opacity-95 shadow-sm shimmer",
        gold:
          "text-white bg-[linear-gradient(135deg,_#FBBF24_0%,_#D97706_50%,_#B45309_100%)] hover:opacity-95 shadow-[0_4px_12px_-2px_rgba(217,119,6,0.4)] shimmer",
        link: "bg-transparent text-primary-700 hover:underline px-0 h-auto",
      },
      size: {
        sm: "h-7 px-2.5 text-base",
        md: "h-9 px-3.5 text-md",
        lg: "h-11 px-4.5 text-lg",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
);
Button.displayName = "Button";
