import clsx from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type SVGProps } from "react";
import { ease } from "../lib/motion";
import { BOARD, BOARD_DEEP, CHALK, CORAL, YELLOW } from "./chalk";

/*
  The mascot: a chalk-doodle bug. It is "the flaw" — it wanders the board,
  hides in the drawings, and students can catch it.
*/

const LEGS_L = ["M24 30 L11 23", "M23 39 L9 39", "M24 47 L11 55"];
const LEGS_R = ["M40 30 L53 23", "M41 39 L55 39", "M40 47 L53 55"];

export function BugSprite({ walking, className, ...rest }: { walking?: boolean; className?: string } & SVGProps<SVGSVGElement>) {
  const leg = (d: string, i: number, side: 1 | -1) => (
    <path
      key={d}
      d={d}
      stroke={CHALK}
      strokeWidth={2.6}
      strokeLinecap="round"
      style={{
        transformBox: "fill-box",
        transformOrigin: side === 1 ? "100% 50%" : "0% 50%",
        animation: walking ? `wiggle ${0.22 + i * 0.03}s ${i % 2 ? "-0.11s" : "0s"} ease-in-out infinite` : undefined,
      }}
    />
  );
  return (
    <svg viewBox="0 0 64 64" className={clsx("chalk block overflow-visible", className)} aria-hidden {...rest}>
      {LEGS_L.map((d, i) => leg(d, i, 1))}
      {LEGS_R.map((d, i) => leg(d, i, -1))}
      <path d="M28 14 C 26 8, 22 6, 18 7" fill="none" stroke={CHALK} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M36 14 C 38 8, 42 6, 46 7" fill="none" stroke={CHALK} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={17.5} cy={7.2} r={1.9} fill={CHALK} />
      <circle cx={46.5} cy={7.2} r={1.9} fill={CHALK} />
      <ellipse cx={32} cy={40} rx={13.5} ry={16.5} fill={CORAL} stroke={CHALK} strokeWidth={2.6} />
      <path d="M32 26 L32 56" stroke={CHALK} strokeWidth={2} strokeLinecap="round" />
      <circle cx={25.5} cy={36} r={2.6} fill={BOARD_DEEP} opacity={0.55} />
      <circle cx={38.5} cy={36} r={2.6} fill={BOARD_DEEP} opacity={0.55} />
      <circle cx={26.5} cy={47} r={2.1} fill={BOARD_DEEP} opacity={0.55} />
      <circle cx={37.5} cy={47} r={2.1} fill={BOARD_DEEP} opacity={0.55} />
      <circle cx={32} cy={21} r={8} fill={BOARD} stroke={CHALK} strokeWidth={2.6} />
      <circle cx={28.6} cy={19.4} r={2.7} fill={CHALK} />
      <circle cx={35.4} cy={19.4} r={2.7} fill={CHALK} />
      <circle cx={29} cy={18.6} r={1.25} fill={BOARD_DEEP} />
      <circle cx={35.8} cy={18.6} r={1.25} fill={BOARD_DEEP} />
    </svg>
  );
}

type Spot = { x: number; y: number }; // percent of the container

const turn = (from: number, to: number) => {
  let d = ((to - from) % 360 + 540) % 360 - 180;
  return from + d;
};

/**
 * A bug that wanders between hiding spots inside its (relative) parent.
 * `aspect` is the parent's width / height, so it faces the way it walks.
 */
export function BugHunt({
  spots,
  aspect,
  size = "9%",
  onCatch,
  className,
}: {
  spots: Spot[];
  aspect: number;
  size?: string;
  onCatch?: () => void;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const [walking, setWalking] = useState(false);
  const [caught, setCaught] = useState(0);
  const [rot, setRot] = useState(0);
  const [dur, setDur] = useState(1);
  const timer = useRef<number | undefined>(undefined);

  const go = (next: number, quick = false) => {
    const a = spots[at];
    const b = spots[next];
    const angle = (Math.atan2((b.y - a.y) / aspect, b.x - a.x) * 180) / Math.PI + 90;
    setRot((r) => turn(r, angle));
    setDur(quick ? -0.7 : Math.max(0.9, Math.hypot(b.x - a.x, b.y - a.y) * 0.07));
    setWalking(true);
    setAt(next);
  };

  const pickNext = (far = false) => {
    if (far) {
      let best = 0;
      let bestD = -1;
      spots.forEach((s, i) => {
        const d = Math.hypot(s.x - spots[at].x, s.y - spots[at].y);
        if (d > bestD) [best, bestD] = [i, d];
      });
      return best;
    }
    let n = at;
    while (n === at) n = Math.floor(Math.random() * spots.length);
    return n;
  };

  // rest a moment, then wander off again
  const arrived = () => {
    setWalking(false);
    if (reduce) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => go(pickNext()), 1400 + Math.random() * 1600);
  };

  useEffect(() => {
    if (reduce) return;
    timer.current = window.setTimeout(() => go(pickNext()), 2600);
    return () => window.clearTimeout(timer.current);
  }, [reduce]); // eslint-disable-line react-hooks/exhaustive-deps

  const catchIt = () => {
    setCaught((c) => c + 1);
    onCatch?.();
    window.clearTimeout(timer.current);
    if (!reduce) timer.current = window.setTimeout(() => go(pickNext(true), true), 1100);
  };

  return (
    <motion.div
      className={clsx("absolute z-20 -translate-x-1/2 -translate-y-1/2", className)}
      style={{ width: size }}
      initial={false}
      animate={{ left: `${spots[at].x}%`, top: `${spots[at].y}%` }}
      // a negative duration marks a getaway sprint after being caught
      transition={{ duration: reduce ? 0 : Math.abs(dur), ease: dur < 0 ? "easeIn" : "easeInOut" }}
      onAnimationComplete={arrived}
    >
      <button
        type="button"
        onClick={catchIt}
        aria-label="Catch the bug"
        className="relative block w-full cursor-pointer rounded-full"
      >
        <motion.div animate={{ rotate: rot }} transition={{ duration: 0.25, ease }}>
          <BugSprite walking={walking} />
        </motion.div>
      </button>

      <AnimatePresence>
        {caught > 0 && (
          <motion.div key={caught} className="pointer-events-none absolute inset-0" initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0] }} transition={{ duration: 1.6, times: [0, 0.7, 1] }}>
            <svg viewBox="0 0 100 100" className="chalk absolute -inset-[45%] h-[190%] w-[190%] overflow-visible" aria-hidden>
              <motion.path
                d="M50 6 C 84 4, 98 34, 94 56 C 90 84, 56 98, 30 90 C 6 82, 0 52, 10 30 C 20 10, 46 2, 66 8"
                fill="none"
                stroke={YELLOW}
                strokeWidth={4}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease }}
              />
            </svg>
            <motion.span
              className="hand absolute bottom-full left-1/2 mb-[40%] -translate-x-1/2 rounded-md bg-board px-2 py-0.5 text-[24px] leading-none whitespace-nowrap text-yellow"
              initial={{ opacity: 0, y: 6, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ duration: 0.3, ease, delay: 0.25 }}
            >
              got it! +100
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
