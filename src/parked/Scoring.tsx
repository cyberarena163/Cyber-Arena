import { CORAL, LessonHead, MINT, SKY, Underline, YELLOW } from "../landing/chalk";
import { SCORING } from "./content";
import { Reveal, Section } from "../landing/parts";

// attack figures in coral, defense in mint, held time in sky, penalties and zeros in plain chalk
const COLORS = [CORAL, CORAL, MINT, SKY, YELLOW, "#c2c9bc"];

export function Scoring() {
  return (
    <Section id="scoring">
      <LessonHead
        lesson="5"
        kicker="the marking scheme"
        title={
          <>
            Fixing counts as much as <Underline color={CORAL}>finding</Underline>
          </>
        }
        sub="Points only come from events the server has verified. Totals are added up from those events, never typed in, so a refresh or a retry can't count twice."
      />

      <Reveal className="mt-14">
        <dl className="grid grid-cols-1 gap-x-14 md:grid-cols-2">
          {SCORING.map((s, i) => (
            <div key={s.label} className="grid grid-cols-1 items-baseline gap-2 border-b-2 border-dashed border-chalk/15 py-6 sm:grid-cols-[190px_1fr] sm:gap-5">
              <dt className="board-title chalk text-[34px] leading-none font-semibold whitespace-nowrap tabular-nums sm:text-[40px]" style={{ color: COLORS[i] }}>
                {s.figure}
              </dt>
              <dd>
                <div className="text-[16px] font-semibold text-chalk">{s.label}</div>
                <div className="mt-1 text-[14.5px] leading-[22px] text-chalk-3">{s.note}</div>
              </dd>
            </div>
          ))}
        </dl>
        <p className="hand mt-6 text-[22px] text-chalk-3">marked by the server, not by hand ✓</p>
      </Reveal>
    </Section>
  );
}
