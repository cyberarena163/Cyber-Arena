import clsx from "clsx";
import { Crosshair, Shield } from "lucide-react";

/** Every hostname is written as a scope tag. Targets carry a crosshair, your own lab a shield. */
export function ScopeTag({ host, kind = "target", className }: { host: string; kind?: "target" | "own"; className?: string }) {
  const Icon = kind === "own" ? Shield : Crosshair;
  return (
    <span
      className={clsx(
        "inline-flex h-8 items-center gap-1.5 rounded-full border-[1.5px] border-mint/60 pr-3 pl-2.5 font-mono text-[12.5px] leading-none text-chalk",
        className,
      )}
    >
      <Icon size={14} strokeWidth={1.75} className="text-mint" aria-hidden />
      {host}
    </span>
  );
}
