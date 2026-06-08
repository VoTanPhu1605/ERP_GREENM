import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-9 w-full rounded border bg-surface px-3 text-md text-text placeholder:text-text-muted",
        "transition-all duration-150 ease-out-snap",
        "focus:outline-none focus:border-primary-600 focus:shadow-ring-primary",
        "disabled:bg-surface-2 disabled:text-text-subtle disabled:cursor-not-allowed",
        invalid
          ? "border-danger focus:border-danger focus:shadow-ring-danger"
          : "border-border-strong",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement> & { required?: boolean }
>(({ className, children, required, ...props }, ref) => (
  <label
    ref={ref}
    className={cn("block text-sm font-medium text-text-secondary mb-1.5", className)}
    {...props}
  >
    {children}
    {required && <span className="text-danger ml-1">*</span>}
  </label>
));
Label.displayName = "Label";
