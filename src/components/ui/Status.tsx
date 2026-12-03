import clsx from "clsx";
import type { ReactNode } from "react";

export type Tone = "ok" | "warn" | "bad" | "neutral";
export type Surface = "board" | "paper";

/* Chalk colours on the board, darker ink colours on paper, so both pass 4.5:1. */
const text: Record<Surface, Record<Tone, string>> = {
  board: { ok: "text-mint", warn: "text-warn", bad: "text-coral", neutral: "text-chalk-3" },
  paper: { ok: "text-mint-ink", warn: "text-warn-ink", bad: "text-coral-ink", neutral: "text-ink-3" },
};

const dot: Record<Tone, string> = {
  ok: "bg-mint",
  warn: "bg-warn",
  bad: "bg-coral",
  neutral: "bg-chalk-3",
};

/** A small chalk dot. On paper it gets a thin ink ring so pale colours still show. */
export function Dot({ tone, surface = "board", className }: { tone: Tone; surface?: Surface; className?: string }) {
  return (
    <span
      aria-hidden
      className={clsx("inline-block size-2 shrink-0 rounded-full", dot[tone], surface === "paper" && "ring-1 ring-ink/25", className)}
    />
  );
}

/** A status is always a dot plus a word, never colour alone. */
export function Status({
  tone,
  surface = "board",
  children,
  className,
}: {
  tone: Tone;
  surface?: Surface;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2",
        surface === "board" ? "chalk-fine font-board text-[18px] leading-6" : "font-sans text-[13px] leading-5 font-medium",
        text[surface][tone],
        className,
      )}
    >
      <Dot tone={tone} surface={surface} />
      {children}
    </span>
  );
}
