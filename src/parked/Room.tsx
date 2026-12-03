import { CORAL, LessonHead, SKY, Underline, YELLOW } from "../landing/chalk";
import { RangeVisual } from "./RangeVisual";
import { Reveal, Section } from "../landing/parts";

const FACTS = [
  {
    title: "One portal each",
    text: "Every student gets a fresh copy of the School Portal, seeded with different names, IDs and flags.",
    color: SKY,
  },
  {
    title: "Two targets each",
    text: "You may test your two neighbours around the ring. Everything else is out of scope and blocked.",
    color: CORAL,
  },
  {
    title: "One referee",
    text: "The game server checks every flag and every patch, then tells the whole room what happened.",
    color: YELLOW,
  },
];

export function Room() {
  return (
    <Section id="room">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <LessonHead
            lesson="2"
            kicker="the room"
            title={
              <>
                Five labs, <Underline color={SKY}>one room</Underline>
              </>
            }
            sub="Up to five classmates sit in a ring. Point at a lab to see which two it may test."
          />
          <ol className="mt-10 space-y-6">
            {FACTS.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={0.05 * i} className="flex gap-4">
                  <span className="hand w-6 shrink-0 text-[32px] leading-[26px]" style={{ color: f.color }}>
                    {i + 1}.
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold text-chalk">{f.title}</h3>
                    <p className="mt-1 text-[15px] leading-[24px] text-chalk-2">{f.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal>
          <RangeVisual />
        </Reveal>
      </div>
    </Section>
  );
}
