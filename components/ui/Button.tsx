"use client";

import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "dark";
};

export function Button({
  variant = "primary",
  className,
  ...props
}: Props) {
  const base =
    "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors focus:outline-none focus:ring-4";
  const styles = (() => {
    switch (variant) {
      case "primary":
        return "bg-zinc-900 text-white hover:bg-zinc-800 focus:ring-zinc-900/15 disabled:bg-zinc-300";
      case "dark":
        return "border border-white/15 bg-white/5 text-white hover:bg-white/10 focus:ring-white/10 disabled:opacity-60";
      case "secondary":
      default:
        return "border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 focus:ring-zinc-900/10 disabled:opacity-60";
    }
  })();

  return (
    <button
      {...props}
      className={[base, styles, "disabled:cursor-not-allowed", className ?? ""].join(
        " ",
      )}
    />
  );
}
