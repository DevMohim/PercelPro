import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type AuthDividerProps = {
  className?: string;
};

export function AuthDivider({ className }: AuthDividerProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Separator className="flex-1" />
      <span className="text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
        or continue with
      </span>
      <Separator className="flex-1" />
    </div>
  );
}
