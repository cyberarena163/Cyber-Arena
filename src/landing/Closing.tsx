import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "../components/ui/Button";
import { BugSprite } from "./Bug";
import { ChalkTray, Underline, YELLOW } from "./chalk";
import { JoinCode, Reveal, Wordmark } from "./parts";

const FOOTER_LINKS = ["For teachers", "For students", "Safety"];

export function Closing() {
  const [pokes, setPokes] = useState(0);
  return (
    <>
      <section id="start" className="scroll-mt-[80px] pt-20 sm:pt-28">
        <Reveal className="mx-auto flex max-w-[1160px] flex-col items-center px-6 pb-24 text-center sm:pb-28">
          <p className="hand text-[28px] leading-none text-yellow">Homework:</p>
          <h2 className="board-title chalk mt-4 text-[40px] leading-[1.06] font-semibold tracking-[-0.01em] text-balance sm:text-[64px]">
            Ready when <Underline color={YELLOW}>your class</Underline> is
          </h2>
          <p className="chalk-fine mt-6 max-w-[30rem] text-[21px] leading-[33px] text-chalk-2">
            Set up the host computer once. After that, every match starts from a room code on the board.
          </p>
          <div className="mt-10 flex flex-wrap items-end justify-center gap-x-8 gap-y-6">
            <Button size="lg" variant="primary">
              Host a match
            </Button>
            <JoinCode />
          </div>
        </Reveal>

        {/* the bottom of the board: chalk tray, with the bug napping on the eraser */}
        <div className="relative">
          <ChalkTray />
          <motion.button
            type="button"
            aria-label="Poke the bug"
            onClick={() => setPokes((p) => p + 1)}
            className="absolute right-[calc(14%+24px)] bottom-[30px] w-11 cursor-pointer"
            animate={{ rotate: pokes % 2 ? [0, -14, 10, -6, 0] : [0, 14, -10, 6, 0], y: [0, -14, 0] }}
            transition={{ duration: 0.5 }}
            key={pokes}
          >
            <BugSprite />
          </motion.button>
        </div>
      </section>

      <footer className="bg-board-deep">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <Wordmark />
          <nav aria-label="Footer" className="chalk-fine flex flex-wrap gap-x-7 gap-y-2">
            {FOOTER_LINKS.map((l) => (
              <a
                key={l}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="text-[19px] leading-none text-chalk-3 transition-colors duration-150 hover:text-chalk"
              >
                {l}
              </a>
            ))}
          </nav>
          <span className="chalk-fine text-[17px] leading-none text-chalk-3">© 2026 CyberArena</span>
        </div>
      </footer>
    </>
  );
}
