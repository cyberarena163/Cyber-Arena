import clsx from "clsx";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { Pause, Play } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { ease } from "../lib/motion";
import { BOARD, CHALK, CHALK_2, CHALK_3, CORAL, LessonHead, MINT, SKY, Underline, YELLOW } from "../landing/chalk";
import { REPLAY, REPLAY_END, type ReplayEvent, type Who } from "./content";
import { Reveal, Section } from "../landing/parts";

/*
  "Watch a round": a 20-minute live round between two classmates,
  replayed in 40 seconds as a chalk diagram of the host computer.
  Every beat is a verified event, the same record the debrief is built from.
*/

const SPEED = 30; // game seconds per real second
const HOLD_AT_END = 3; // real seconds to rest on the final frame
const WARN = "#f3b562";
const HAND = "Caveat Variable, cursive";
const MONO = "JetBrains Mono Variable, monospace";

const PLAYER: Record<Who, { name: string; lab: string; color: string }> = {
  falcon: { name: "Falcon", lab: "lab-03", color: SKY },
  kestrel: { name: "Kestrel", lab: "lab-02", color: CORAL },
};

/* ---------- Diagram geometry (viewBox 640 x 330) ---------- */

const NODE = { w: 168, h: 50 };
const POS = {
  falcon: { player: { x: 120, y: 40 }, lab: { x: 120, y: 266 } },
  kestrel: { player: { x: 520, y: 40 }, lab: { x: 520, y: 266 } },
  server: { x: 320, y: 164 },
};

const PATHS = {
  submit: {
    falcon: "M176 65 C176 134 200 164 236 164",
    kestrel: "M464 65 C464 134 440 164 404 164",
  },
  patch: { falcon: "M70 65 L70 241", kestrel: "M570 65 L570 241" },
  check: {
    falcon: "M272 190 C272 240 240 266 204 266",
    kestrel: "M368 190 C368 240 400 266 436 266",
  },
  // attacker's laptop -> opponent's lab, crossing under the server
  attack: {
    falcon: "M150 65 C180 280 420 260 478 241",
    kestrel: "M490 65 C460 280 220 260 162 241",
  },
};

type ModState = "open" | "captured" | "patched";
const other = (w: Who): Who => (w === "falcon" ? "kestrel" : "falcon");

function deriveState(fired: number) {
  const score = { falcon: 0, kestrel: 0 };
  // modules of each player's own lab: [Document ownership, Debug export]
  const labs: Record<Who, ModState[]> = { falcon: ["open", "open"], kestrel: ["open", "open"] };
  for (const e of REPLAY.slice(0, fired)) {
    if (e.who && e.points) score[e.who] += e.points;
    if (e.kind === "capture" && e.who && e.module !== undefined) labs[other(e.who)][e.module] = "captured";
    if (e.kind === "patch" && e.who && e.module !== undefined) labs[e.who][e.module] = "patched";
  }
  return { score, labs };
}

const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/* ---------- Pieces ---------- */

function Box({
  x,
  y,
  title,
  sub,
  stroke = CHALK_2,
  children,
}: {
  x: number;
  y: number;
  title: string;
  sub: string;
  stroke?: string;
  children?: ReactNode;
}) {
  return (
    <g transform={`translate(${x - NODE.w / 2} ${y - NODE.h / 2})`}>
      <rect width={NODE.w} height={NODE.h} rx={12} fill={BOARD} stroke={stroke} strokeWidth={2.5} />
      <text x={14} y={23} fontFamily={HAND} fontWeight={700} fontSize={22} fill={CHALK}>
        {title}
      </text>
      <text x={14} y={39} fontFamily={MONO} fontSize={10.5} fill={CHALK_3}>
        {sub}
      </text>
      {children}
    </g>
  );
}

/** A chalk stroke that sweeps from start to end, then fades. */
function Sweep({ d, color, delay = 0, dashed }: { d: string; color: string; delay?: number; dashed?: boolean }) {
  const maskId = useId();
  const timing = { duration: 1.9, times: [0, 0.4, 1], ease, delay };
  if (!dashed) {
    return (
      <motion.path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: [0, 1, 1], opacity: [1, 1, 0] }}
        transition={timing}
      />
    );
  }
  // pathLength drives stroke-dasharray, so a dotted line is revealed through a mask instead
  return (
    <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0] }} transition={timing}>
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="330">
        <motion.path d={d} fill="none" stroke="#fff" strokeWidth={10} initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 1] }} transition={timing} />
      </mask>
      <path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeDasharray="1 10" mask={`url(#${maskId})`} />
    </motion.g>
  );
}

/** A handwritten callout that appears beside a node for one beat. */
function Tag({ x, y, text, color, delay = 0 }: { x: number; y: number; text: string; color: string; delay?: number }) {
  return (
    <motion.text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily={HAND}
      fontWeight={700}
      fontSize={24}
      fill={color}
      stroke={BOARD}
      strokeWidth={7}
      strokeLinejoin="round"
      paintOrder="stroke"
      transform={`rotate(-4 ${x} ${y})`}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 2, times: [0, 0.15, 0.8, 1], ease, delay }}
    >
      {text}
    </motion.text>
  );
}

function Overlay({ e }: { e: ReplayEvent }) {
  if (!e.who) return null;
  const me = e.who;
  const them = other(me);
  const color = PLAYER[me].color;
  const myLab = POS[me].lab;
  const theirLab = POS[them].lab;
  const above = (p: { x: number; y: number }) => ({ x: p.x, y: p.y - 36 });
  const below = (p: { x: number; y: number }) => ({ x: p.x, y: p.y + 52 });

  switch (e.kind) {
    case "probe":
      return <Sweep d={PATHS.attack[me]} color={color} dashed />;
    case "capture":
      return (
        <>
          <Sweep d={PATHS.attack[me]} color={color} />
          <Sweep d={PATHS.submit[me]} color={color} delay={0.7} />
          <Tag {...below(POS.server)} text={`accepted! +${e.points}`} color={YELLOW} delay={1} />
        </>
      );
    case "bounce":
      return (
        <>
          <Sweep d={PATHS.attack[me]} color={color} dashed />
          <Tag {...above(theirLab)} text="refused" color={MINT} delay={0.7} />
        </>
      );
    case "reject":
      return (
        <>
          <Sweep d={PATHS.submit[me]} color={WARN} />
          <Tag {...below(POS.server)} text="already counted" color={WARN} delay={0.5} />
        </>
      );
    case "patch":
      return (
        <>
          <Sweep d={PATHS.patch[me]} color={MINT} />
          <Sweep d={PATHS.check[me]} color={MINT} delay={0.5} />
          <Tag {...above(myLab)} text="checks pass ✓" color={MINT} delay={0.9} />
        </>
      );
    case "fail":
      return (
        <>
          <Sweep d={PATHS.patch[me]} color={WARN} />
          <Sweep d={PATHS.check[me]} color={WARN} delay={0.5} />
          <Tag {...above(myLab)} text="2 checks fail" color={WARN} delay={0.9} />
        </>
      );
    case "hold":
      return <Tag {...above(myLab)} text={`held · +${e.points}`} color={YELLOW} />;
    default:
      return null;
  }
}

function Commentary({ text }: { text: string }) {
  const parts = text.split(/(Falcon|Kestrel)/);
  return (
    <>
      {parts.map((p, i) =>
        p === "Falcon" ? (
          <b key={i} className="font-semibold text-sky-ink">
            Falcon
          </b>
        ) : p === "Kestrel" ? (
          <b key={i} className="font-semibold text-coral-ink">
            Kestrel
          </b>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

function Score({ who, value, align }: { who: Who; value: number; align: "left" | "right" }) {
  const p = PLAYER[who];
  return (
    <div className={clsx("flex items-end gap-4", align === "right" && "flex-row-reverse text-right")}>
      <div>
        <div className="hand text-[28px] leading-none" style={{ color: p.color }}>
          {p.name}
        </div>
        <div className="mt-1 font-mono text-[11px] text-chalk-3">{p.lab}</div>
      </div>
      <div className="relative overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: "-60%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "60%", opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="board-title chalk block text-[44px] leading-none font-semibold tabular-nums sm:text-[56px]"
            style={{ color: p.color }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- The section ---------- */

export function Replay() {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { amount: 0.35 });
  const [playing, setPlaying] = useState(!reduce);
  const t = useMotionValue(reduce ? REPLAY_END : 0);
  const [fired, setFired] = useState(reduce ? REPLAY.length : 0);
  const rest = useRef(0);
  const dragging = useRef(false);

  useAnimationFrame((_, delta) => {
    if (!playing || !inView || dragging.current) return;
    const dt = Math.min(delta, 100) / 1000;
    let next = t.get() + dt * SPEED;
    if (next >= REPLAY_END) {
      next = REPLAY_END;
      rest.current += dt;
      if (rest.current > HOLD_AT_END) {
        rest.current = 0;
        next = 0;
      }
    }
    t.set(next);
  });

  useMotionValueEvent(t, "change", (v) => {
    const n = REPLAY.filter((e) => e.at <= v).length;
    setFired((prev) => (prev === n ? prev : n));
  });

  const playhead = useTransform(t, (v) => `${(v / REPLAY_END) * 100}%`);
  const progress = useTransform(t, (v) => v / REPLAY_END);
  const clockText = useTransform(t, (v) => clock(v));

  const seekTo = (clientX: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const r = rail.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    rest.current = 0;
    t.set(ratio * REPLAY_END);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    seekTo(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => dragging.current && seekTo(e.clientX);
  const onPointerUp = () => (dragging.current = false);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 30 : e.key === "ArrowLeft" ? -30 : 0;
    if (!step) return;
    e.preventDefault();
    t.set(Math.min(REPLAY_END, Math.max(0, t.get() + step)));
  };

  const { score, labs } = deriveState(fired);
  const current = fired > 0 ? REPLAY[fired - 1] : null;
  const feed = REPLAY.slice(0, fired).map((e, i) => ({ e, i })).reverse().slice(0, 5);
  const done = fired >= REPLAY.length;

  return (
    <Section id="replay">
      <LessonHead
        lesson="1"
        kicker="watch a round"
        title={
          <>
            Twenty minutes, <Underline>replayed</Underline> in forty seconds
          </>
        }
        sub="Two classmates, Falcon and Kestrel, each attack the other's portal and defend their own. Every beat below is a verified event, the same record the debrief is built from."
      />

      <Reveal className="mt-16">
        <div ref={panelRef} className="rounded-[22px] border-[1.5px] border-chalk/15 bg-board-2/60 p-5 sm:p-8">
          {/* Scoreboard */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-4 sm:gap-8">
            <Score who="falcon" value={score.falcon} align="left" />
            <div className="pb-1 text-center">
              <div className={clsx("hand text-[22px] leading-none whitespace-nowrap", done ? "text-chalk-3" : "text-yellow")}>{done ? "final" : "live"}</div>
              <motion.div className="mt-1.5 font-mono text-[16px] text-chalk tabular-nums">{clockText}</motion.div>
            </div>
            <Score who="kestrel" value={score.kestrel} align="right" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-start">
            {/* Diagram */}
            <div className="hidden md:block">
              <svg viewBox="0 0 640 330" className="chalk block h-auto w-full" role="img" aria-label="Two students, their labs and the game server on one host computer">
                {/* host boundary */}
                <rect x={16} y={100} width={608} height={222} rx={22} fill="none" stroke={CHALK_3} strokeWidth={2} strokeDasharray="10 8" strokeLinecap="round" />
                <text x={320} y={124} textAnchor="middle" fontFamily={HAND} fontWeight={600} fontSize={19} fill={CHALK_3}>
                  host computer · no internet
                </text>
                <text x={320} y={314} textAnchor="middle" fontFamily={HAND} fontWeight={600} fontSize={17} fill={CHALK_3}>
                  isolated lab network
                </text>

                {/* base wiring */}
                {(["falcon", "kestrel"] as Who[]).map((w) => (
                  <g key={w} fill="none" stroke={CHALK_3} strokeOpacity={0.55} strokeWidth={2} strokeLinecap="round">
                    <path d={PATHS.submit[w]} />
                    <path d={PATHS.patch[w]} />
                    <path d={PATHS.check[w]} />
                    <path d={PATHS.attack[w]} strokeDasharray="1 9" />
                  </g>
                ))}

                {/* event overlays */}
                <AnimatePresence>{current && <motion.g key={fired} exit={{ opacity: 0 }}>{<Overlay e={current} />}</motion.g>}</AnimatePresence>

                {/* nodes */}
                <Box x={POS.falcon.player.x} y={POS.falcon.player.y} title="Falcon" sub="student browser" stroke={SKY} />
                <Box x={POS.kestrel.player.x} y={POS.kestrel.player.y} title="Kestrel" sub="student browser" stroke={CORAL} />
                <Box x={POS.server.x} y={POS.server.y} title="Game server" sub="the referee" stroke={YELLOW} />
                {(["falcon", "kestrel"] as Who[]).map((w) => (
                  <Box key={w} x={POS[w].lab.x} y={POS[w].lab.y} title={`${PLAYER[w].name}'s lab`} sub={`${PLAYER[w].lab}.arena.local`}>
                    {labs[w].map((s, m) => (
                      <rect
                        key={m}
                        x={NODE.w - 42 + m * 16}
                        y={11}
                        width={12}
                        height={12}
                        rx={3}
                        style={{
                          fill: s === "open" ? BOARD : s === "patched" ? MINT : PLAYER[other(w)].color,
                          transition: "fill 0.5s cubic-bezier(0.22,1,0.36,1)",
                        }}
                        stroke={CHALK_2}
                        strokeWidth={2}
                      />
                    ))}
                  </Box>
                ))}
              </svg>

              <div className="hand mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-[20px]">
                <span className="text-sky">— Falcon's moves</span>
                <span className="text-coral">— Kestrel's moves</span>
                <span className="text-mint">— patch &amp; checks</span>
              </div>
            </div>

            {/* Commentary, on a sheet of paper */}
            <div className="paper taped min-h-[240px] rounded-[3px] md:min-h-[330px] px-6 pt-7 pb-5 [--tape-r:2deg] md:rotate-[0.8deg]">
              <div className="hand text-[26px] leading-none text-ink">Commentary</div>
              <ul className="relative mt-3" aria-live="off">
                <AnimatePresence mode="popLayout" initial={false}>
                  {feed.map(({ e, i }, k) => (
                    <motion.li
                      layout
                      key={i}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: k === 0 ? 1 : 0.55, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                      className="grid grid-cols-[44px_1fr] gap-3 border-b border-ink/10 py-2.5 text-[14px] leading-[21px] last:border-b-0"
                    >
                      <time className="pt-px font-mono text-[12px] text-ink-3 tabular-nums">{clock(e.at)}</time>
                      <span className="text-ink-2">
                        <Commentary text={e.text} />
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
                {feed.length === 0 && <li className="py-3 text-[14px] text-ink-3">The round is about to start</li>}
              </ul>
            </div>
          </div>

          {/* Timeline: a chalk line, with a magnet for the playhead */}
          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause replay" : "Play replay"}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffb8a3,#f59a80_55%,#d9785e)] text-board-deep shadow-[0_6px_12px_-4px_rgb(0_0_0/0.6)] transition-transform duration-150 active:scale-95"
            >
              {playing ? <Pause size={17} strokeWidth={2.25} /> : <Play size={17} strokeWidth={2.25} className="ml-0.5" />}
            </button>

            <div
              ref={railRef}
              role="slider"
              tabIndex={0}
              aria-label="Replay position"
              aria-valuemin={0}
              aria-valuemax={REPLAY_END}
              aria-valuenow={current?.at ?? 0}
              aria-valuetext={current ? clock(current.at) : "00:00"}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onKeyDown={onKey}
              className="relative h-11 flex-1 cursor-pointer touch-none rounded-md"
            >
              <div className="chalk absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-chalk/25">
                <motion.div className="h-full w-full origin-left rounded-full bg-chalk" style={{ scaleX: progress }} />
              </div>
              {REPLAY.filter((e) => e.who && e.kind !== "note").map((e) => (
                <span
                  key={e.at}
                  aria-hidden
                  className={clsx(
                    "absolute top-1/2 h-3.5 w-[3px] -translate-x-1/2 -translate-y-[130%] rounded-full",
                    e.kind === "capture" && (e.who === "falcon" ? "bg-sky" : "bg-coral"),
                    (e.kind === "patch" || e.kind === "hold") && "bg-mint",
                    (e.kind === "fail" || e.kind === "reject") && "bg-warn",
                    (e.kind === "probe" || e.kind === "bounce") && "bg-chalk-3",
                  )}
                  style={{ left: `${(e.at / REPLAY_END) * 100}%` }}
                />
              ))}
              <motion.div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: playhead }} aria-hidden>
                <div className="size-6 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff1b8,#f6d86b_55%,#d6b546)] shadow-[0_4px_8px_-2px_rgb(0_0_0/0.6)]" />
              </motion.div>
            </div>

            <div className="hidden shrink-0 font-mono text-[12px] text-chalk-3 tabular-nums sm:block">
              <motion.span className="text-chalk">{clockText}</motion.span> / 20:00
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
