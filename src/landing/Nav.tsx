import { Button } from "../components/ui/Button";
import { Wordmark } from "./parts";

const LINKS = [
  { label: "How it works", href: "#how" },
  { label: "Safety", href: "#safety" },
  { label: "Join a room", href: "#start" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-board shadow-[0_10px_20px_-14px_rgb(0_0_0/0.7)]">
      {/* top of the board's wooden frame */}
      <div aria-hidden className="h-2.5 bg-[linear-gradient(to_bottom,#a06b42,#8b5a36_55%,#6a4125)]" />
      <div className="mx-auto flex h-[68px] max-w-[1160px] items-center gap-6 px-6">
        <a href="#top" aria-label="CyberArena home" className="shrink-0">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="chalk-fine ml-auto hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[20px] leading-none text-chalk-2 underline decoration-transparent decoration-2 underline-offset-[7px] transition-colors duration-150 hover:text-chalk hover:decoration-yellow"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 md:ml-2">
          <span className="hidden sm:block">
            <Button size="sm" variant="primary">
              Host a match
            </Button>
          </span>
          <button type="button" aria-label="Open menu" className="chalk grid size-11 place-items-center text-chalk md:hidden">
            <svg viewBox="0 0 28 24" className="w-7" aria-hidden>
              <g fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round">
                <path d="M3 5 C 10 4, 18 6, 25 4.5" />
                <path d="M4 12 C 11 13, 17 11, 24 12" />
                <path d="M3 19 C 9 18, 19 20, 25 18.5" />
              </g>
            </svg>
          </button>
        </div>
      </div>
      <div aria-hidden className="h-px bg-chalk/10" />
    </header>
  );
}
