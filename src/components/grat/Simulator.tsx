import { useEffect, useState } from "react";
import { Calculator, Check, RotateCcw, Share2 } from "lucide-react";
import { calcularGratificacion, validarInput, semestreDe, soles, type GratInput, type GratResult, type Periodo, type Seguro } from "@/lib/gratificacion/calc";
import { LEGAL_CONFIG } from "@/lib/gratificacion/config";
import { Btn, Field, inputCls } from "./ui";
import { cn } from "@/lib/utils";

const initial = { sueldo: "", asignacionFamiliar: false, seguro: "essalud" as Seguro, fechaIngreso: "" };
type Comparison = { general: GratResult; pequena: GratResult };

export function Simulator({ onResult }: { onResult?: (total: number) => void }) {
  const [f, setF] = useState(initial);
  const [period, setPeriod] = useState<{ periodo: Periodo; anio: number } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Comparison | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareError, setShareError] = useState(false);
  useEffect(() => {
    const now = new Date();
    setPeriod({ periodo: now.getMonth() < 6 ? "julio" : "diciembre", anio: now.getFullYear() });
  }, []);
  const set = <K extends keyof typeof initial>(key: K, value: (typeof initial)[K]) => {
    setF((previous) => ({ ...previous, [key]: value }));
    setResult(null);
    setErrors({});
  };
  const calculate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!period) return;
    const input: GratInput = {
      ...period, regimen: "general", sueldo: Number(f.sueldo), fechaIngreso: f.fechaIngreso,
      asignacionFamiliar: f.asignacionFamiliar, seguro: f.seguro,
      otrosFijos: 0, variables: [0, 0, 0, 0, 0, 0], diasNoComputables: 0,
    };
    const validation = validarInput(input);
    if (!Number.isFinite(input.sueldo)) validation["sueldo"] = "Ingresa un sueldo válido.";
    setErrors(validation);
    if (Object.keys(validation).length) return;
    const general = calcularGratificacion(input);
    const pequena = calcularGratificacion({ ...input, regimen: "pequena" });
    setResult({ general, pequena });
    onResult?.(general.total);
  };
  const reset = () => { setF(initial); setResult(null); setErrors({}); setShareError(false); setCopied(false); onResult?.(0); };
  const share = async () => {
    if (!result || !period) return;
    setShareError(false);
    const text = `Mi gratificación de ${period.periodo} ${period.anio} en Prestamype: régimen general ${soles(result.general.total)}; pequeña empresa ${soles(result.pequena.total)}. Ambos incluyen bonificación extraordinaria.`;
    const url = window.location.origin + window.location.pathname + "#simulador";
    try {
      if (navigator.share) await navigator.share({ title: "Mi gratificación | Prestamype", text, url });
      else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setShareError(true);
    }
  };
  const familiar = LEGAL_CONFIG.rmv * LEGAL_CONFIG.asignacionFamiliarRate;
  const semester = period ? semestreDe(period.periodo, period.anio) : null;
  return (
    <div>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-1 border-b border-border pb-3">
        <h3 className="text-base font-semibold text-ink">Gratificación de {period ? `${period.periodo} ${period.anio}` : "julio o diciembre"}</h3>
        <p className="text-xs text-muted-foreground">{semester ? `Semestre: ${semester.label}` : ""}</p>
      </div>
      <form onSubmit={calculate} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Sueldo mensual bruto (S/)" htmlFor="sueldo" error={errors["sueldo"]} tip="Tu sueldo antes de descuentos, sin incluir la asignación familiar.">
            <input id="sueldo" type="number" inputMode="decimal" min={0} step="0.01" placeholder="Ej. 2500" className={cn(inputCls, "rounded-lg py-2.5")} value={f.sueldo} onChange={(event) => set("sueldo", event.target.value)} aria-invalid={!!errors["sueldo"]} />
          </Field>
          <Field label="Fecha de ingreso" htmlFor="ingreso" error={errors["fechaIngreso"]} tip="Se consideran solo los meses calendario completos del semestre.">
            <input id="ingreso" type="date" max={semester?.fin} className={cn(inputCls, "min-w-0 rounded-lg py-2.5")} value={f.fechaIngreso} onChange={(event) => set("fechaIngreso", event.target.value)} aria-invalid={!!errors["fechaIngreso"]} />
          </Field>
          <Field label="¿Recibes asignación familiar?" htmlFor="asignacion-familiar">
            <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-input px-3.5 py-2.5 text-sm text-ink">
              <input id="asignacion-familiar" type="checkbox" className="h-4 w-4 accent-primary" checked={f.asignacionFamiliar} onChange={(event) => set("asignacionFamiliar", event.target.checked)} />
              <span>Sí, recibo asignación familiar</span>
            </label>
            {f.asignacionFamiliar && <p className="text-sm font-semibold text-brand-dark" role="status">Asignación familiar: {soles(familiar)}</p>}
          </Field>
          <Field label="Tipo de seguro" htmlFor="seguro">
            <select id="seguro" className={cn(inputCls, "rounded-lg py-2.5")} value={f.seguro} onChange={(event) => set("seguro", event.target.value === "eps" ? "eps" : "essalud")}>
              <option value="essalud">EsSalud — 9%</option>
              <option value="eps">EPS — 6.75%</option>
            </select>
          </Field>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Btn type="submit" disabled={!period} className="flex-1"><Calculator className="h-4 w-4" />Calcular mi gratificación</Btn>
          <Btn type="button" variant="ghost" onClick={reset} aria-label="Reiniciar calculadora" title="Reiniciar calculadora" className="px-3"><RotateCcw className="h-4 w-4" /></Btn>
        </div>
      </form>
      {result && (
        <section aria-label="Resultados de gratificación" aria-live="polite" className="mt-6 border-t border-border pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-ink">Tu gratificación estimada</h3>
            <span className="text-xs text-muted-foreground">{result.general.mesesComputables} de 6 meses completos</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Remuneración computable: {soles(result.general.remComputable)}{f.asignacionFamiliar ? ` (incluye ${soles(familiar)} de asignación familiar)` : ""}.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {([{ key: "general", title: "Régimen general", detail: "Una remuneración por semestre" }, { key: "pequena", title: "Pequeña empresa", detail: "REMYPE · Media remuneración por semestre" }] as const).map(({ key, title, detail }) => {
              const item = result[key];
              return (
                <div key={key} className={cn("min-w-0 rounded-lg border p-4", key === "general" ? "border-primary bg-brand-soft" : "border-border bg-muted")}>
                  <h4 className="text-sm font-semibold text-ink">{title}</h4>
                  <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
                  <p className="mt-3 break-words font-display text-2xl font-bold tabular-nums text-ink">{soles(item.total)}</p>
                  <p className="text-xs text-muted-foreground">Total estimado a recibir</p>
                  <dl className="mt-4 space-y-2 border-t border-border pt-3 text-xs">
                    <div className="flex flex-wrap justify-between gap-1"><dt>Gratificación</dt><dd className="font-medium tabular-nums">{soles(item.gratificacion)}</dd></div>
                    <div className="flex flex-wrap justify-between gap-1"><dt>Bonificación ({(item.tasaBonificacion * 100).toLocaleString("es-PE")}%)</dt><dd className="font-medium tabular-nums">{soles(item.bonificacion)}</dd></div>
                  </dl>
                </div>
              );
            })}
          </div>
          {result.general.mesesComputables === 0 && <p className="mt-3 text-sm text-muted-foreground">Aún no tienes meses calendario completos en este semestre.</p>}
          <div className="mt-3 flex justify-end">
            <Btn variant="ghost" onClick={share} className="px-0 py-2">{copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}{copied ? "Resultado copiado" : "Compartir resultados"}</Btn>
          </div>
          {shareError && <p role="alert" className="text-xs text-destructive">No pudimos compartir el resultado. Inténtalo nuevamente.</p>}
        </section>
      )}
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Estimación para el semestre indicado, suponiendo que continúas trabajando hasta su cierre, sin faltas no computables ni otros pagos remunerativos. El cálculo de pequeña empresa corresponde al régimen REMYPE; si conservas los beneficios del régimen general, aplica ese resultado. No constituye asesoría legal.</p>
    </div>
  );
}
