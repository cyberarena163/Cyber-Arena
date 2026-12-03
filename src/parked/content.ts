/* Static copy and mock data for the landing page. */

export const LABS = [
  { lab: "lab-01", name: "Orion" },
  { lab: "lab-02", name: "Kestrel" },
  { lab: "lab-03", name: "Falcon" },
  { lab: "lab-04", name: "Nova" },
  { lab: "lab-05", name: "Atlas" },
];

export const MODULES = ["Document ownership", "Debug export"];

export type RangeEvent =
  | { kind: "capture"; from: number; to: number; module: number; points: number; at: string }
  | { kind: "patch"; lab: number; module: number; points: number; at: string };

/** A short scripted match the hero illustration plays on a loop. */
export const SCRIPT: RangeEvent[] = [
  { kind: "capture", from: 1, to: 2, module: 0, points: 100, at: "03:40" },
  { kind: "patch", lab: 2, module: 0, points: 120, at: "06:05" },
  { kind: "capture", from: 2, to: 3, module: 1, points: 100, at: "07:12" },
  { kind: "capture", from: 0, to: 4, module: 0, points: 100, at: "08:30" },
  { kind: "patch", lab: 3, module: 1, points: 120, at: "09:48" },
  { kind: "capture", from: 4, to: 0, module: 1, points: 100, at: "11:05" },
  { kind: "patch", lab: 4, module: 0, points: 120, at: "12:20" },
  { kind: "patch", lab: 0, module: 1, points: 120, at: "13:42" },
];

export function describe(e: RangeEvent) {
  if (e.kind === "capture") {
    return `${LABS[e.from].name} captured ${MODULES[e.module]} on ${LABS[e.to].lab}`;
  }
  return `${LABS[e.lab].name} patched ${MODULES[e.module]}`;
}

export const PHASES = [
  {
    name: "Briefing",
    minutes: 5,
    label: "5 min",
    text: "Students join with the room code, read the rules and confirm which labs they may touch",
  },
  {
    name: "Orientation",
    minutes: 5,
    label: "5 min",
    text: "Everyone explores their own portal first, so they know what normal looks like",
  },
  {
    name: "Live round",
    minutes: 20,
    label: "20 min",
    text: "Attack the two labs you are assigned, submit flags and patch your own as events arrive",
  },
  {
    name: "Score freeze",
    minutes: 2,
    label: "2 min",
    text: "Pending checks finish and points lock. Nothing scores after the bell",
  },
  {
    name: "Debrief",
    minutes: 10,
    label: "8–13 min",
    text: "Replay the timeline, compare fixes and explain the root cause of each flaw",
  },
];

export const SCORING = [
  { figure: "+100", label: "First flag on a module", note: "Unique per attacker and module" },
  { figure: "+150", label: "A second, different flaw", note: "Verified by the server, not the browser" },
  { figure: "+120", label: "A patch that passes every check", note: "Security tests and normal features both" },
  { figure: "+40", label: "Keeping it patched", note: "10 for every five minutes the lab stays healthy" },
  { figure: "−10 / −25", label: "Asking for a hint", note: "Hints teach the idea, never the flag" },
  { figure: "0", label: "Guesses, repeats and anything out of scope", note: "Rate limited, and the answer is never leaked" },
];

/** Each lab is tested by its two neighbours around the room. */
export const assignedTargets = (i: number) => [(i + 4) % 5, (i + 1) % 5];

/* ---------- Replay: one live round between two classmates ---------- */

export type Who = "falcon" | "kestrel";
export type ReplayKind = "note" | "probe" | "capture" | "bounce" | "reject" | "patch" | "fail" | "hold" | "freeze";
export type ReplayEvent = { at: number; who?: Who; kind: ReplayKind; module?: 0 | 1; points?: number; text: string };

export const REPLAY_END = 20 * 60;

export const REPLAY: ReplayEvent[] = [
  { at: 40, kind: "note", text: "Falcon and Kestrel each map the other's portal: sign-in, class list, handouts" },
  { at: 170, who: "kestrel", kind: "probe", module: 0, text: "Kestrel changes the number in a handout link on lab-03" },
  { at: 220, who: "kestrel", kind: "capture", module: 0, points: 100, text: "Kestrel submits the flag from Falcon's file. Accepted" },
  { at: 290, who: "falcon", kind: "note", text: "Falcon spots it in the lab events: a document served to the wrong account" },
  { at: 365, who: "falcon", kind: "patch", module: 0, points: 120, text: "Falcon patches Document ownership. 14 of 14 checks pass" },
  { at: 430, who: "kestrel", kind: "bounce", module: 0, text: "Kestrel replays the same request. The patch refuses it" },
  { at: 500, who: "kestrel", kind: "reject", text: "Kestrel resubmits the old flag. Rejected, it already counted" },
  { at: 570, who: "falcon", kind: "probe", module: 1, text: "Falcon finds a diagnostics export left switched on in lab-02" },
  { at: 615, who: "falcon", kind: "capture", module: 1, points: 100, text: "Falcon submits the flag from the export. Accepted" },
  { at: 665, who: "falcon", kind: "hold", points: 10, text: "Falcon's patch has held for five minutes" },
  { at: 720, who: "kestrel", kind: "fail", module: 1, text: "Kestrel hides the export link. 2 of 6 security checks still fail" },
  { at: 800, who: "kestrel", kind: "patch", module: 1, points: 120, text: "Kestrel turns the export off in production mode. All checks pass" },
  { at: 940, who: "falcon", kind: "capture", module: 0, points: 150, text: "Falcon tries the document trick on lab-02. A second flaw, worth 150" },
  { at: 965, who: "falcon", kind: "hold", points: 10, text: "Falcon's patch has held for ten minutes" },
  { at: 1100, who: "kestrel", kind: "hold", points: 10, text: "Kestrel's patch has held for five minutes" },
  { at: 1125, who: "kestrel", kind: "patch", module: 0, points: 120, text: "Kestrel closes Document ownership too" },
  { at: 1180, kind: "note", text: "Both labs hardened. Probes bounce off on both sides" },
  { at: 1200, kind: "freeze", text: "Score freeze. Falcon 390, Kestrel 350. The debrief starts from this record" },
];

/* ---------- Inside the live round ---------- */

export const LOOP_BEATS = [
  { name: "Explore", text: "Map the target portal: its pages, forms and links" },
  { name: "Prove", text: "Find where it trusts the wrong thing and reach the flag" },
  { name: "Submit", text: "The server checks every flag. Wrong or repeated ones score nothing" },
  { name: "Defend", text: "Read your own lab's events and choose a patch" },
  { name: "Hold", text: "Keep the patch up and the portal working for bonus points" },
];

/* ---------- How modules are made ---------- */

export const FORGE_STEPS = [
  { name: "Write", text: "A maintainer builds one weakness into the School Portal, with fictional accounts and a flag only the lab knows" },
  { name: "Prove", text: "A solve test must reach the flag on the vulnerable version and fail on the patched one. Feature checks pass on both" },
  { name: "Review", text: "A mentor reviews the module and its approved patches before it joins the library" },
  { name: "Vary", text: "Every match seeds new names, IDs and flags, so labs differ while the lesson stays the same" },
];

export const CATALOG: { release: string; items: { topic: string; module?: string }[] }[] = [
  {
    release: "First release",
    items: [
      { topic: "Broken access control", module: "Document ownership" },
      { topic: "Configuration exposure", module: "Debug export" },
    ],
  },
  {
    release: "Next",
    items: [
      { topic: "Business logic" },
      { topic: "Session lifecycle" },
      { topic: "Cross-site scripting" },
      { topic: "SQL injection" },
      { topic: "API authorization" },
    ],
  },
  { release: "Later", items: [{ topic: "File handling" }, { topic: "Race conditions" }] },
];

/* ---------- Page chapters ---------- */

export const CHAPTERS = [
  { id: "top", label: "Overview" },
  { id: "replay", label: "Replay" },
  { id: "room", label: "The room" },
  { id: "how", label: "The match" },
  { id: "sides", label: "Both sides" },
  { id: "scoring", label: "Scoring" },
  { id: "modules", label: "Modules" },
  { id: "safety", label: "Safety" },
  { id: "start", label: "Start" },
];
