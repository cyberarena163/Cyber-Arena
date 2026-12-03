import clsx from "clsx";
import { useEffect, useState } from "react";
import { CHAPTERS } from "./content";

/** Chapter index on the right edge: chalk dots, the current one in yellow and named. */
export function ChapterNav() {
  const [active, setActive] = useState(CHAPTERS[0].id);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      let current = CHAPTERS[0].id;
      for (const c of CHAPTERS) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) current = c.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="Chapters" className="fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 2xl:block">
      <ul className="flex flex-col items-end">
        {CHAPTERS.map((c) => {
          const on = c.id === active;
          return (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={on ? "true" : undefined} className="group flex h-8 items-center gap-3">
                <span
                  className={clsx(
                    "hand text-[20px] leading-none transition-opacity duration-200",
                    on ? "text-yellow opacity-100" : "text-chalk-3 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
                  )}
                >
                  {c.label}
                </span>
                <span
                  aria-hidden
                  className={clsx(
                    "rounded-full transition-[width,height,background-color] duration-200",
                    on ? "size-2.5 bg-yellow" : "size-1.5 bg-chalk/40 group-hover:bg-chalk",
                  )}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
