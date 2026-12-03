import clsx from "clsx";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { ease } from "../lib/motion";
import { BugSprite } from "./Bug";

export function Mark({ className }: { className?: string }) {
  return (
    <span className={clsx("grid place-items-center rounded-[12px_9px_13px_8px/9px_12px_8px_13px] border-2 border-chalk/40 bg-board-3", className)}>
      <BugSprite className="w-[74%]" />
    </span>
  );
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark className="size-9" />
      <span className="board-title chalk text-[23px] leading-none font-semibold tracking-[-0.01em]">CyberArena</span>
    </span>
  );
}

/** Fades and rises once, the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={clsx("scroll-mt-[80px] py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-[1160px] px-6">{children}</div>
    </section>
  );
}

/**
 * Room code as a fill-in-the-blank on the board: "room code: ______ join →".
 * The student's way in.
 */
export function JoinCode({ className }: { className?: string }) {
  return (
    <form onSubmit={(e) => e.preventDefault()} className={clsx("chalk-fine flex items-end gap-3", className)}>
      <label htmlFor="room-code" className="pb-1 text-[21px] leading-none whitespace-nowrap text-chalk-2">
        room code:
      </label>
      <input
        id="room-code"
        maxLength={7}
        autoComplete="off"
        spellCheck={false}
        aria-describedby="room-code-hint"
        className="w-[5.6em] border-b-2 border-dashed border-chalk/55 bg-transparent px-1 pb-0.5 text-[24px] leading-none tracking-[0.12em] text-chalk uppercase transition-colors duration-150 outline-none focus:border-solid focus:border-yellow"
      />
      <span id="room-code-hint" className="sr-only">
        The six-character code your teacher wrote on the board
      </span>
      <button
        type="submit"
        className="pb-1 text-[21px] leading-none whitespace-nowrap text-yellow underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors duration-150 hover:decoration-yellow"
      >
        join →
      </button>
    </form>
  );
}
