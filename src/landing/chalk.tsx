import clsx from "clsx";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { ease } from "../lib/motion";

/* Shared chalk colours for SVG drawings */
export const CHALK = "#eef0e4";
export const CHALK_2 = "#c2c9bc";
export const CHALK_3 = "#8fa196";
export const YELLOW = "#f6d86b";
export const CORAL = "#f59a80";
export const SKY = "#8fd0ea";
export const MINT = "#aee6b8";
export const BOARD = "#1e3a31";
export const BOARD_DEEP = "#15291f";

/**
 * SVG filters used by `.chalk`: wobbly edges plus grain where the chalk
 * skipped over the board. Mounted once at the top of the page.
 */
export function ChalkDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <filter id="chalk" x="-4%" y="-10%" width="108%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="wobble" />
        <feDisplacementMap in="SourceGraphic" in2="wobble" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="rough" />
        <feTurbulence type="fractalNoise" baseFrequency="1.9" numOctaves="1" seed="11" result="grain" />
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.5 0 0 0 1.45" result="mask" />
        <feComposite in="rough" in2="mask" operator="in" />
      </filter>
      <filter id="chalk-fine" x="-2%" y="-10%" width="104%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="wobble" />
        <feDisplacementMap in="SourceGraphic" in2="wobble" scale="1.1" xChannelSelector="R" yChannelSelector="G" result="rough" />
        <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="11" result="grain" />
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.1 0 0 0 1.5" result="mask" />
        <feComposite in="rough" in2="mask" operator="in" />
      </filter>
    </svg>
  );
}

/** A chalk line drawn under a word when it scrolls into view. */
export function Underline({ children, color = YELLOW, delay = 0.2 }: { children: ReactNode; color?: string; delay?: number }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        viewBox="0 0 200 20"
        preserveAspectRatio="none"
        className="chalk pointer-events-none absolute -bottom-[0.18em] left-[-2%] h-[0.32em] w-[104%] overflow-visible"
        aria-hidden
      >
        <motion.path
          d="M3 12 C 50 6, 100 15, 150 9 S 190 9, 197 10"
          fill="none"
          stroke={color}
          strokeWidth={4}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease, delay }}
        />
        <motion.path
          d="M14 16 C 70 12, 130 18, 186 14"
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity={0.7}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease, delay: delay + 0.45 }}
        />
      </svg>
    </span>
  );
}

/** A loose chalk loop drawn around a word. */
export function Circled({ children, color = SKY, delay = 0.3 }: { children: ReactNode; color?: string; delay?: number }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        viewBox="0 0 200 80"
        preserveAspectRatio="none"
        className="chalk pointer-events-none absolute top-[0.08em] -left-[0.2em] h-[1em] w-[calc(100%+0.4em)] overflow-visible"
        aria-hidden
      >
        <motion.path
          d="M36 10 C 96 -2, 190 4, 195 36 C 200 70, 80 82, 22 66 C -4 56, 2 22, 52 9 C 84 2, 120 4, 140 8"
          fill="none"
          stroke={color}
          strokeWidth={3.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay }}
        />
      </svg>
    </span>
  );
}

/** Lesson kicker, serif title written in chalk, and a short standfirst. */
export function LessonHead({
  lesson,
  kicker,
  title,
  sub,
  className,
  center,
}: {
  lesson: string;
  kicker: string;
  title: ReactNode;
  sub?: ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      className={clsx("max-w-[46rem]", center && "mx-auto text-center", className)}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease }}
    >
      <p className="hand text-[26px] leading-none text-yellow">
        Lesson {lesson} <span className="text-chalk-3">·</span> {kicker}
      </p>
      <h2 className="board-title chalk mt-4 text-[38px] leading-[1.08] font-semibold tracking-[-0.01em] text-balance sm:text-[52px]">
        {title}
      </h2>
      {sub && <p className="chalk-fine mt-5 max-w-[40rem] text-[20px] leading-[31px] text-pretty text-chalk-2">{sub}</p>}
    </motion.div>
  );
}

/** The chalk tray along the bottom of the board, with chalk and a felt eraser. */
export function ChalkTray({ className }: { className?: string }) {
  return (
    <div aria-hidden className={clsx("relative h-[22px]", className)}>
      <div className="absolute inset-x-0 bottom-0 h-[16px] bg-[linear-gradient(to_bottom,#a06b42,#8b5a36_40%,#6a4125)] shadow-[0_8px_16px_-6px_rgb(0_0_0/0.6)]" />
      <div className="absolute inset-x-0 bottom-[14px] h-[3px] bg-[#b98257]" />
      {/* chalk sticks */}
      <div className="absolute bottom-[15px] left-[12%] flex items-end gap-6">
        <span className="h-[9px] w-[46px] rounded-[3px] bg-chalk shadow-[inset_0_-2px_0_rgb(0_0_0/0.12)]" />
        <span className="h-[9px] w-[30px] rotate-[4deg] rounded-[3px] bg-yellow shadow-[inset_0_-2px_0_rgb(0_0_0/0.12)]" />
        <span className="h-[9px] w-[38px] -rotate-[3deg] rounded-[3px] bg-coral shadow-[inset_0_-2px_0_rgb(0_0_0/0.12)]" />
        <span className="h-[9px] w-[24px] rounded-[3px] bg-sky shadow-[inset_0_-2px_0_rgb(0_0_0/0.12)]" />
      </div>
      {/* felt eraser */}
      <div className="absolute right-[14%] bottom-[15px] h-[20px] w-[92px] rotate-[-2deg] overflow-hidden rounded-[4px] bg-[#c99a5b] shadow-[0_2px_3px_rgb(0_0_0/0.35)]">
        <div className="absolute inset-x-0 bottom-0 h-[7px] bg-[#3b3a38]" />
      </div>
    </div>
  );
}
