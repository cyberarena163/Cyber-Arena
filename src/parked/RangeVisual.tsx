import clsx from "clsx";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Crosshair, RotateCcw, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ease, useCountdown, useElementWidth } from "../lib/motion";
import { CHALK_3, CORAL, SKY } from "../landing/chalk";
import { LABS, MODULES, SCRIPT, assignedTargets, describe, type RangeEvent } from "./content";

/*
  The room: five labs drawn in a chalk ring, a live round playing out.
  Captures draw across the ring in coral, patched modules fill mint,
  and the list underneath narrates each verified event.
*/

const STEP_MS = 2600;
const LAP = SCRIPT.length + 1; // one extra beat for the reset

type ModState = "open" | "captured" | "patched";
type Step = { kind: "reset" } | RangeEvent;

/**
 * Ring geometry, laid out at real size for the space available.
 * Narrow screens get smaller nodes and a tighter ring instead of a
 * zoomed-out picture, so no text drops below 11px.
 */
function geometry(width: number) {
  const W = Math.max(280, width);
  const compact = W < 460;
  const nodeW = compact ? 106 : 124;
  const nodeH = compact ? 40 : 58;
  const R = Math.min(160, (W - nodeW) / 2 - 6);
  const CX = W / 2;
  const CY = 14 + nodeH / 2 + R;
  const H = Math.round(CY + R * Math.sin((54 * Math.PI) / 180) + nodeH / 2 + 18);
  const nodes = LABS.map((_, i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    return { x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) };
  });
  return { W, H, CX, CY, R, nodes, compact, nodeW };
}

type Geo = ReturnType<typeof geometry>;

function stepAt(n: number): Step {
  const p = n % LAP;
  return p === 0 ? { kind: "reset" } : SCRIPT[p - 1];
}

function statesAt(n: number): ModState[][] {
  const states: ModState[][] = LABS.map(() => MODULES.map(() => "open"));
  const p = n % LAP;
  for (const e of SCRIPT.slice(0, p)) {
    if (e.kind === "capture") states[e.to][e.module] = "captured";
    else states[e.lab][e.module] = "patched";
  }
  return states;
}

/** Inward-curving arc between two lab nodes. */
function arc(g: Geo, from: number, to: number) {
  const a = g.nodes[from];
  const b = g.nodes[to];
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const cx = mx + (g.CX - mx) * 0.8;
  const cy = my + (g.CY - my) * 0.8;
  return `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`;
}

const square: Record<ModState, string> = {
  open: "bg-transparent",
  captured: "bg-coral",
  patched: "bg-mint",
};

export function RangeVisual() {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { amount: 0.4 });
  const [n, setN] = useState(3);
  const [hovered, setHovered] = useState<number | null>(null);
  const focusSet = hovered === null ? null : new Set([hovered, ...assignedTargets(hovered)]);
  const [stageRef, width] = useElementWidth<HTMLDivElement>();
  const remaining = useCountdown(6 * 60 + 4);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => setN((v) => v + 1), STEP_MS);
    return () => window.clearInterval(id);
  }, [reduce, inView]);

  const current = stepAt(n);
  const states = statesAt(n);
  const g = geometry(width);
  const feed = [n, n - 1, n - 2].filter((i) => i >= 0);

  const targetOf = (s: Step) => (s.kind === "capture" ? s.to : s.kind === "patch" ? s.lab : -1);

  return (
    <div ref={panelRef} className="overflow-hidden rounded-[22px] border-[1.5px] border-chalk/15 bg-board-2/60">
      {/* Panel header */}
      <div className="flex h-14 items-center justify-between border-b border-chalk/10 px-5">
        <div className="flex items-baseline gap-2.5">
          <span className="hand text-[24px] leading-none text-chalk">School Portal</span>
          <span className="font-mono text-[12px] text-chalk-3">room K7Q-42</span>
        </div>
        <div className="flex items-center gap-4 text-[14px] text-chalk-3">
          <span className="hidden sm:inline">5 players</span>
          <span className="hand text-[22px] leading-none text-yellow">live</span>
        </div>
      </div>

      {/* The ring */}
      <div ref={stageRef} className="relative mt-2" style={{ height: g.H }}>
        {width > 0 && (
          <div className="absolute inset-0">
            <svg width={g.W} height={g.H} className="chalk absolute inset-0" aria-hidden>
              <circle cx={g.CX} cy={g.CY} r={g.R} fill="none" stroke={CHALK_3} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="2 10" strokeLinecap="round" />
              <circle cx={g.CX} cy={g.CY} r={g.compact ? 50 : 70} fill="none" stroke={CHALK_3} strokeWidth={2.5} />
              <AnimatePresence>
                {current.kind === "capture" && (
                  <motion.path
                    key={`arc-${n}`}
                    d={arc(g, current.from, current.to)}
                    fill="none"
                    stroke={CORAL}
                    strokeWidth={4}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 1 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ pathLength: { duration: 0.9, ease }, opacity: { duration: 0.4, ease } }}
                  />
                )}
              </AnimatePresence>
              {hovered !== null &&
                assignedTargets(hovered).map((target) => (
                  <motion.path
                    key={`scope-${hovered}-${target}`}
                    d={arc(g, hovered, target)}
                    fill="none"
                    stroke={SKY}
                    strokeWidth={3}
                    strokeDasharray="1 9"
                    strokeLinecap="round"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, ease }}
                  />
                ))}
            </svg>

            {/* Clock */}
            <div className="absolute text-center" style={{ left: g.CX, top: g.CY, transform: "translate(-50%, -50%)" }}>
              <div className={clsx("board-title chalk leading-none font-semibold tabular-nums", g.compact ? "text-[26px]" : "text-[36px]")}>
                {`${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`}
              </div>
              <div className="hand mt-1 text-[18px] leading-none text-chalk-3">left</div>
            </div>

            {/* Lab nodes */}
            {LABS.map((lab, i) => {
              const isTarget = targetOf(current) === i;
              const tone = current.kind === "patch" ? "patch" : "capture";
              return (
                <div
                  key={lab.lab}
                  tabIndex={0}
                  aria-label={`${lab.name}, ${lab.lab}. May test ${assignedTargets(i).map((t) => LABS[t].lab).join(" and ")}`}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className={clsx(
                    "absolute cursor-default rounded-[14px] border-2 bg-board outline-none transition-[border-color,background-color,opacity] duration-300 ease-out",
                    focusSet && !focusSet.has(i) && "opacity-35",
                    g.compact ? "px-2.5 py-1.5" : "px-3 py-2",
                    hovered === i
                      ? "border-sky bg-board-3"
                      : isTarget && tone === "capture"
                        ? "border-coral"
                        : isTarget && tone === "patch"
                          ? "border-mint"
                          : "border-chalk/35",
                  )}
                  style={{ width: g.nodeW, left: g.nodes[i].x, top: g.nodes[i].y, transform: "translate(-50%, -50%)" }}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className={clsx("hand leading-none text-chalk", g.compact ? "text-[19px]" : "text-[22px]")}>{lab.name}</span>
                    <span className="flex gap-1" aria-hidden>
                      {states[i].map((s, m) => (
                        <span key={m} className={clsx("size-3 rounded-[3px] border-[1.5px] border-chalk/60 transition-colors duration-500 ease-out", square[s])} />
                      ))}
                    </span>
                  </div>
                  {!g.compact && <div className="mt-1 font-mono text-[11px] leading-3 text-chalk-3">{lab.lab}</div>}

                  <AnimatePresence>
                    {isTarget && current.kind !== "reset" && (
                      <motion.span
                        key={`pts-${n}`}
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: [0, 1, 1, 0], y: [0, -8, -12, -16] }}
                        transition={{ duration: 2, times: [0, 0.2, 0.75, 1], ease, delay: current.kind === "capture" ? 0.7 : 0 }}
                        className={clsx(
                          "hand absolute -top-6 right-0 -rotate-6 text-[24px] leading-none tabular-nums",
                          current.kind === "capture" ? "text-yellow" : "text-mint",
                        )}
                      >
                        +{current.points}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 px-5 pb-4 text-[13px] text-chalk-3">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-3 rounded-[3px] border-[1.5px] border-chalk/60" />
          Open
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-3 rounded-[3px] border-[1.5px] border-chalk/60 bg-coral" />
          Flag captured
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-3 rounded-[3px] border-[1.5px] border-chalk/60 bg-mint" />
          Patched
        </span>
        {!g.compact && (
          <span className="hand ml-auto truncate text-[20px] text-sky">
            {hovered === null
              ? "point at a lab to see who it may test"
              : `${LABS[hovered].name} may test ${assignedTargets(hovered).map((t) => LABS[t].lab).join(" & ")}`}
          </span>
        )}
      </div>

      {/* Verified event feed */}
      <div className="border-t border-chalk/10 bg-board-deep/40 px-5 py-2">
        <ul className="relative" aria-live="off">
          <AnimatePresence mode="popLayout" initial={false}>
            {feed.map((i) => {
              const s = stepAt(i);
              const Icon = s.kind === "capture" ? Crosshair : s.kind === "patch" ? ShieldCheck : RotateCcw;
              return (
                <motion.li
                  layout
                  key={i}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: i === n ? 1 : 0.6, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="flex h-10 items-center gap-3 text-[14px]"
                >
                  <span className="w-10 shrink-0 font-mono text-[12px] text-chalk-3 tabular-nums">{s.kind === "reset" ? "00:00" : s.at}</span>
                  <Icon
                    size={15}
                    strokeWidth={1.75}
                    className={clsx("shrink-0", s.kind === "capture" ? "text-coral" : s.kind === "patch" ? "text-mint" : "text-chalk-3")}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1 truncate text-chalk-2">
                    {s.kind === "reset" ? "Teacher wiped the board: labs reset, flags rotated" : describe(s)}
                  </span>
                  {s.kind !== "reset" && (
                    <span className={clsx("hand text-[22px] leading-none tabular-nums", s.kind === "capture" ? "text-yellow" : "text-mint")}>
                      +{s.points}
                    </span>
                  )}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
