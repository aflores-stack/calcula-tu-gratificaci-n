import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Banknote, ChevronDown, X } from "lucide-react";
import { FACTORING_CONFIG } from "@/lib/gratificacion/config";
import { FACTORING_PERIODS, simularFactoring, type FactoringCurrency } from "@/lib/factoring";
import banner from "@/assets/factoring-banner.webp.asset.json";
import { Btn, btnCls } from "./ui";
import { cn } from "@/lib/utils";

export function FactoringSim({ monto }: { monto: number | null }) {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState<FactoringCurrency>("PEN");
  const [months, setMonths] = useState(12);
  const [info, setInfo] = useState(false);
  const [touched, setTouched] = useState(false);
  const minimum = currency === "PEN" ? FACTORING_CONFIG.minimoSoles : FACTORING_CONFIG.minimoDolares;
  const symbol = currency === "PEN" ? "S/" : "$";
  const result = simularFactoring(Number(amount), months, currency);
  const money = (value: number) => `${symbol} ${value.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const changeOpen = (value: boolean) => {
    setOpen(value);
    if (value) {
      setAmount(monto && monto > 0 ? monto.toFixed(2) : "");
      setCurrency("PEN"); setMonths(12); setInfo(false); setTouched(false);
    }
  };
  const switchCurrency = (value: FactoringCurrency) => {
    setCurrency(value); setAmount(""); setTouched(false);
  };
  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Trigger asChild><Btn className="mt-7 rounded-lg">Simula tu inversión en factoring</Btn></Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-factoring-overlay data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
        <Dialog.Content aria-describedby="factoring-description" className="fixed inset-y-0 right-0 z-50 flex h-dvh w-full max-w-[510px] flex-col bg-card text-factoring-ink shadow-card outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-right motion-reduce:animate-none">
          <header className="flex min-h-[70px] shrink-0 items-center gap-4 bg-factoring-soft px-6 sm:px-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-factoring-icon text-brand"><Banknote className="h-7 w-7" /></span>
            <Dialog.Title className="flex-1 text-sm font-semibold text-brand-dark">{info ? "Quiero más información" : "Simula tu inversión"}</Dialog.Title>
            <Dialog.Close asChild><Btn variant="ghost" aria-label="Cerrar simulador de inversión" title="Cerrar" className="h-9 w-9 rounded-full bg-card p-0 text-factoring-action"><X className="h-5 w-5" /></Btn></Dialog.Close>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4 sm:px-9">
            {info ? <div>
              <h3 className="mt-3 text-lg font-medium text-factoring-ink">¿Cómo prefieres recibir la información?</h3>
              <a href="https://api.whatsapp.com/send?phone=51924605244&text=Hola%2C%20deseo%20mas%20informaci%C3%B3n%20sobre%20Inversiones%20Factoring" target="_blank" rel="noopener noreferrer" className={cn(btnCls("outline"), "mt-6 w-full rounded-lg")}>Contactarme por WhatsApp <ArrowRight className="h-4 w-4" /></a>
              <p className="mt-6 text-sm">Horario de atención:</p><p className="mt-2 text-sm">Lunes a viernes de 9am a 6:30pm<br />Sábado de 9am a 1pm</p>
            </div> : <>
              <div className="flex min-h-[132px] items-center gap-3 overflow-hidden rounded-xl bg-factoring-soft px-3 pt-3">
                <img src={banner.url} alt="Inversión en factoring con Prestamype" className="h-[118px] w-[102px] shrink-0 self-end object-contain object-bottom" />
                <div className="min-w-0 pb-3 text-[13px] leading-[1.45]">
                  <h3 className="text-sm font-semibold text-brand-dark">¡Haz crecer tu inversión!</h3>
                  <p>Tenemos oportunidades diseñadas para <strong>cuidar tu capital</strong> y multiplicar tus ganancias al 100%.</p>
                  <a href="https://page.prestamype.com/oportunidades-inversion-factoring" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-factoring-action">Ver oportunidades limitadas <ArrowRight className="h-4 w-4 shrink-0" /></a>
                </div>
              </div>
              <Dialog.Description id="factoring-description" className="mt-5 font-display text-lg">Rentabilidad anual hasta <strong className="text-brand">{FACTORING_CONFIG.tasaMaxAnual * 100}%</strong></Dialog.Description>
              <div className="mt-3 flex gap-2" role="group" aria-label="Moneda de inversión">
                {(["PEN", "USD"] as const).map((value) => <Btn key={value} variant="ghost" aria-pressed={currency === value} onClick={() => switchCurrency(value)} className={cn("h-8 w-28 rounded border p-0 text-xs no-underline hover:no-underline", currency === value ? "border-factoring-action bg-factoring-selected text-factoring-action" : "border-factoring-border text-factoring-muted")}>{value === "PEN" ? "Soles" : "Dólares"}</Btn>)}
              </div>
              <label htmlFor="fmonto" className="mt-3 block text-xs text-factoring-muted">Monto a invertir</label>
              <div className="mt-1 flex h-14 items-center gap-2 rounded-lg border border-factoring-border px-3 focus-within:border-factoring-action">
                <span className="text-lg font-semibold">{symbol}</span>
                <input id="fmonto" type="number" inputMode="decimal" min={minimum} max={FACTORING_CONFIG.maximoInversion} step="0.01" value={amount} placeholder="0.00" onChange={(event) => { setAmount(event.target.value); setTouched(true); }} onBlur={() => setTouched(true)} aria-invalid={touched && !result} aria-describedby="factoring-minimum" className="min-w-0 flex-1 bg-transparent text-right text-base text-factoring-ink outline-none placeholder:text-factoring-ink" />
                <span className="border-l border-factoring-border pl-2 text-sm font-semibold text-factoring-muted">{currency}</span>
              </div>
              <p id="factoring-minimum" className={cn("mt-2 text-[11px]", touched && !result ? "text-destructive" : "text-factoring-muted")}>{touched && !result ? `Ingresa un monto entre ${money(minimum)} y ${money(FACTORING_CONFIG.maximoInversion)}.` : `Monto a partir de ${symbol}${minimum}`}</p>
              <div className="relative mt-3 rounded border border-factoring-border px-3 pt-1.5">
                <label htmlFor="factoring-period" className="block text-[11px]">Periodo de inversión</label>
                <select id="factoring-period" value={months} onChange={(event) => setMonths(Number(event.target.value))} className="w-full appearance-none bg-transparent pb-2 pt-1 pr-6 text-sm outline-none">
                  {FACTORING_PERIODS.map((period) => <option key={period} value={period}>{period} {period === 1 ? "mes" : "meses"}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-factoring-action" />
              </div>
              {result && <section aria-label="Resultado de inversión" aria-live="polite" className="mt-5 border-t border-factoring-border pt-4">
                <p className="text-sm">En {months} {months === 1 ? "mes" : "meses"} podrías ganar hasta</p>
                <p className="mt-2 font-display text-3xl font-semibold text-brand-dark">{money(result.ganancia)}</p>
                <p className="mt-2 text-sm">Capital más ganancia: <strong>{money(result.total)}</strong></p>
                <p className="mt-3 text-[11px] leading-relaxed text-factoring-muted">Cálculo referencial con reinversión mensual. Rentabilidades pasadas no garantizan resultados futuros; la inversión tiene riesgos.</p>
              </section>}
            </>}
            {info && <Dialog.Description id="factoring-description" className="sr-only">Información sobre inversión en factoring con Prestamype.</Dialog.Description>}
          </div>
          <footer className="shrink-0">
            <p className="bg-factoring-footer px-6 py-3 text-xs leading-relaxed sm:px-9">Entérate de todas las oportunidades de inversión en nuestro canal de difusión de <a href="https://t.me/oportunidadesfactoringprestamype" target="_blank" rel="noopener noreferrer" className="font-semibold text-factoring-action underline">Telegram</a>.</p>
            <div className="flex items-center justify-between gap-3 border-t border-factoring-border px-6 py-3 sm:px-9">
              <Btn variant="ghost" onClick={() => setInfo(!info)} className="min-h-11 rounded border border-factoring-action px-3 py-2 text-xs text-factoring-action">{info ? <><ArrowLeft className="h-4 w-4" />Volver</> : "Quiero más información"}</Btn>
              {!info && <a href="https://www.prestamype.com/registro?ref=cotizador_invertir&type_investment=factoring" target="_blank" rel="noopener noreferrer" className={cn(btnCls(), "min-h-11 rounded bg-factoring-action px-4 py-2 text-xs shadow-none hover:bg-factoring-action-hover")}>Regístrate</a>}
            </div>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
