import { Box, EyeOff, Pause, type LucideIcon } from "lucide-react";
import { ScopeTag } from "../components/ui/ScopeTag";
import { LessonHead, Underline, YELLOW } from "../landing/chalk";
import { Reveal, Section } from "../landing/parts";

const OFF_LIMITS = ["the host computer", "the router", "school services", "the internet", "classmates' accounts"];

const RULES: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Box,
    title: "Sealed labs",
    text: "Each lab is a disposable container with no internet, no route to the host and its own CPU and memory limits. It is destroyed when the match ends.",
  },
  {
    icon: Pause,
    title: "The teacher holds the controls",
    text: "Pause, reset or end any lab from the host console. Nothing scores while a match is paused, and every action is logged.",
  },
  {
    icon: EyeOff,
    title: "Nothing real is at stake",
    text: "Flags are synthetic, records are fictional and students play under nicknames. Raw event logs are deleted within a week.",
  },
];

export function Safety() {
  return (
    <Section id="safety">
      <LessonHead
        lesson="7"
        kicker="rules of the room"
        title={
          <>
            Built to stay <Underline color={YELLOW}>inside the room</Underline>
          </>
        }
        sub="Intentionally vulnerable software belongs in a sealed box. Every lab runs on one host computer, off the internet, with the teacher in charge."
      />

      <Reveal className="mt-14 rounded-[22px] border-[1.5px] border-chalk/15 bg-board-2/60">
        <div className="grid grid-cols-1 gap-4 border-b border-chalk/10 p-6 sm:grid-cols-[180px_1fr] sm:items-center sm:p-8">
          <div className="hand text-[26px] leading-none text-mint">Falcon may test:</div>
          <div className="flex flex-wrap items-center gap-2.5">
            <ScopeTag host="lab-02.arena.local" />
            <ScopeTag host="lab-04.arena.local" />
            <span className="ml-1 text-[14px] text-chalk-3">Assigned for this round, shown on every screen</span>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-[180px_1fr] sm:items-center sm:p-8">
          <div className="hand text-[26px] leading-none text-coral">Off limits:</div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {OFF_LIMITS.map((x) => (
              <span key={x} className="hand text-[23px] leading-none text-chalk-3 line-through decoration-coral decoration-2">
                {x}
              </span>
            ))}
            <span className="text-[14px] text-chalk-3">Blocked where possible, logged if tried</span>
          </div>
        </div>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-10">
        {RULES.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.06}>
            <span className="chalk grid size-12 place-items-center rounded-full border-2 border-chalk/50 text-chalk">
              <r.icon size={20} strokeWidth={1.75} aria-hidden />
            </span>
            <h3 className="mt-5 text-[18px] font-semibold text-chalk">{r.title}</h3>
            <p className="mt-2 text-[15px] leading-[24px] text-chalk-2">{r.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
