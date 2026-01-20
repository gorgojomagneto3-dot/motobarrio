"use client";

import * as React from "react";
import { cn } from "@/app/lib/utils";

const buttonStyles = {
  primary:
    "bg-amber-400 text-slate-950 shadow-[0_12px_28px_rgba(251,191,36,0.22)] hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300",
  secondary:
    "border border-slate-700 bg-slate-900 text-white hover:border-slate-600 hover:bg-slate-800",
  ghost:
    "border border-transparent bg-transparent text-slate-200 hover:border-slate-700 hover:bg-slate-900/70",
};

type ButtonVariant = keyof typeof buttonStyles;

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition disabled:pointer-events-none disabled:opacity-60",
        buttonStyles[variant],
        className
      )}
      {...props}
    />
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "w-full rounded-2xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/20",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-slate-800/80 bg-slate-900/70 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur",
        className
      )}
      {...props}
    />
  );
}

type BadgeStatus = "connected" | "disconnected";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  status?: BadgeStatus;
};

export function Badge({
  className,
  status = "connected",
  children,
  ...props
}: BadgeProps) {
  const styles =
    status === "connected"
      ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
      : "border-rose-400/40 bg-rose-500/15 text-rose-300";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em]",
        styles,
        className
      )}
      {...props}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
      {children ?? (status === "connected" ? "Conectado" : "Desconectado")}
    </span>
  );
}
