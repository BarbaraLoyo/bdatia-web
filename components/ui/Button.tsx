"use client";

import * as React from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: Array<string | undefined | null | false>) {
  return twMerge(clsx(inputs));
}

/**
 * primary   → bordó, para la acción principal (fondos claros u oscuros)
 * secondary → translúcido, solo sobre fondos oscuros
 * light     → borde oscuro, para fondos claros
 * whatsapp  → verde WhatsApp
 */
type ButtonVariant = "primary" | "secondary" | "light" | "outline" | "ghost" | "whatsapp";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold)] focus-visible:ring-offset-2 " +
  "disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "bg-white/10 text-white hover:bg-white/20 border border-white/20",
  light: "bg-white text-text-dark border border-slate-300 hover:border-brand hover:text-brand",
  outline: "border border-[color:var(--gold)] text-white hover:bg-white/10",
  ghost: "text-white hover:bg-white/10",
  whatsapp: "bg-[#1FA855] text-white hover:bg-[#178c46]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return <button className={cn(base, variants[variant], sizes[size], className)} {...props} />;
}

export type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

/** Botón que navega. Los enlaces externos (http, wa.me) abren en otra pestaña. */
export function ButtonLink({ href, variant = "primary", size = "md", className, children, onClick }: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
