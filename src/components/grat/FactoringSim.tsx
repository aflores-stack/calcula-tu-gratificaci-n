import { useEffect, useState } from "react";
import { ArrowRight, TrendingUp } from "lucide-react";
import { FACTORING_CONFIG } from "@/lib/gratificacion/config";
import { soles } from "@/lib/gratificacion/calc";
import { btnCls, inputCls } from "./ui";
import { cn } from "@/lib/utils";

const PLAZOS = [30, 60, 90, 180];

export function FactoringSim({ monto }: { monto: number | null }) {
  const [m, setM] = useState("1500");
  const [plazo, setPlazo] = useState(90);
  useEffect(() => { if (monto && monto > 0) setM(String(Math.round(monto))); }, [monto]);
  const capital = Number(m) || 0;
  const ganancia = capital * (Math.pow(1 + FACTORING_CONFIG.tasaMaxAnual, plazo / 360) - 1);
  const valid = capital >= FACTORING_CONFIG.minimoSoles;
  return (
    <div className="rounded-3xl bg-card p-5 text-ink shadow-card sm:p-7">
      <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark"><TrendingUp className="h-4 w-4" />Simula tu inversión en factoring</p>
      <label className="mt-4 block text-sm font-medium" htmlFor="fmonto">¿Cuánto deseas invertir? (S/)</label>
      <input id="fmonto" type="number" min={FACTORING_CONFIG.minimoSoles} className={cn(inputCls, "mt-1.5")} value={m} onChange={(e) => setM(e.target.value)} />
      {!valid && <p className="mt-1 text-xs text-destructive">El monto mínimo es S/ {FACTORING_CONFIG.minimoSoles}.</p>}
      <p className="mt-4 text-sm font-medium">Plazo estimado</p>
      <div className="mt-1.5 grid grid-cols-4 gap-2">
        {PLAZOS.map((p) => (
          <button key={p} type="button" onClick={() => setPlazo(p)} className={cn("rounded-xl border py-2.5 text-sm transition", plazo === p ? "border-primary bg-brand-soft font-semibold" : "border-border")}>{p} días</button>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-brand-soft p-4">
        <p className="text-xs text-muted-foreground">Podrías ganar hasta</p>
        <p className="font-display text-3xl font-bold">{valid ? soles(ganancia) : "—"}</p>
        <p className="mt-1 text-xs text-muted-foreground">Recibirías hasta {valid ? soles(capital + ganancia) : "—"} en {plazo} días</p>
      </div>
      <a href={FACTORING_CONFIG.url} target="_blank" rel="noopener" className={cn(btnCls("primary"), "mt-5 w-full")}>Empezar a invertir <ArrowRight className="h-4 w-4" /></a>
      <p className="mt-3 text-[11px] leading-snug text-muted-foreground">Cálculo referencial con un retorno estimado de hasta {FACTORING_CONFIG.tasaMaxAnual * 100}% anual. Rentabilidades pasadas no garantizan resultados futuros; la inversión tiene riesgos.</p>
    </div>
  );
}
