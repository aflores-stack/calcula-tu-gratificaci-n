import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function Field({ label, tip, error, children, htmlFor }: { label: string; tip?: string; error?: string | undefined; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="flex items-center gap-1.5 text-sm font-medium text-ink">
        {label}
        {tip && (
          <span className="group relative inline-flex" tabIndex={0} aria-label={tip}>
            <Info className="h-4 w-4 text-muted-foreground" />
            <span role="tooltip" className="pointer-events-none absolute bottom-6 left-1/2 z-20 w-64 -translate-x-1/2 rounded-lg bg-ink p-2.5 text-xs font-normal leading-snug text-primary-foreground opacity-0 shadow-card transition group-hover:opacity-100 group-focus:opacity-100">{tip}</span>
          </span>
        )}
      </label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export const inputCls = "w-full rounded-xl border border-input bg-card px-3.5 py-3 text-base text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/25";

export function Choice<T extends string>({ value, onChange, options, cols = 2 }: { value: T; onChange: (v: T) => void; options: { v: T; l: string; d?: string }[]; cols?: number }) {
  return (
    <div className={cn("grid gap-2", cols === 2 ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2")} role="radiogroup">
      {options.map((o) => (
        <button type="button" role="radio" aria-checked={value === o.v} key={o.v} onClick={() => onChange(o.v)}
          className={cn("rounded-xl border px-3.5 py-3 text-left text-sm transition", value === o.v ? "border-primary bg-brand-soft font-semibold text-ink ring-1 ring-primary" : "border-border bg-card text-muted-foreground hover:border-primary/50")}>
          {o.l}
          {o.d && <span className="mt-0.5 block text-xs font-normal text-muted-foreground">{o.d}</span>}
        </button>
      ))}
    </div>
  );
}

export function Btn({ variant = "primary", className, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" | "ghost" }) {
  return <button {...p} className={cn(btnCls(variant), className)} />;
}
export const btnCls = (v: "primary" | "outline" | "ghost" = "primary") =>
  cn("inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition disabled:opacity-50",
    v === "primary" && "bg-primary text-primary-foreground hover:bg-brand-dark shadow-card",
    v === "outline" && "border-2 border-primary text-ink hover:bg-brand-soft",
    v === "ghost" && "text-ink underline-offset-4 hover:underline");
