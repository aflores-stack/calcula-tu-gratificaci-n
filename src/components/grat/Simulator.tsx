import { useMemo, useState } from "react";
import { ArrowLeft, Check, RotateCcw, Share2, AlertTriangle } from "lucide-react";
import { calcularGratificacion, validarInput, soles, type GratInput, type GratResult, type Periodo, type Regimen, type Seguro } from "@/lib/gratificacion/calc";
import { LEGAL_CONFIG } from "@/lib/gratificacion/config";
import { Btn, Choice, Field, inputCls } from "./ui";
import { cn } from "@/lib/utils";

const MES = { julio: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"], diciembre: ["Jul", "Ago", "Set", "Oct", "Nov", "Dic"] };
const thisYear = new Date().getFullYear();

const initial = {
  periodo: (new Date().getMonth() < 6 ? "julio" : "diciembre") as Periodo,
  anio: thisYear, regimen: "general" as Regimen, ingresoAntesRemype: false, agrarioIncluidoEnRD: false,
  fechaIngreso: "", fechaCese: "", sueldo: "", asignacionFamiliar: false, seguro: "essalud" as Seguro,
  tieneOtros: false, otrosFijos: "", tieneVariables: false, variables: ["", "", "", "", "", ""],
  tieneAusencias: false, diasJustificados: "", diasInjustificados: "", diasSuspension: "",
};

export function Simulator({ onResult }: { onResult?: (total: number) => void }) {
  const [f, setF] = useState(initial);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<GratResult | null>(null);
  const [copied, setCopied] = useState(false);
  const set = <K extends keyof typeof initial>(k: K, v: (typeof initial)[K]) => setF((p) => ({ ...p, [k]: v }));

  const input: GratInput = useMemo(() => {
    const i: GratInput = {
      periodo: f.periodo, anio: f.anio, regimen: f.regimen, ingresoAntesRemype: f.ingresoAntesRemype,
      agrarioIncluidoEnRD: f.agrarioIncluidoEnRD, fechaIngreso: f.fechaIngreso, sueldo: Number(f.sueldo),
      asignacionFamiliar: f.asignacionFamiliar, seguro: f.seguro, otrosFijos: f.tieneOtros ? Number(f.otrosFijos) || 0 : 0,
      variables: f.tieneVariables ? f.variables.map((v) => Number(v) || 0) : [0, 0, 0, 0, 0, 0],
      diasNoComputables: f.tieneAusencias ? (Number(f.diasInjustificados) || 0) + (Number(f.diasSuspension) || 0) : 0,
    };
    if (f.fechaCese) i.fechaCese = f.fechaCese;
    return i;
  }, [f]);

  const stepFields = [["fechaIngreso", "fechaCese"], ["sueldo"], ["dias"]];
  const next = () => {
    const e = validarInput(input);
    const stepErr = Object.fromEntries(Object.entries(e).filter(([k]) => stepFields[step]?.includes(k)));
    setErrors(stepErr);
    if (Object.keys(stepErr).length) return;
    if (step < 2) return setStep(step + 1);
    if (Object.keys(e).length) { setErrors(e); return; }
    const r = calcularGratificacion(input);
    setResult(r);
    onResult?.(r.total);
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
  };
  const reset = () => { setF(initial); setStep(0); setResult(null); setErrors({}); };

  const share = async () => {
    if (!result) return;
    const text = `Según el simulador de Prestamype, mi gratificación de ${f.periodo} ${f.anio} sería ${soles(result.total)} (incluye bonificación extraordinaria). Calcula la tuya:`;
    const url = typeof window !== "undefined" ? window.location.origin + window.location.pathname + "#simulador" : "";
    if (navigator.share) { try { await navigator.share({ title: "Mi gratificación", text, url }); } catch { /* cancelado */ } }
    else { await navigator.clipboard.writeText(`${text} ${url}`); setCopied(true); setTimeout(() => setCopied(false), 2500); }
  };

  const steps = ["Periodo y empresa", "Remuneración", "Asistencia"];

  if (result) {
    const rows: [string, string, boolean?][] = [
      ["Remuneración básica", soles(result.basico)],
      ["Asignación familiar", soles(result.asignacion)],
      ...(result.otrosFijos ? [["Otros conceptos fijos", soles(result.otrosFijos)] as [string, string]] : []),
      ["Promedio de remuneraciones variables", result.variableEsRegular ? soles(result.promedioVariable) : "No aplica"],
      ["Remuneración computable", soles(result.remComputable), true],
      ["Meses completos computables", `${result.mesesComputables} de 6`],
    ];
    return (
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
        <div className="rounded-3xl bg-ink p-6 text-center text-primary-foreground sm:p-8">
          <p className="text-sm font-medium text-brand">¡Esta sería tu gratificación{result.trunca ? " trunca" : ""}!</p>
          <p className="mt-2 font-display text-5xl font-bold tracking-tight sm:text-6xl">{soles(result.total)}</p>
          <p className="mt-2 text-sm opacity-80">Total estimado · {f.periodo === "julio" ? "Julio" : "Diciembre"} {f.anio} (semestre {result.semestre.label})</p>
        </div>
        <div className="mt-4 overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left text-xs uppercase tracking-wide text-muted-foreground"><tr><th className="px-4 py-2.5">Concepto</th><th className="px-4 py-2.5 text-right">Importe</th></tr></thead>
            <tbody>
              {rows.map(([k, v, b]) => (<tr key={k} className="border-t border-border"><td className={cn("px-4 py-2.5", b && "font-semibold text-ink")}>{k}</td><td className={cn("px-4 py-2.5 text-right tabular-nums whitespace-nowrap", b && "font-semibold text-ink")}>{v}</td></tr>))}
              <tr className="border-t border-border bg-brand-soft/50"><td className="px-4 py-2.5 font-medium text-ink">Gratificación</td><td className="px-4 py-2.5 text-right font-medium tabular-nums text-ink">{soles(result.gratificacion)}</td></tr>
              <tr className="border-t border-border bg-brand-soft/50"><td className="px-4 py-2.5 font-medium text-ink">Bonificación extraordinaria ({f.seguro === "essalud" ? "EsSalud 9%" : "EPS 6.75%"})</td><td className="px-4 py-2.5 text-right font-medium tabular-nums text-ink">{soles(result.bonificacion)}</td></tr>
              <tr className="border-t-2 border-primary bg-brand-soft"><td className="px-4 py-3 font-bold text-ink">Total estimado</td><td className="px-4 py-3 text-right font-bold tabular-nums text-ink">{soles(result.total)}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-2xl bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
          <p className="font-semibold text-ink">¿Cómo se obtuvo?</p>
          <p className="mt-1">({soles(result.remComputable)} ÷ 6) × {result.mesesComputables} meses{result.diasDescontados ? ` − ${result.diasDescontados} día(s) × (${soles(result.remComputable)} ÷ 180)` : ""}{result.factorRegimen !== 1 ? ` × ${result.factorRegimen * 100}% por régimen` : ""} = <strong className="text-ink">{soles(result.gratificacion)}</strong>. Luego, {soles(result.gratificacion)} × {(result.tasaBonificacion * 100).toLocaleString("es-PE")}% = <strong className="text-ink">{soles(result.bonificacion)}</strong> de bonificación extraordinaria.</p>
        </div>
        {result.avisos.map((a) => (<div key={a} className="mt-3 flex gap-2.5 rounded-xl bg-warning-soft p-3.5 text-sm text-ink"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />{a}</div>))}
        <div className="mt-5 grid gap-2 sm:grid-cols-3">
          <Btn variant="outline" onClick={() => setResult(null)}><ArrowLeft className="h-4 w-4" />Volver a modificar mis datos</Btn>
          <Btn variant="outline" onClick={share}>{copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}{copied ? "Enlace copiado" : "Compartir resultado"}</Btn>
          <Btn onClick={reset}><RotateCcw className="h-4 w-4" />Calcular nuevamente</Btn>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Resultado referencial calculado con la RMV de S/ {LEGAL_CONFIG.rmv.toLocaleString("es-PE")} y las normas vigentes al {LEGAL_CONFIG.lastUpdatedLabel}. El monto definitivo depende de tu información laboral y condiciones particulares (boletas, convenios, régimen). No constituye asesoría legal.</p>
      </div>
    );
  }

  return (
    <div>
      <ol className="mb-6 flex gap-2" aria-label="Pasos">
        {steps.map((s, i) => (
          <li key={s} className="flex-1">
            <button type="button" onClick={() => i < step && setStep(i)} className="w-full text-left">
              <span className={cn("block h-1.5 rounded-full", i <= step ? "bg-primary" : "bg-border")} />
              <span className={cn("mt-2 block text-xs", i === step ? "font-semibold text-ink" : "text-muted-foreground")}>{i + 1}. {s}</span>
            </button>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="space-y-5">
          <Field label="1. Periodo de gratificación" tip="Julio cubre el semestre de enero a junio; diciembre cubre de julio a diciembre.">
            <Choice value={f.periodo} onChange={(v) => set("periodo", v)} options={[{ v: "julio", l: "Julio", d: "Enero a junio" }, { v: "diciembre", l: "Diciembre", d: "Julio a diciembre" }]} />
          </Field>
          <Field label="Año" htmlFor="anio">
            <select id="anio" className={inputCls} value={f.anio} onChange={(e) => set("anio", Number(e.target.value))}>
              {[thisYear - 1, thisYear, thisYear + 1].map((y) => <option key={y}>{y}</option>)}
            </select>
          </Field>
          <Field label="2. Régimen laboral de la empresa" tip="Puedes verlo en tu contrato o boleta. Las MYPE deben estar inscritas en el REMYPE.">
            <Choice cols={1} value={f.regimen} onChange={(v) => set("regimen", v)} options={[
              { v: "general", l: "Régimen general" }, { v: "pequena", l: "Pequeña empresa (REMYPE)" },
              { v: "micro", l: "Microempresa (REMYPE)" }, { v: "agrario", l: "Régimen agrario" }, { v: "otro", l: "Otro régimen especial" }]} />
          </Field>
          {(f.regimen === "micro" || f.regimen === "pequena") && (
            <Field label="¿Ingresaste a trabajar antes de que la empresa se inscriba en REMYPE?" tip="Si ya trabajabas antes de la inscripción, conservas los beneficios del régimen general.">
              <Choice value={f.ingresoAntesRemype ? "si" : "no"} onChange={(v) => set("ingresoAntesRemype", v === "si")} options={[{ v: "no", l: "No" }, { v: "si", l: "Sí" }]} />
            </Field>
          )}
          {f.regimen === "agrario" && (
            <Field label="¿Tu gratificación ya está incluida en tu remuneración diaria?" tip="Ley 31110: la remuneración diaria puede incluir la gratificación prorrateada (16.66%). Revisa tu boleta.">
              <Choice value={f.agrarioIncluidoEnRD ? "si" : "no"} onChange={(v) => set("agrarioIncluidoEnRD", v === "si")} options={[{ v: "no", l: "No, se paga aparte" }, { v: "si", l: "Sí, está incluida" }]} />
            </Field>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="3. Fecha de ingreso" htmlFor="ingreso" error={errors["fechaIngreso"]} tip="Solo cuentan meses calendario completos: si ingresaste el 15 de marzo, marzo no se computa.">
              <input id="ingreso" type="date" className={inputCls} value={f.fechaIngreso} onChange={(e) => set("fechaIngreso", e.target.value)} />
            </Field>
            <Field label="4. Fecha de cese (opcional)" htmlFor="cese" error={errors["fechaCese"]} tip="Déjalo vacío si sigues trabajando. Si cesas antes del fin del semestre se calcula la gratificación trunca.">
              <input id="cese" type="date" className={inputCls} value={f.fechaCese} onChange={(e) => set("fechaCese", e.target.value)} />
            </Field>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <Field label="5. Sueldo mensual bruto (S/)" htmlFor="sueldo" error={errors["sueldo"]} tip="Tu remuneración antes de descuentos de AFP/ONP o impuestos, vigente al mes de pago.">
            <input id="sueldo" inputMode="decimal" type="number" min={0} step="0.01" placeholder="Ej. 2500" className={inputCls} value={f.sueldo} onChange={(e) => set("sueldo", e.target.value)} />
          </Field>
          <Field label="6. ¿Recibes asignación familiar?" tip={`Equivale al 10% de la RMV (S/ ${(LEGAL_CONFIG.rmv * 0.1).toFixed(2)}). Corresponde si tienes hijos menores de 18 años o mayores que cursen estudios superiores (hasta 24).`}>
            <Choice value={f.asignacionFamiliar ? "si" : "no"} onChange={(v) => set("asignacionFamiliar", v === "si")} options={[{ v: "si", l: "Sí" }, { v: "no", l: "No" }]} />
          </Field>
          <Field label="7. ¿Tu empresa está afiliada a EsSalud o EPS?" tip="Define la bonificación extraordinaria: 9% con EsSalud o 6.75% con EPS, sobre tu gratificación.">
            <Choice value={f.seguro} onChange={(v) => set("seguro", v)} options={[{ v: "essalud", l: "EsSalud", d: "Bonificación 9%" }, { v: "eps", l: "EPS", d: "Bonificación 6.75%" }]} />
          </Field>
          <Field label="8. ¿Recibes otros conceptos remunerativos fijos?" tip="Bonos o pagos que recibes todos los meses por el mismo monto y son de libre disposición. No incluyas movilidad condicionada, viáticos ni bonos extraordinarios.">
            <Choice value={f.tieneOtros ? "si" : "no"} onChange={(v) => set("tieneOtros", v === "si")} options={[{ v: "no", l: "No" }, { v: "si", l: "Sí" }]} />
          </Field>
          {f.tieneOtros && (
            <Field label="Monto mensual de conceptos fijos (S/)" htmlFor="otros">
              <input id="otros" type="number" min={0} inputMode="decimal" className={inputCls} value={f.otrosFijos} onChange={(e) => set("otrosFijos", e.target.value)} />
            </Field>
          )}
          <Field label="10. ¿Recibes comisiones, horas extras u otros pagos variables?" tip="Solo se incluyen si los recibiste en al menos 3 meses del semestre. En ese caso se suma lo recibido y se divide entre 6.">
            <Choice value={f.tieneVariables ? "si" : "no"} onChange={(v) => set("tieneVariables", v === "si")} options={[{ v: "no", l: "No" }, { v: "si", l: "Sí" }]} />
          </Field>
          {f.tieneVariables && (
            <div className="rounded-2xl bg-muted p-4">
              <p className="text-sm text-muted-foreground">Ingresa el total variable (comisiones + horas extras + bonos variables) que recibiste cada mes:</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {MES[f.periodo].map((m, i) => (
                  <label key={m} className="text-xs font-medium text-ink">{m}
                    <input type="number" min={0} inputMode="decimal" className={cn(inputCls, "mt-1 px-2.5 py-2 text-sm")} value={f.variables[i]} onChange={(e) => { const v = [...f.variables]; v[i] = e.target.value; set("variables", v); }} />
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <Field label="9. ¿Tuviste inasistencias o suspensiones en el semestre?" tip="Las ausencias justificadas con goce (descanso médico, maternidad, vacaciones, licencias con goce) sí se computan. Las faltas injustificadas y la suspensión perfecta no.">
            <Choice value={f.tieneAusencias ? "si" : "no"} onChange={(v) => set("tieneAusencias", v === "si")} options={[{ v: "no", l: "No" }, { v: "si", l: "Sí" }]} />
          </Field>
          {f.tieneAusencias && (
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Días justificados" htmlFor="dj" tip="Descanso médico, licencia por maternidad/paternidad, vacaciones, licencias con goce. No reducen tu gratificación.">
                <input id="dj" type="number" min={0} className={inputCls} value={f.diasJustificados} onChange={(e) => set("diasJustificados", e.target.value)} />
              </Field>
              <Field label="Faltas injustificadas" htmlFor="di" error={errors["dias"]}>
                <input id="di" type="number" min={0} className={inputCls} value={f.diasInjustificados} onChange={(e) => set("diasInjustificados", e.target.value)} />
              </Field>
              <Field label="Días de suspensión perfecta" htmlFor="ds" tip="Licencia sin goce, sanción disciplinaria o suspensión perfecta de labores.">
                <input id="ds" type="number" min={0} className={inputCls} value={f.diasSuspension} onChange={(e) => set("diasSuspension", e.target.value)} />
              </Field>
            </div>
          )}
          <div className="rounded-2xl bg-brand-soft p-4 text-sm text-ink">No pedimos datos personales ni registro. Tus datos no se guardan.</div>
        </div>
      )}

      <div className="mt-7 flex items-center justify-between gap-3">
        {step > 0 ? <Btn variant="ghost" onClick={() => setStep(step - 1)}><ArrowLeft className="h-4 w-4" />Atrás</Btn> : <Btn variant="ghost" onClick={reset}><RotateCcw className="h-4 w-4" />Reiniciar</Btn>}
        <Btn onClick={next} className="flex-1 sm:flex-none">{step < 2 ? "Continuar" : "Calcular mi gratificación"}</Btn>
      </div>
    </div>
  );
}
