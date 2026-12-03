import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Button } from "../components/ui/Button";
import { ease, useCountdown } from "../lib/motion";
import { BugHunt } from "./Bug";
import { CHALK, CHALK_2, CHALK_3, CORAL, Circled, MINT, SKY, Underline, YELLOW } from "./chalk";
import { JoinCode } from "./parts";

const HAND = "Caveat Variable, cursive";
const MONO = "JetBrains Mono Variable, monospace";

/* Hiding spots for the bug, as % of the sketch (viewBox 520 x 440) */
const SPOTS = [
  { x: 59, y: 18 },
  { x: 95, y: 12 },
  { x: 97, y: 38 },
  { x: 78, y: 61 },
  { x: 4, y: 33 },
  { x: 3, y: 64 },
  { x: 52, y: 91 },
  { x: 92, y: 88 },
];

export function Hero() {
  const [caught, setCaught] = useState(0);

  return (
    <section id="top" className="relative">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-14 px-6 pt-12 pb-20 lg:min-h-[calc(100dvh-73px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 lg:py-14">
        <div>
          <motion.p
            className="hand text-[28px] leading-none text-yellow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            Today's lesson:
          </motion.p>
          <motion.h1
            className="board-title chalk mt-4 text-[clamp(46px,6.2vw,82px)] leading-[1.04] font-semibold tracking-[-0.02em]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.15 }}
          >
            Find the{" "}
            <Underline color={CORAL} delay={0.7}>
              flaw.
            </Underline>
            <br />
            Fix{" "}
            <Circled color={SKY} delay={1.1}>
              your own.
            </Circled>
          </motion.h1>
          <motion.p
            className="hand chalk mt-3 -rotate-2 text-[36px] leading-none text-coral"
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 0.7, ease: "linear", delay: 1.7 }}
          >
            …then explain why.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.35 }}>
            <p className="chalk-fine mt-8 max-w-[32rem] text-[21px] leading-[33px] text-pretty text-chalk-2">
              A safe cyber range for the classroom. Students hunt for a hidden flaw in a classmate's school portal, then fix the
              same flaw in their own.
            </p>
            <div className="mt-10 flex flex-wrap items-end gap-x-8 gap-y-6">
              <Button variant="primary" size="lg">
                Host a match
              </Button>
              <JoinCode />
            </div>
          </motion.div>
        </div>

        <div className="relative">
          <LiveNote />
          <div className="relative">
            <BoardSketch />
            <BugHunt spots={SPOTS} aspect={520 / 440} size="10%" onCatch={() => setCaught((c) => c + 1)} />
          </div>
          <p className="hand mt-2 text-center text-[22px] text-chalk-3" aria-live="polite">
            {caught === 0 ? "psst… there's a bug on the board. catch it" : `bugs caught: ${caught}. it always comes back`}
          </p>
        </div>
      </div>
    </section>
  );
}

/** A teacher's sketch of the first module: the flaw, then the fix. Draws itself on load. */
function BoardSketch() {
  const reduce = useReducedMotion();
  const draw = (delay: number, duration = 0.6) =>
    reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration, ease, delay } };
  const write = (delay: number, duration = 0.5) =>
    reduce
      ? {}
      : {
          initial: { clipPath: "inset(-20% 100% -20% 0)" },
          animate: { clipPath: "inset(-20% -5% -20% 0)" },
          transition: { duration, ease: "linear" as const, delay },
        };
  const line = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  return (
    <svg
      viewBox="0 0 520 440"
      className="chalk block h-auto w-full overflow-visible"
      role="img"
      aria-label="A chalk sketch: changing the number in a handouts link opens another student's file. The fix checks the owner on every read, and all checks pass."
    >
      {/* the portal window */}
      <motion.path
        d="M22 58 C 180 54, 360 60, 498 56 C 500 110, 502 180, 498 236 C 340 240, 180 234, 24 238 C 20 180, 22 110, 22 58"
        stroke={CHALK}
        strokeWidth={3}
        {...line}
        {...draw(0.2, 1)}
      />
      <motion.path d="M24 100 C 180 96, 360 102, 497 98" stroke={CHALK} strokeWidth={2.5} {...line} {...draw(1, 0.4)} />
      {[46, 68, 90].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={79}
          r={6}
          stroke={CHALK_2}
          strokeWidth={2.5}
          fill="none"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 + i * 0.08 }}
        />
      ))}
      <motion.text x={112} y={86} fontFamily={MONO} fontSize={19} fill={CHALK_2} {...write(1.25, 0.5)}>
        /handouts/
        <tspan fill={CORAL} fontWeight={700}>
          1043
        </tspan>
      </motion.text>

      {/* page content */}
      <motion.text x={46} y={148} fontFamily={HAND} fontWeight={600} fontSize={33} fill={CHALK} {...write(1.5, 0.6)}>
        Chemistry notes, unit 2
      </motion.text>
      <motion.text x={46} y={182} fontFamily={MONO} fontSize={17} fill={CHALK_2} {...write(1.9, 0.45)}>
        owner: student-07
      </motion.text>
      <motion.path d="M46 208 C 120 205, 220 211, 330 207" stroke={CHALK_3} strokeWidth={2.5} {...line} {...draw(2.1, 0.4)} />
      <motion.path d="M46 224 C 100 222, 170 226, 236 223" stroke={CHALK_3} strokeWidth={2.5} {...line} {...draw(2.25, 0.3)} />

      {/* the flaw, annotated */}
      <motion.path
        d="M222 70 C 236 58, 282 58, 287 76 C 292 94, 240 98, 220 88 C 206 80, 214 66, 240 63"
        stroke={CORAL}
        strokeWidth={3}
        {...line}
        {...draw(2.5, 0.55)}
      />
      <motion.path d="M206 26 C 230 22, 248 32, 250 54" stroke={CORAL} strokeWidth={2.5} {...line} {...draw(2.8, 0.35)} />
      <motion.path d="M242 46 L250 57 L258 47" stroke={CORAL} strokeWidth={2.5} {...line} {...draw(3.1, 0.2)} />
      <motion.text x={24} y={34} fontFamily={HAND} fontWeight={600} fontSize={28} fill={CORAL} {...write(2.9, 0.5)}>
        change one number…
      </motion.text>
      <motion.text x={232} y={184} fontFamily={HAND} fontWeight={600} fontSize={29} fill={CORAL} {...write(3.3, 0.45)}>
        ← not you!
      </motion.text>
      <motion.text x={372} y={218} fontFamily={HAND} fontWeight={700} fontSize={32} fill={YELLOW} transform="rotate(-5 420 210)" {...write(3.7, 0.4)}>
        flag! +100
      </motion.text>

      {/* the fix */}
      <motion.text x={24} y={292} fontFamily={HAND} fontWeight={600} fontSize={30} fill={SKY} {...write(4.1, 0.4)}>
        the fix:
      </motion.text>
      <motion.path
        d="M22 306 C 180 302, 360 308, 498 304 C 499 324, 498 342, 497 358 C 340 362, 180 356, 23 360 C 21 342, 22 324, 22 306"
        stroke={CHALK_3}
        strokeWidth={2.5}
        {...line}
        {...draw(4.3, 0.7)}
      />
      <motion.text x={40} y={339} fontFamily={MONO} fontSize={17} fill={CHALK} style={{ fontVariantLigatures: "none" }} {...write(4.7, 0.7)}>
        if (doc.owner <tspan fill={SKY}>!== me</tspan>) deny()
      </motion.text>
      <motion.path d="M366 330 L380 345 L410 312" stroke={MINT} strokeWidth={5} {...line} {...draw(5.4, 0.35)} />
      <motion.text x={424} y={345} fontFamily={HAND} fontWeight={700} fontSize={34} fill={YELLOW} {...write(5.7, 0.35)}>
        +120
      </motion.text>
      <motion.text x={24} y={398} fontFamily={HAND} fontWeight={600} fontSize={27} fill={MINT} {...write(5.9, 0.5)}>
        14 / 14 checks pass
      </motion.text>
      <motion.text x={496} y={432} textAnchor="end" fontFamily={HAND} fontWeight={600} fontSize={22} fill={CHALK_3} {...write(6.2, 0.5)}>
        fig. 1 — document ownership
      </motion.text>
    </svg>
  );
}

/**
 * Sticky note shown when the host already has a match running on this
 * network. The page is served by the host itself, so it knows the room.
 */
function LiveNote() {
  const remaining = useCountdown(6 * 60 + 4);
  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");
  return (
    <motion.a
      href="#start"
      className="note taped relative z-30 mb-8 ml-auto block w-fit px-5 pt-4 pb-3 [--tape-r:4deg] lg:absolute lg:-top-20 lg:-right-4 lg:mb-0"
      initial={{ opacity: 0, y: -8, rotate: 6 }}
      animate={{ opacity: 1, y: 0, rotate: 2.5 }}
      transition={{ duration: 0.5, ease, delay: 1.2 }}
      whileHover={{ rotate: 0, y: -2 }}
    >
      <span className="hand block text-[26px] leading-none text-ink">Room K7Q-42 is live</span>
      <span className="mt-2 flex items-center gap-4 font-board text-[18px] leading-none text-ink-2 tabular-nums">
        {mm}:{ss} left
        <span className="text-sky-ink underline decoration-2 underline-offset-4">join →</span>
      </span>
    </motion.a>
  );
}
