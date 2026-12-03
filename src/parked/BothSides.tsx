import clsx from "clsx";
import { Check, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { CORAL, LessonHead, MINT, Underline } from "../landing/chalk";
import { Reveal, Section } from "../landing/parts";

function Side({
  kicker,
  tone,
  title,
  text,
  note,
  tilt,
  children,
  delay,
}: {
  kicker: string;
  tone: "attack" | "defend";
  title: string;
  text: string;
  note: string;
  tilt: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="flex flex-col">
      <p className={clsx("hand text-[28px] leading-none", tone === "attack" ? "text-coral" : "text-mint")}>{kicker}</p>
      <h3 className="board-title chalk mt-3 text-[30px] leading-[1.1] font-semibold sm:text-[34px]">{title}</h3>
      <p className="mt-3 max-w-[30rem] text-[16px] leading-[26px] text-chalk-2">{text}</p>
      <div className="relative mt-12 flex flex-1 flex-col">
        <div className={clsx("paper taped flex flex-1 flex-col rounded-[4px]", tilt)}>{children}</div>
        <p
          className={clsx(
            "hand mt-5 -rotate-2 text-[24px] leading-none",
            tone === "attack" ? "text-coral" : "text-mint",
          )}
        >
          {note}
        </p>
      </div>
    </Reveal>
  );
}

function AttackMock() {
  return (
    <>
      <div className="flex h-12 items-center gap-3 border-b border-ink/10 px-4">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
        </span>
        <div className="flex h-8 min-w-0 flex-1 items-center gap-1.5 rounded-[8px] bg-paper-2 px-2.5 font-mono text-[12px] text-ink-2">
          <Lock size={12} strokeWidth={1.75} className="shrink-0 text-ink-3" aria-hidden />
          <span className="truncate">
            <span className="hidden sm:inline">lab-02.arena.local</span>/handouts/<span className="rounded-[3px] bg-[#fbe38a] px-1 font-semibold text-ink">1043</span>
          </span>
        </div>
      </div>

      <div className="flex-1 px-4 pt-4 pb-3">
        <div className="text-[14px] font-semibold text-ink">Handouts</div>
        <ul className="mt-2 divide-y divide-ink/10 text-[14px]">
          <li className="flex h-10 items-center justify-between gap-3">
            <span className="truncate text-ink">Physics worksheet 4</span>
            <span className="shrink-0 text-ink-3">Yours</span>
          </li>
          <li className="-mx-2 flex h-10 items-center justify-between gap-3 rounded-[6px] bg-[#fde3da] px-2">
            <span className="truncate text-ink">Chemistry notes, unit 2</span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-ink-2">
              <span className="font-mono text-[12px]">student-07</span>
              <span className="font-semibold text-coral-ink">· not yours</span>
            </span>
          </li>
          <li className="flex h-10 items-center justify-between gap-3">
            <span className="truncate text-ink">History timeline, term 1</span>
            <span className="shrink-0 text-ink-3">Yours</span>
          </li>
        </ul>
      </div>

      <div className="flex items-center gap-3 border-t border-ink/10 px-4 py-3">
        <div className="flex h-9 min-w-0 flex-1 items-center rounded-[8px] border border-ink/20 px-2.5 font-mono text-[12px] text-ink-2">
          flag{"{"}…{"}"}
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-mint-ink">
          <Check size={15} strokeWidth={2.25} aria-hidden />
          Accepted
        </span>
        <span className="hand shrink-0 text-[26px] leading-none text-coral-ink tabular-nums">+100</span>
      </div>
    </>
  );
}

function PatchOption({ label, result, tone, selected }: { label: string; result: string; tone: "ok" | "bad"; selected?: boolean }) {
  return (
    <div className={clsx("flex items-center gap-3 rounded-[8px] border px-3 py-3", selected ? "border-mint-ink/50 bg-[#e3f3e6]" : "border-ink/15")}>
      <span
        aria-hidden
        className={clsx("grid size-4 shrink-0 place-items-center rounded-full border-[1.5px]", selected ? "border-mint-ink bg-mint-ink" : "border-ink/30")}
      >
        {selected && <span className="size-1.5 rounded-full bg-white" />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <span className="text-[14px] text-ink">{label}</span>
        <span className={clsx("shrink-0 text-[12.5px] font-medium", tone === "ok" ? "text-mint-ink" : "text-coral-ink")}>{result}</span>
      </span>
    </div>
  );
}

function DefendMock() {
  return (
    <>
      <div className="flex h-12 items-center justify-between gap-3 border-b border-ink/10 px-4 text-[14px]">
        <span className="font-semibold text-ink">Your lab events</span>
        <span className="font-mono text-[12px] text-ink-3">lab-03.arena.local</span>
      </div>

      <div className="flex items-center gap-3 px-4 py-3 text-[14px]">
        <span className="w-10 shrink-0 font-mono text-[12px] text-ink-3 tabular-nums">04:52</span>
        <span className="min-w-0 flex-1 truncate text-ink">Document read for another account succeeded</span>
        <span className="shrink-0 text-[13px] font-semibold text-coral-ink">Exposed</span>
      </div>

      <div className="flex-1 space-y-2 border-t border-ink/10 px-4 py-4">
        <div className="text-[12.5px] text-ink-3">Choose a patch</div>
        <PatchOption label="Hide the handouts link from the menu" result="Fails 2 of 6 checks" tone="bad" />
        <PatchOption label="Check the owner on every document read" result="Passes 14 of 14" tone="ok" selected />
      </div>

      <div className="flex items-center gap-3 border-t border-ink/10 px-4 py-3 text-[14px]">
        <span className="inline-flex items-center gap-1 font-semibold text-mint-ink">
          <Check size={15} strokeWidth={2.25} aria-hidden />
          Patched
        </span>
        <span className="min-w-0 truncate text-ink-3">then +10 every five minutes it holds</span>
        <span className="hand ml-auto text-[26px] leading-none text-mint-ink tabular-nums">+120</span>
      </div>
    </>
  );
}

export function BothSides() {
  return (
    <Section id="sides">
      <LessonHead
        lesson="4"
        kicker="both sides"
        title={
          <>
            Every flaw, from <Underline color={CORAL}>both</Underline> <Underline color={MINT} delay={0.5}>sides</Underline>
          </>
        }
        sub="Each module is one broken trust boundary with a fix you can test. Students meet it as the attacker on a classmate's lab and as the defender on their own. This one is called Document ownership."
      />

      <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
        <Side
          kicker="when you attack →"
          tone="attack"
          title="Notice what the portal trusts"
          text="Every handout link carries a document number. Change it and the portal hands over someone else's file. That one request is the flaw, and the flag inside proves it."
          note="↑ one number, one wrong file"
          tilt="-rotate-[0.8deg] [--tape-x:30%]"
        >
          <AttackMock />
        </Side>
        <Side
          kicker="when you defend →"
          tone="defend"
          title="Fix the rule, not the symptom"
          text="The same request shows up in your own lab's events. Hiding the link changes nothing. Checking the owner on every read closes it, and the tests prove normal features still work."
          note="↑ hiding it isn't fixing it"
          tilt="rotate-[0.8deg] [--tape-x:70%] [--tape-r:3deg]"
          delay={0.08}
        >
          <DefendMock />
        </Side>
      </div>
    </Section>
  );
}
