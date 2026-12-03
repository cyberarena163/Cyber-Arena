import { motion, useReducedMotion } from "motion/react";
import { ease } from "../lib/motion";
import { LessonHead, MINT, Underline, YELLOW } from "./chalk";
import { Reveal, Section } from "./parts";

const RULES = [
  {
    title: "Offline, on one computer",
    text: "Every lab runs on the teacher's host computer. Nothing can reach the internet or the school network.",
  },
  {
    title: "Fictional on purpose",
    text: "Made-up records, fake flags and nicknames only. Every lab is wiped when the match ends.",
  },
  {
    title: "The teacher is in charge",
    text: "Pause, reset or end any lab at any time. Every action is logged.",
  },
];

/** A chalk tick, drawn when it scrolls into view. */
function Tick({ delay }: { delay: number }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 40 34" className="chalk w-10 overflow-visible" aria-hidden>
      <motion.path
        d="M4 18 L15 29 L36 4"
        fill="none"
        stroke={MINT}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.4, ease, delay }}
      />
    </svg>
  );
}

export function Safety() {
  return (
    <Section id="safety">
      <LessonHead
        lesson="2"
        kicker="rules of the room"
        title={
          <>
            Safe for school, <Underline color={YELLOW}>by design</Underline>
          </>
        }
      />

      <ul className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
        {RULES.map((r, i) => (
          <li key={r.title}>
            <Reveal delay={i * 0.08}>
              <Tick delay={0.2 + i * 0.15} />
              <h3 className="board-title chalk mt-5 text-[26px] leading-tight font-semibold">{r.title}</h3>
              <p className="chalk-fine mt-3 text-[20px] leading-[31px] text-chalk-2">{r.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
