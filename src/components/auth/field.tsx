import type { ComponentProps, ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FieldProps = ComponentProps<typeof Input> & {
  label: string;
  hint?: string;
  error?: string;
  labelAction?: ReactNode;
  startIcon?: ReactNode;
  trailing?: ReactNode;
  containerClassName?: string;
};

export function Field({
  id,
  label,
  hint,
  error,
  labelAction,
  startIcon,
  trailing,
  containerClassName,
  className,
  ...props
}: FieldProps) {
  const describedBy = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined;

  return (
    <div className={cn("space-y-1.5", containerClassName)}>
      <div className="flex items-baseline justify-between gap-3">
        <Label htmlFor={id} className="text-[13px] text-brand-dark">
          {label}
        </Label>
        {labelAction}
      </div>

      <div className="relative">
        {startIcon && (
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground [&_svg]:size-4">
            {startIcon}
          </span>
        )}

        <Input
          id={id}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className={cn(
            "h-11 rounded-lg bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground/80 focus-visible:ring-3 md:text-sm",
            startIcon && "pl-9",
            trailing && "pr-11",
            className
          )}
          {...props}
        />

        {trailing}
      </div>

      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
