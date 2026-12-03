# CyberArena design system: chalkboard classroom

This file is the source of truth for how CyberArena looks, moves and talks. Read it before building a new page. If the code and this file disagree, fix one of them so they match.

- Tokens: [src/index.css](src/index.css)
- Shared pieces: [src/landing/chalk.tsx](src/landing/chalk.tsx), [src/landing/parts.tsx](src/landing/parts.tsx), [src/components/ui/](src/components/ui/)
- Reference screen: the landing page ([src/App.tsx](src/App.tsx))

---

## 1. The idea

**Every screen is a classroom chalkboard.** The teacher writes on it in chalk, and students pin their work to it on paper.

There are four materials, and each has one job.

| Material | What it is | Used for |
|---|---|---|
| **Board** | Slate-green background with faint smudges and chalk dust | The page itself |
| **Chalk** | Hand-drawn text and drawings, slightly grainy | Titles, explanations, nav, buttons, diagrams, anything *said* to the class |
| **Paper** | Off-white sheets taped to the board | Dense work: tables, forms, logs, code, lab views, anything read closely or typed into |
| **Sticky note** | Yellow square note | Live state: room code, timer, "you are here" |

The wooden frame is a 10px strip on top of the header, and the chalk tray sits at the bottom of the page. Both close off the board.

**The mascot is a small coral bug, and it stands for the flaw.** Students find the bug, catch it and fix it. It is the only thing on screen that moves on its own.

## 2. Principles

1. **Board for talking, paper for working.** If someone needs to scan rows, compare values or type more than a code, put it on paper. Everything else is chalk.
2. **Colour always means something.** Every colour has a fixed meaning (see section 3). Don't add colour just to decorate.
3. **One yellow action per screen.** Yellow marks points and the single most important button. Everything else is a chalk outline or a text link.
4. **Keep it simple.** Write for a Class 11 student. Give each section one idea. The landing page stays minimal: what it is, three steps, safety, and how to start. Detail belongs on the app pages.
5. **Hand-drawn, not messy.** Text and drawings have chalk grain, but the layout stays on a grid and lines up.
6. **Calm motion.** Drawings draw themselves once and text writes itself once. Only the bug moves on its own.
7. **Never look like cyber-arena.ai.** That site was inspiration only. Never use its signature look:
   - blue and pink on paper
   - hard offset shadow plates
   - ghosted all-caps poster type
   - two mascots in the corners
   - grid or ruled-paper backgrounds
   - glows, neon or violet gradients

## 3. Colour

All colours are Tailwind tokens from `@theme` in [src/index.css](src/index.css), such as `bg-board`, `text-chalk-2` and `border-mint`. For SVG drawings, use the same values exported from [src/landing/chalk.tsx](src/landing/chalk.tsx): `CHALK`, `YELLOW`, `CORAL` and so on.

### The board

| Token | Hex | Use |
|---|---|---|
| `board` | `#1e3a31` | Page background, header bar |
| `board-2` | `#23423a` | Slightly raised area |
| `board-3` | `#2c4e44` | Tiles, such as the logo mark |
| `board-deep` | `#15291f` | Footer; text on yellow |

### Chalk (text and drawings on the board)

| Token | Hex | Meaning | On `board` | On `board-deep` |
|---|---|---|---|---|
| `chalk` | `#eef0e4` | Titles, important words | 10.7 | 13.3 |
| `chalk-2` | `#c2c9bc` | Body text (default) | 7.3 | 9.0 |
| `chalk-3` | `#8fa196` | Quiet meta: times, captions, footer | 4.5 | 5.6 |
| `yellow` | `#f6d86b` | **Points and the one primary action** | 8.8 | 10.9 |
| `coral` | `#f59a80` | **The flaw, attacking (Kestrel), errors** | 5.8 | 7.2 |
| `sky` | `#8fd0ea` | **Defending (Falcon), your own lab** | 7.3 | 9.0 |
| `mint` | `#aee6b8` | **Patched, checks pass, safe** | 8.7 | 10.8 |
| `warn` | `#f3b562` | **An attempt that failed or was rejected** | 6.8 | — |
| `dust` | chalk at 10% | Hover fill on chalk buttons | — | — |

> `chalk-3` falls to 3.4:1 on `board-3`. On tiles, use `chalk-2` for text.

### Paper (dense work pinned to the board)

| Token | Hex | Use | On `paper` | On `paper-2` |
|---|---|---|---|---|
| `paper` | `#fbf8ef` | Sheet background | — | — |
| `paper-2` | `#f2eee2` | Table header, inset area on paper | — | — |
| `ink` | `#24221e` | Main text on paper | 15.0 | — |
| `ink-2` | `#5b564c` | Secondary text | 6.9 | 6.3 |
| `ink-3` | `#706a5e` | Muted meta | 5.1 | 4.6 |
| `coral-ink` | `#b8432a` | Flaw or error on paper | 5.1 | 4.7 |
| `sky-ink` | `#1d6c8c` | Defending or own lab on paper | 5.5 | 5.1 |
| `mint-ink` | `#2c7640` | Passed or patched on paper | 5.2 | 4.8 |
| `warn-ink` | `#8f5a10` | Failed attempt on paper | 5.4 | 5.0 |
| `note` | `#fbe38a` | Sticky note (`ink` on it: 12.4) | — | — |

**Rule:** the pale chalk colours never appear as text on paper, and the `-ink` colours never appear on the board. The meaning stays the same on both surfaces; only the shade changes.

### Wood

| Token | Hex | Use |
|---|---|---|
| `wood` / `wood-dark` | `#8b5a36` / `#5e3a20` | Header strip, chalk tray |

## 4. Type

| Role | Font | How to apply | Sizes |
|---|---|---|---|
| **Display** (titles) | Fraunces, weight 600, soft | `board-title chalk font-semibold` | Hero `clamp(46px, 6.2vw, 82px)` / 1.04, −0.02em · Section 38 → 52px (`sm:`) / 1.08, −0.01em · Card title 26–28px |
| **Board text** (body, nav, buttons, inputs) | Patrick Hand | Default `body` font (`font-board`) + `chalk-fine` | Lead 21/33 · Body 20/31 · Nav 20 · Buttons 19/20/22 · Minimum 17 |
| **Handwriting** (kickers, asides, notes in drawings) | Caveat, weight 600 | `hand` | Kicker 26–28 · Aside 22–36 · Minimum 18 |
| **Paper text** (tables, forms, logs) | Inter | Automatic inside `.paper`; elsewhere `font-sans` | Body 15/22 · Small 13/20 · Weights 400 and 500 only |
| **Code, URLs, flags, hosts** | JetBrains Mono | `font-mono` | 13–15 on paper |

Rules:

- **Sentence case everywhere**, including headings, buttons and labels. No ALL-CAPS labels with wide letter spacing.
- **Use Caveat only for short phrases** of about eight words or fewer. Never use it for instructions a student has to follow.
- **Numbers use `tabular-nums`** wherever they change or line up: timers, points, scores.
- **Turn off ligatures for code** that has operators: `style={{ fontVariantLigatures: "none" }}`. Otherwise `!==` turns into one glyph.
- Patrick Hand has only one weight. Show hierarchy with size and colour (`chalk` vs `chalk-2` vs `chalk-3`), not bold.
- Use `text-balance` on headings and `text-pretty` on paragraphs.

## 5. Texture and surfaces

### Chalk grain

`<ChalkDefs />` defines two SVG filters. It is **mounted once** at the root in [src/App.tsx](src/App.tsx). Every new page shell must mount it too.

| Class | Filter | Put it on |
|---|---|---|
| `.chalk` | Stronger wobble and grain | Display titles, SVG drawings, large handwriting |
| `.chalk-fine` | Light grain | Body text, nav, buttons, inputs, small labels |

- Apply the class to the **text element or the `<svg>` itself**.
- Never apply it to a large container that holds animated children or paper. It blurs the paper and slows down scrolling.
- Never apply it to text on paper. Paper is printed, not chalk.

### Board background

The smudges (`html::before`) and the fine dust (`body::after`) are global. Don't add any other page backgrounds.

### Paper and notes

| Class | What it gives |
|---|---|
| `.paper` | Off-white sheet, soft drop shadow, Inter 15/22 in `ink` |
| `.taped` | A strip of masking tape across the top. Tune it with `--tape-x` (default `50%`) and `--tape-r` (default `-3deg`) |
| `.note` | Yellow sticky note with a lifted shadow |

- Paper corners are `rounded-[3px]` or `rounded-[4px]`, like real paper.
- Decorative paper and notes may tilt by 0.8–2°. **Working paper is never rotated**: forms, tables, logs and anything clickable sit straight.

### Hand-drawn corners

Buttons and tiles use an irregular radius so they look drawn rather than machined:

```
rounded-[14px_10px_16px_9px/10px_15px_9px_14px]
```

### Never use

- hard offset shadows
- glows
- gradients between two hues (the only gradients allowed are the wood tones)
- glass or blur panels
- pill badges full of emoji

## 6. Layout and spacing

- **Container:** `mx-auto max-w-[1160px] px-6`, provided by `<Section>`.
- **Section rhythm:** `py-20 sm:py-28` plus `scroll-mt-[80px]`, so anchor links clear the sticky header.
- **Spacing uses a 4px grid.** Space inside a group is smaller than space between groups.
- **Header:** a sticky 10px wood strip plus a 68px bar. `html` has `scroll-padding-top: 72px`.
- **Grids:** always start with `grid-cols-1`, then add `md:` and `lg:` columns.
  - Hero split: `lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]`, with text on the left and the drawing on the right.
  - Three-up steps or rules: `md:grid-cols-3 gap-10`.
- **Breakpoints** are Tailwind's defaults: `sm` 640, `md` 768, `lg` 1024.
- **Mobile:** check at 390px wide. Nothing may scroll sideways.
- **Gotcha:** `hidden sm:inline-flex` on `<Button>` loses to the button's own `inline-flex`. Wrap the button instead: `<span className="hidden sm:block"><Button/></span>`.

## 7. Components

### In use on the landing page

| Component | File | What it is | API |
|---|---|---|---|
| `Button` | [src/components/ui/Button.tsx](src/components/ui/Button.tsx) | Chalk button with hand-drawn corners. `primary` is a yellow chalk block (one per screen). `secondary` is a box drawn in chalk | `variant?: "primary" \| "secondary"` (default secondary) · `size?: "sm" \| "md" \| "lg"` (40 / 44 / 52px tall) · all `<button>` props |
| `JoinCode` | [src/landing/parts.tsx](src/landing/parts.tsx) | Fill-in-the-blank room code: `room code: ______ join →`. The dashed underline turns solid yellow on focus | `className?` |
| `Wordmark`, `Mark` | [src/landing/parts.tsx](src/landing/parts.tsx) | The bug on a board tile, plus "CyberArena" in chalk | `Mark` takes `className` for its size |
| `Section` | [src/landing/parts.tsx](src/landing/parts.tsx) | Page section with the standard container and rhythm | `id?`, `className?` |
| `Reveal` | [src/landing/parts.tsx](src/landing/parts.tsx) | Fades in and rises 14px, once, when scrolled into view | `delay?` (stagger 0.08s) |
| `LessonHead` | [src/landing/chalk.tsx](src/landing/chalk.tsx) | "Lesson n · kicker" in Caveat, a chalk title and an optional sub-line | `lesson`, `kicker`, `title: ReactNode`, `sub?`, `center?` |
| `Underline` | [src/landing/chalk.tsx](src/landing/chalk.tsx) | Chalk underline drawn under a word | `color?` (default yellow), `delay?` |
| `Circled` | [src/landing/chalk.tsx](src/landing/chalk.tsx) | Chalk loop drawn around a word | `color?` (default sky), `delay?` |
| `ChalkDefs` | [src/landing/chalk.tsx](src/landing/chalk.tsx) | The two chalk filters | Mount once per page shell |
| `ChalkTray` | [src/landing/chalk.tsx](src/landing/chalk.tsx) | Wooden ledge with chalk sticks and a felt eraser. Closes off the board | `className?` |
| `BugSprite` | [src/landing/Bug.tsx](src/landing/Bug.tsx) | The mascot. Its legs wiggle when `walking` | `walking?`, `className?`, plus SVG props (`x`, `y`, `width`, `height`) so it can sit inside another SVG |
| `BugHunt` | [src/landing/Bug.tsx](src/landing/Bug.tsx) | A bug that wanders between spots inside its `relative` parent. Click it to catch it | `spots: {x,y}[]` (percent), `aspect` (parent width / height), `size?`, `onCatch?` |

Use **at most one `Underline` or `Circled` per heading.**

### Ready for app pages

| Component | File | What it is | API |
|---|---|---|---|
| `Status`, `Dot` | [src/components/ui/Status.tsx](src/components/ui/Status.tsx) | A dot plus a word, never colour alone. Chalk colours on the board, ink colours on paper | `tone: "ok" \| "warn" \| "bad" \| "neutral"`, `surface?: "board" \| "paper"` |
| `ScopeTag` | [src/components/ui/ScopeTag.tsx](src/components/ui/ScopeTag.tsx) | A hostname in a mint chalk pill. A crosshair marks a target; a shield marks your own lab | `host`, `kind?: "target" \| "own"` |
| `ease`, `useCountdown`, `useElementWidth` | [src/lib/motion.ts](src/lib/motion.ts) | The one easing curve, a 1-second countdown, and a width observer | — |

### Parked for later pages

These were built for the landing page, then taken off to keep it minimal. They already follow this system. Import them from `src/parked/`, and get their mock data from [src/parked/content.ts](src/parked/content.ts).

| File | What it shows | Good fit for |
|---|---|---|
| `Replay.tsx` | A 20-minute round as a chalk diagram, paper commentary and a magnet playhead | **Debrief** |
| `Room.tsx`, `RangeVisual.tsx` | Five labs drawn as a chalk ring, with who targets whom | **Lobby, teacher console** |
| `MatchFlow.tsx` | The five phases on a wooden ruler, with the current step circled | **Match plan, teacher console** |
| `BothSides.tsx` | The attacker's and defender's printouts side by side | **Module intro** |
| `Scoring.tsx` | Marking scheme: +100, +150, +120, +10 per 5 min, hint costs | **Rules page** |
| `Modules.tsx` | How a module is made, and a sticky-note library | **Module library** |
| `Safety.tsx` | Detailed in-scope and off-limits view with `ScopeTag`s | **Scope page, lab start** |
| `ChapterNav.tsx` | Side navigation for long pages | **Long docs or teacher guide** |

## 8. Motion

Library: `motion/react`. The root wraps everything in `<MotionConfig reducedMotion="user">`.

- **Easing:** always use `ease` from [src/lib/motion.ts](src/lib/motion.ts), which is `[0.22, 1, 0.36, 1]`. For CSS transitions, use `ease-out` (the `--ease-out` token).
- **Durations:**

| What | Duration |
|---|---|
| Hover and colour changes | 0.15s |
| Reveal (fade and rise) | 0.5s, stagger 0.08s |
| Short chalk strokes (ticks, arrows) | 0.2–0.4s |
| Longer drawings (boxes, loops) | 0.6–1.0s |

Patterns:

- **Draw-on:** animate `pathLength` from 0 to 1 with `whileInView` and `viewport={{ once: true }}`.
- **Write-on** (handwriting appears left to right): animate `clipPath` from `inset(0 100% 0 0)` to `inset(0 0 0 0)`.
- **Dashed lines can't use `pathLength`**, because it overrides the dash pattern. Reveal them through a mask instead (see `Sweep` in [src/parked/Replay.tsx](src/parked/Replay.tsx)).
- **Button hover:** lifts 1px and tilts −1°. When pressed, it sinks 1px.
- **Only the bug moves on its own.** No looping animations, pulsing dots, parallax or auto-playing carousels. A countdown ticking is fine.
- **Reduced motion:** drawings appear complete (`initial={reduce ? false : …}`) and the bug stays still.

## 9. Voice and copy

- **Classroom words**, used as section kickers and at most once per section: "Today's lesson", "Lesson 1 · how a match works", "Rules of the room", "Homework", "Marking scheme".
- **Plain words, short sentences.** A Class 11 student should understand every line on first read.
- **Buttons are a verb plus a noun** in sentence case, with no punctuation: "Host a match", "Join a room", "Submit flag", "Reset lab".
- **Handwritten asides may be playful**, but only inside drawings and notes: "psst… there's a bug on the board", "← not you!", "flag! +100". Exclamation marks appear only there, never in buttons, labels or body text.
- **Never use hype words:** supercharge, seamless, unlock, magic, revolutionary, AI-powered, next-gen.
- **Use these product words consistently:**

| Say | Not |
|---|---|
| match | game, session, battle |
| room, room code | lobby code, PIN |
| lab, school portal | target box, VM |
| flaw | vulnerability (on student screens) |
| flag | token, secret |
| fix | patch (in student copy; "patch" is fine in teacher and technical views) |
| checks | tests, test suite |
| host computer | server (in teacher setup copy) |

- **Number formats:** "+100", "−10", "5 min", "14 / 14 checks pass", "K7Q-42". Use the real minus sign (−) for penalties.

## 10. Accessibility

- **Focus ring:** a global 2px dashed yellow outline with a 4px offset. Never remove it or set `outline-none` without adding a replacement.
- **Contrast:** every text pair in section 3 is at least 4.5:1. Stick to the pairs in those tables.
- **Drawings:** if a drawing carries meaning, give it `role="img"` and an `aria-label` that says what it shows. Purely decorative drawings get `aria-hidden`.
- **Never use colour alone.** Statuses are a dot plus a word (`Status`), and sides are named (Falcon, Kestrel) as well as coloured.
- **Targets** are at least 40px tall: buttons are 40, 44 or 52px.
- **Inputs** have a visible label. Hints are connected with `aria-describedby`.
- **Motion** respects reduced-motion settings (see section 8).

## 11. Building the next pages

Every app page follows this anatomy:

1. **Board shell:** `<MotionConfig>`, `<ChalkDefs />` and a header with the wood strip, `Wordmark`, the page's own links and at most one yellow action.
2. **A title in chalk**, using `LessonHead` or the same pieces: a Caveat kicker that gives context (for example "Room K7Q-42 · lobby") and a short Fraunces title.
3. **Chalk for the story, paper for the work:**
   - Explanations, summaries, big numbers and diagrams are chalk on the board.
   - Tables, forms, logs, code and the lab browser go on straight `.paper` sheets.
4. **Live state on a sticky note:** timer, room code, your points.
5. **Close long pages with the `ChalkTray`.** Short tool screens may skip it.

Suggested mapping. Build one screen at a time and review each one before starting the next.

| Screen | On the board (chalk) | On paper / notes |
|---|---|---|
| Student join | Big `JoinCode`, nickname as a second blank, the bug waiting | — |
| Lobby | "Waiting for the teacher…", joined nicknames written in chalk | Note: room code and player count |
| Teacher console | Phase ruler (`MatchFlow`), lab ring (`RangeVisual`) | Lab table with `Status surface="paper"`, controls to pause, reset and end |
| Live round (student) | Phase, the module name, flag box | Two sheets: the classmate's portal (`ScopeTag kind="target"`) and your portal (`kind="own"`). Note: timer and points |
| Scoreboard | Names and points in chalk, points in yellow, `tabular-nums` | — |
| Freeze | One chalk line: "Pens down. Scores are locked." | — |
| Debrief | `Replay` | Commentary sheet, "explain why" prompts |

## 12. Do and don't

| Do | Don't |
|---|---|
| Write titles and body text on the board in chalk (`chalk` / `chalk-fine`) | Leave plain web text on the board |
| Put dense data on straight paper sheets in Inter | Draw tables in chalk, or rotate a form |
| Use one yellow primary action per screen | Use two yellow buttons, or yellow for decoration |
| Keep colours to their meanings | Use coral for anything that isn't the flaw, an attack or an error |
| Draw once on scroll, then stay still | Loop, pulse, glow or use parallax |
| Keep the landing page minimal and put depth on app pages | Add sections to the landing page |
| Use hand-drawn corners on buttons and tiles | Use perfect pills and 24px radius cards everywhere |
| Use the tokens in `index.css`; SVG fill and stroke use the `chalk.tsx` constants | Add raw hex in `className` (the only exceptions are the wood gradient stops and the yellow button hover) |

## 13. Before a page is done

- [ ] `npx tsc --noEmit` is clean and `npx vite build` succeeds
- [ ] Screenshots at 1440px and 390px wide look right, with no sideways scrolling
- [ ] The keyboard path works and the dashed focus ring is visible everywhere
- [ ] With reduced motion on, every drawing shows complete and nothing moves
- [ ] Every text colour pair comes from the contrast tables above
- [ ] There is one yellow action, and the copy uses the product words from section 9

## File map

```
src/
  index.css              tokens (@theme), base styles, .chalk .paper .taped .note
  main.tsx               font imports
  App.tsx                landing page shell
  lib/motion.ts          ease, useCountdown, useElementWidth
  components/ui/         Button, Status, ScopeTag
  landing/
    chalk.tsx            ChalkDefs, Underline, Circled, LessonHead, ChalkTray, colour constants
    parts.tsx            Mark, Wordmark, Section, Reveal, JoinCode
    Bug.tsx              BugSprite, BugHunt
    Nav.tsx Hero.tsx HowItWorks.tsx Safety.tsx Closing.tsx
  parked/                finished pieces saved for app pages (see section 7)
public/mark.svg          favicon: the chalk bug
```
