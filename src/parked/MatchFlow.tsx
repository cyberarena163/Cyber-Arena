import clsx from "clsx";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ease } from "../lib/motion";
import { CORAL, Circled, LessonHead, MINT, SKY, YELLOW } from "../landing/chalk";
import { LOOP_BEATS, PHASES } from "./content";
import { Reveal, Section } from "../landing/parts";

const TOTAL = 42; // minutes drawn on the ruler
// chalk colour and hatching for each phase: briefing, orientation, live, freeze, debrief
const PHASE_COLOR = ["#c2c9bc", SKY, YELLOW, CORAL, MINT];

function hatch(color: string, dense = false) {
  const gap = dense ? 7 : 11;
  return `repeating-linear-gradient(-45deg, ${color} 0 2px, transparent 2px ${gap}px)`;
}

/** The class period as a chalk timeline on a ruler, each phase hatched in its own colour. */
function Timeline() {
  const barRef = useRef<HTMLDivElement>(null);
  const inView = useInView(barRef, { once: true, amount: 0.8 });

  return (
    <Reveal className="mt-16">
      <div ref={barRef} className="relative" aria-hidden>
        <div className="flex h-16 gap-1.5">
          {PHASES.map((p, i) => (
            <div key={p.name} className="relative min-w-[30px] basis-0" style={{ flexGrow: p.minutes }}>
              <motion.div
                className="chalk absolute inset-0 origin-left rounded-[10px] border-2"
                style={{ borderColor: PHASE_COLOR[i], backgroundImage: hatch(PHASE_COLOR[i], i === 2) }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={inView ? { scaleX: 1, opacity: 1 } : {}}
                transition={{ duration: 0.55, ease, delay: 0.15 + i * 0.14 }}
              />
              {i === 2 && (
                <motion.span
                  className="hand relative flex h-full items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.75 }}
                >
                  <span className="rounded-md bg-board px-2 text-[26px] leading-none text-yellow">the live round</span>
                </motion.span>
              )}
            </div>
          ))}
          <div className="basis-0" style={{ flexGrow: TOTAL - PHASES.reduce((s, p) => s + p.minutes, 0) }} />
        </div>

        {/* ruler */}
        <div className="chalk relative mt-3 h-6 border-t-2 border-chalk/50">
          {Array.from({ length: TOTAL / 5 + 1 }, (_, k) => k * 5).map((m) => (
            <span key={m} className="absolute top-0 -translate-x-1/2" style={{ left: `${(m / TOTAL) * 100}%` }}>
              <span className="mx-auto block h-2 w-0.5 bg-chalk/50" />
              <span className="mt-1 block font-mono text-[11px] text-chalk-3">{m}</span>
            </span>
          ))}
        </div>
        <div className="hand mt-2 text-right text-[18px] text-chalk-3">minutes</div>
      </div>

      <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
        {PHASES.map((p, i) => (
          <li key={p.name}>
            <div className="flex items-baseline justify-between gap-2 border-b border-chalk/15 pb-2">
              <span className="text-[16px] font-semibold text-chalk">{p.name}</span>
              <span className="hand text-[22px] leading-none whitespace-nowrap" style={{ color: PHASE_COLOR[i] }}>
                {p.label}
              </span>
            </div>
            <p className="mt-3 text-[14.5px] leading-[23px] text-chalk-2">{p.text}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

const BEAT_MS = 1800;

/** The five beats of the live round in a row; the current one gets circled in chalk. */
function LiveLoop() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => setBeat((b) => (b + 1) % LOOP_BEATS.length), BEAT_MS);
    return () => window.clearInterval(id);
  }, [reduce, inView]);

  return (
    <Reveal className="mt-20">
      <div ref={ref} className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="board-title chalk text-[28px] font-semibold">Inside the live round</h3>
        <p className="text-[15px] text-chalk-3">Every student runs this loop on two targets and their own lab at once</p>
      </div>

      <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-5 sm:gap-4">
        {LOOP_BEATS.map((b, i) => {
          const on = !reduce && i === beat;
          return (
            <li key={b.name} className="relative">
              <div className="flex items-center gap-2">
                <span
                  className={clsx("hand text-[34px] leading-none transition-colors duration-300", on ? "text-yellow" : "text-chalk-3")}
                >
                  {on ? (
                    <Circled color={YELLOW} delay={0} key={beat}>
                      {b.name}
                    </Circled>
                  ) : (
                    b.name
                  )}
                </span>
                {i < LOOP_BEATS.length - 1 && <span className="hand ml-auto hidden text-[28px] text-chalk-3 sm:inline">→</span>}
              </div>
              <p className={clsx("mt-3 text-[14.5px] leading-[23px] transition-colors duration-300", on ? "text-chalk" : "text-chalk-3")}>{b.text}</p>
            </li>
          );
        })}
      </ol>
      <p className="hand mt-6 text-[22px] text-chalk-3">…and round again until the bell ↺</p>
    </Reveal>
  );
}

export function MatchFlow() {
  return (
    <Section id="how">
      <LessonHead
        lesson="3"
        kicker="the match"
        title={
          <>
            One match fits in <Circled color={YELLOW}>one period</Circled>
          </>
        }
        sub="About forty minutes from room code to debrief. The live round is the twenty in the middle. Everything around it is there so students know what they did and why it worked."
      />
      <Timeline />
      <LiveLoop />
    </Section>
  );
}
