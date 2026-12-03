import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { ease } from "../lib/motion";
import { BugSprite } from "./Bug";
import { CHALK, CHALK_3, CORAL, Circled, LessonHead, MINT, YELLOW } from "./chalk";
import { Reveal, Section } from "./parts";

const HAND = "Caveat Variable, cursive";
const BOARD_FONT = "Patrick Hand, cursive";

/** A small chalk drawing that sketches itself when it scrolls into view. */
function Doodle({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 200 120" className="chalk block h-auto w-[200px] overflow-visible" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function useDraw() {
  const reduce = useReducedMotion();
  return (delay = 0, duration = 0.6) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: { once: true, amount: 0.6 },
          transition: { duration, ease, delay },
        };
}

const line = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function JoinDoodle() {
  const draw = useDraw();
  return (
    <Doodle label="A room code written on the board">
      <motion.path d="M18 24 C 80 19, 140 25, 182 20 C 184 50, 183 76, 182 100 C 120 104, 60 98, 16 102 C 18 76, 17 50, 18 24" stroke={CHALK} strokeWidth={2.6} {...line} {...draw(0, 0.8)} />
      <text x={100} y={48} textAnchor="middle" fontFamily={HAND} fontWeight={600} fontSize={18} fill={CHALK_3}>
        today's room
      </text>
      <text x={100} y={84} textAnchor="middle" fontFamily={BOARD_FONT} fontSize={32} letterSpacing={3} fill={YELLOW}>
        K7Q-42
      </text>
    </Doodle>
  );
}

function PlayDoodle() {
  const draw = useDraw();
  return (
    <Doodle label="A bug circled in coral, an arrow, and a shield with a tick">
      <BugSprite x={22} y={30} width={56} height={56} />
      <motion.path d="M48 22 C 76 18, 92 40, 88 62 C 84 88, 54 98, 32 88 C 10 78, 8 46, 26 30 C 34 24, 44 22, 56 24" stroke={CORAL} strokeWidth={3} {...line} {...draw(0, 0.7)} />
      <motion.path d="M98 60 C 106 58, 114 60, 120 59" stroke={CHALK_3} strokeWidth={2.6} {...line} {...draw(0.6, 0.3)} />
      <motion.path d="M113 53 L121 59 L113 66" stroke={CHALK_3} strokeWidth={2.6} {...line} {...draw(0.85, 0.2)} />
      <motion.path d="M158 22 C 168 28, 180 28, 190 24 C 192 58, 182 84, 158 98 C 134 84, 124 58, 126 24 C 136 28, 148 28, 158 22" stroke={MINT} strokeWidth={3} {...line} {...draw(0.9, 0.7)} />
      <motion.path d="M144 58 L155 70 L173 46" stroke={MINT} strokeWidth={3.5} {...line} {...draw(1.5, 0.3)} />
    </Doodle>
  );
}

function ExplainDoodle() {
  const draw = useDraw();
  return (
    <Doodle label="A speech bubble saying because">
      <motion.path
        d="M30 22 C 80 16, 150 18, 176 28 C 188 48, 184 72, 160 80 C 140 82, 126 82, 112 82 L 88 104 L 92 82 C 70 82, 54 82, 40 80 C 20 72, 16 42, 30 22"
        stroke={CHALK}
        strokeWidth={2.6}
        {...line}
        {...draw(0, 0.9)}
      />
      <text x={100} y={60} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={30} fill={YELLOW}>
        because…
      </text>
    </Doodle>
  );
}

const STEPS = [
  {
    doodle: <JoinDoodle />,
    title: "Join the room",
    time: "5 min",
    text: "The teacher starts a match and writes the room code on the board. Students join with a nickname.",
  },
  {
    doodle: <PlayDoodle />,
    title: "Find it, fix it",
    time: "20 min",
    text: "Find the flaw in a classmate's portal. Fix the same flaw in your own. The server checks every move.",
  },
  {
    doodle: <ExplainDoodle />,
    title: "Explain why",
    time: "10 min",
    text: "Replay the round together. Everyone explains what broke and why their fix works.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how">
      <LessonHead
        lesson="1"
        kicker="how a match works"
        title={
          <>
            Three steps, <Circled color={YELLOW}>one period</Circled>
          </>
        }
      />

      <ol className="mt-14 grid grid-cols-1 gap-14 md:grid-cols-3 md:gap-10">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.08}>
              <div className="flex h-[124px] items-end">{s.doodle}</div>
              <div className="mt-6 flex items-baseline gap-3">
                <span className="hand text-[34px] leading-none text-yellow">{i + 1}.</span>
                <h3 className="board-title chalk text-[28px] leading-none font-semibold">{s.title}</h3>
                <span className="hand ml-auto text-[22px] leading-none text-chalk-3">{s.time}</span>
              </div>
              <p className="chalk-fine mt-4 text-[20px] leading-[31px] text-chalk-2">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-16 text-center">
        <p className="hand text-[26px] leading-tight text-chalk-2">
          <span className="text-yellow">+100</span> for finding a flag <span className="text-chalk-3">·</span>{" "}
          <span className="text-mint">+120</span> for a fix that passes every check
        </p>
      </Reveal>
    </Section>
  );
}
