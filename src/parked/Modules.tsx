import clsx from "clsx";
import { CORAL, LessonHead, MINT, SKY, Underline, YELLOW } from "../landing/chalk";
import { CATALOG, FORGE_STEPS } from "./content";
import { Reveal, Section } from "../landing/parts";

const STEP_COLORS = [SKY, CORAL, YELLOW, MINT];
const NOTE_TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-[1.5deg]"];

export function Modules() {
  return (
    <Section id="modules">
      <LessonHead
        lesson="6"
        kicker="where modules come from"
        title={
          <>
            Every module is <Underline color={MINT}>proven</Underline> before a student sees it
          </>
        }
        sub="Modules are written and reviewed by people, never generated on the fly. Each one ships with a test that proves the flaw, a test that proves the fix and checks that normal features still work."
      />

      <ol className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {FORGE_STEPS.map((step, i) => (
          <li key={step.name}>
            <Reveal delay={i * 0.06}>
              <div className="flex items-center gap-3">
                <span
                  className="chalk grid size-11 shrink-0 place-items-center rounded-full border-[2.5px] font-[family-name:var(--font-hand)] text-[24px] font-bold"
                  style={{ borderColor: STEP_COLORS[i], color: STEP_COLORS[i] }}
                >
                  {i + 1}
                </span>
                <h3 className="board-title chalk text-[26px] font-semibold">{step.name}</h3>
                {i < FORGE_STEPS.length - 1 && <span className="hand ml-auto hidden text-[30px] leading-none text-chalk-3 lg:inline">→</span>}
              </div>
              <p className="mt-4 text-[15px] leading-[24px] text-chalk-2">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="board-title chalk text-[28px] font-semibold">The library</h3>
          <p className="text-[14px] text-chalk-3">Topics follow the OWASP Top 10</p>
        </div>

        <div className="mt-8 space-y-10">
          {CATALOG.map((group, g) => (
            <div key={group.release} className="grid grid-cols-1 gap-4 sm:grid-cols-[150px_1fr] sm:items-start">
              <div className="hand pt-2 text-[24px] leading-none text-yellow">{group.release.toLowerCase()}</div>
              <div className="flex flex-wrap gap-4">
                {group.items.map((item, i) =>
                  g === 0 ? (
                    <div key={item.topic} className={clsx("note taped w-[210px] px-4 pt-5 pb-4", NOTE_TILTS[i % NOTE_TILTS.length])}>
                      <div className="text-[15px] leading-[20px] font-semibold text-ink">{item.topic}</div>
                      <div className="hand mt-2 text-[22px] leading-none text-ink-2">{item.module}</div>
                    </div>
                  ) : g === 1 ? (
                    <div
                      key={item.topic}
                      className={clsx("w-[150px] bg-[#cfe9f3] px-3 pt-3 pb-4 text-[14px] leading-[19px] font-medium text-ink shadow-[0_12px_18px_-12px_rgb(0_0_0/0.6)]", NOTE_TILTS[(i + 1) % NOTE_TILTS.length])}
                    >
                      {item.topic}
                    </div>
                  ) : (
                    <div key={item.topic} className="hand flex h-[64px] w-[150px] items-center justify-center rounded-[6px] border-2 border-dashed border-chalk/30 px-3 text-center text-[21px] leading-none text-chalk-3">
                      {item.topic.toLowerCase()}
                    </div>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
