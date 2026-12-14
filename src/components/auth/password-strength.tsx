import {
  getPasswordStrength,
  PASSWORD_STRENGTH_SEGMENTS,
  type PasswordStrengthTone,
} from "@/lib/password-strength";
import { cn } from "@/lib/utils";

type PasswordStrengthProps = {
  password: string;
  className?: string;
};

const barTone: Record<PasswordStrengthTone, string> = {
  neutral: "bg-border",
  danger: "bg-danger",
  warning: "bg-brand-accent",
  success: "bg-success",
};

export function PasswordStrength({ password, className }: PasswordStrengthProps) {
  const { score, label, tone, hint } = getPasswordStrength(password);
  const hasValue = password.length > 0;

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex gap-1" aria-hidden="true">
        {Array.from({ length: PASSWORD_STRENGTH_SEGMENTS }).map((_, index) => (
          <span
            key={index}
            className={cn(
              "h-1 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none",
              index < score ? barTone[tone] : "bg-border"
            )}
          />
        ))}
      </div>

      <p aria-live="polite" className="text-xs text-muted-foreground">
        {hasValue ? (
          <>
            Password strength:{" "}
            <span className="font-medium text-foreground">{label}</span> · {hint}
          </>
        ) : (
          hint
        )}
      </p>
    </div>
  );
}
