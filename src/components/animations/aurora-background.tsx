import { cn } from "@/lib/utils";
import React from "react";

export function AuroraBackground({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative flex flex-col min-h-screen items-center justify-center bg-background text-foreground overflow-hidden", className)}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={cn(
            "absolute -inset-[10px] opacity-40 will-change-transform",
            "bg-[linear-gradient(100deg,var(--color-primary)_10%,var(--color-background)_30%,var(--color-background)_50%,var(--color-primary)_70%,var(--color-background)_90%)]",
            "bg-[length:200%_200%] animate-aurora blur-[120px]"
          )}
        />
      </div>
      {children}
    </div>
  );
}
