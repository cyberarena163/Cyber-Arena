import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  // a block of yellow chalk: the one bright action on any screen
  primary: "bg-yellow text-board-deep hover:bg-[#f9e18a]",
  // a box drawn in chalk
  secondary: "border-2 border-chalk/60 text-chalk hover:border-chalk hover:bg-dust",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[19px] gap-1.5",
  md: "h-11 px-5 text-[20px] gap-2",
  lg: "h-[52px] px-6 text-[22px] gap-2",
};

/** A chalk button: hand-drawn corners, board handwriting, a little chalk grain. */
export function Button({
  variant = "secondary",
  size = "md",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button
      type="button"
      className={clsx(
        "chalk-fine inline-flex shrink-0 items-center justify-center rounded-[14px_10px_16px_9px/10px_15px_9px_14px] font-board leading-none whitespace-nowrap transition-[transform,background-color,border-color] duration-150 ease-out select-none hover:-translate-y-px hover:-rotate-1 active:translate-y-px",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
