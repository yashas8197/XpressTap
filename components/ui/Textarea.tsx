"use client";

import type { TextareaHTMLAttributes } from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
};

export function Textarea({ label, hint, className, ...props }: Props) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-zinc-900">{label}</span>
        {hint ? <span className="text-xs text-zinc-500">{hint}</span> : null}
      </div>
      <textarea
        {...props}
        className={[
          "mt-1 min-h-28 w-full resize-y rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900",
          "placeholder:text-zinc-400 shadow-sm shadow-zinc-900/5",
          "outline-none focus:border-zinc-900 focus:ring-4 focus:ring-zinc-900/10",
          "disabled:cursor-not-allowed disabled:opacity-60",
          className ?? "",
        ].join(" ")}
      />
    </label>
  );
}

