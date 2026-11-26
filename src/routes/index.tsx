import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Calculator, CalendarDays, ChevronDown, ShieldCheck, Menu, X, ArrowRight } from "lucide-react";
import { Simulator } from "@/components/grat/Simulator";
import { FactoringSim } from "@/components/grat/FactoringSim";
import { FAQS, CASOS } from "@/components/grat/content";
import { btnCls } from "@/components/grat/ui";
import { LEGAL_CONFIG, FACTORING_CONFIG } from "@/lib/gratificacion/config";
import { soles } from "@/lib/gratificacion/calc";
import { cn } from "@/lib/utils";

const TITLE = "Gratificación 2026 en Perú: simulador y cálculo | Prestamype";
const DESC = "Calcula tu gratificación de julio o diciembre con nuestro simulador gratuito. Qué es, cuándo se paga, cómo se calcula, asignación familiar, EsSalud/EPS, MYPE y gratificación trunca.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE }, { name: "description", content: DESC },
      { property: "og:title", content: TITLE }, { property: "og:description", content: DESC },
      { property: "og:type", content: "article" }, { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }) },
      { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "Simulador de gratificación Prestamype", applicationCategory: "FinanceApplication", offers: { "@type": "Offer", price: "0", priceCurrency: "PEN" }, dateModified: LEGAL_CONFIG.lastUpdated }) },
    ],
  }),
  component: Index,
});

const NAV = [["#simulador", "Simulador"], ["#que-es", "Qué es"], ["#cuando", "Cuándo se paga"], ["#calculo", "Cómo se calcula"], ["#regimen", "Regímenes"], ["#faq", "Preguntas"]];
const TOC = [["#que-es", "¿Qué es la gratificación?"], ["#cuando", "¿Cuándo se paga?"], ["#calculo", "¿Cómo se calcula?"], ["#conceptos", "Conceptos incluidos"], ["#regimen", "Según el régimen laboral"], ["#asignacion", "Asignación familiar"], ["#bonificacion", "EsSalud o EPS"], ["#casos", "Casos especiales"], ["#diferencias", "Gratificación, CTS y utilidades"], ["#faq", "Preguntas frecuentes"]];
const AF = LEGAL_CONFIG.rmv * LEGAL_CONFIG.asignacionFamiliarRate;

function Section({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return <section id={id} className={cn("prose-g border-t border-border py-12 sm:py-14", className)}>{children}</section>;
}
const H2 = ({ children }: { children: ReactNode }) => <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{children}</h2>;

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <>
      <div className="mt-5 hidden overflow-hidden rounded-2xl border border-border md:block">
        <table className="w-full text-sm"><thead className="bg-brand-soft text-left text-ink"><tr>{head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-border align-top">{r.map((c, j) => <td key={j} className={cn("px-4 py-3", j === 0 ? "font-medium text-ink" : "text-muted-foreground")}>{c}</td>)}</tr>)}</tbody></table>
      </div>
      <div className="mt-5 space-y-3 md:hidden">
        {rows.map((r, i) => (<div key={i} className="rounded-2xl border border-border bg-card p-4"><p className="font-semibold text-ink">{r[0]}</p>
          <dl className="mt-2 space-y-1.5 text-sm">{r.slice(1).map((c, j) => <div key={j}><dt className="text-xs text-muted-foreground">{head[j + 1]}</dt><dd className="text-ink">{c}</dd></div>)}</dl></div>))}
      </div>
    </>
  );
}

function Example({ t, steps, total }: { t: string; steps: string[]; total: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h3 className="!mt-0 text-base">{t}</h3>
      <ol className="mt-2 space-y-1 text-sm text-muted-foreground">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <p className="mt-3 rounded-lg bg-brand-soft px-3 py-2 text-sm font-semibold text-ink">{total}</p>
    </div>
  );
}

function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
      {items.map(([q, a]) => (
        <details key={q} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink"><h3 className="!mt-0 text-base font-semibold">{q}</h3><ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" /></summary>
          <p className="!mt-2 text-sm">{a}</p>
        </details>
      ))}
    </div>
  );
}

function Index() {
  const [menu, setMenu] = useState(false);
  const [total, setTotal] = useState<number | null>(null);
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a href="https://www.prestamype.com" className="font-display text-xl font-bold text-ink">presta<span className="text-primary">mype</span></a>
          <nav className="hidden gap-6 text-sm lg:flex">{NAV.map(([h, l]) => <a key={h} href={h} className="text-muted-foreground hover:text-ink">{l}</a>)}</nav>
          <a href="#simulador" className={cn(btnCls(), "hidden px-5 py-2 lg:inline-flex")}>Calcular</a>
          <button className="lg:hidden" aria-label="Menú" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
        {menu && <nav className="border-t border-border bg-card px-4 py-3 lg:hidden">{NAV.map(([h, l]) => <a key={h} href={h} onClick={() => setMenu(false)} className="block py-2.5 text-ink">{l}</a>)}</nav>}
      </header>

      <main>
        {/* HERO */}
        <section className="bg-hero">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-secondary-foreground"><ShieldCheck className="h-4 w-4" />Actualizado al {LEGAL_CONFIG.lastUpdatedLabel}</p>
              <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Gratificación en Perú: calcula cuánto te corresponde recibir</h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">Conoce cuándo se paga la gratificación, cómo se calcula y cuánto dinero recibirás en julio o diciembre. Utiliza nuestro simulador gratuito y descubre cuánto te corresponde según tu sueldo y régimen laboral.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#simulador" className={btnCls()}><Calculator className="h-4 w-4" />Calcular mi gratificación</a>
                <a href="#que-es" className={btnCls("outline")}>Conocer más</a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 -z-0 rounded-[3rem] bg-primary/15 blur-2xl" />
              <div className="relative rounded-[2rem] bg-ink p-6 text-primary-foreground shadow-card sm:p-8">
                <p className="text-sm opacity-80">Fechas de pago</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[["15", "JULIO", "Fiestas Patrias · ene–jun"], ["15", "DICIEMBRE", "Navidad · jul–dic"]].map(([d, m, s]) => (
                    <div key={m} className="rounded-2xl bg-card p-4 text-center text-ink">
                      <CalendarDays className="mx-auto h-5 w-5 text-primary" />
                      <p className="mt-1 font-display text-4xl font-bold">{d}</p><p className="text-xs font-bold tracking-widest text-brand-dark">{m}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">{s}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl bg-primary p-4 text-primary-foreground">
                  <p className="text-xs opacity-90">Ejemplo: sueldo S/ 2,000 · EsSalud</p>
                  <p className="font-display text-3xl font-bold">{soles(2180)}</p>
                  <p className="text-xs opacity-90">S/ 2,000 gratificación + S/ 180 bonificación (9%)</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SIMULADOR */}
        <section id="simulador" className="bg-muted py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-center text-2xl font-bold sm:text-4xl">¿Cuánto recibirás de gratificación?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">Ingresa tus datos laborales y calcula cuánto te corresponde recibir de gratificación. Nuestro simulador considera tu sueldo, tiempo trabajado, asignación familiar, régimen laboral y otros factores.</p>
            <div className="mt-8 rounded-3xl bg-card p-5 shadow-card sm:p-8"><Simulator onResult={setTotal} /></div>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block"><nav className="sticky top-24 pt-12" aria-label="Índice"><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Contenido</p>
            <ul className="mt-3 space-y-2 text-sm">{TOC.map(([h, l]) => <li key={h}><a href={h} className="text-muted-foreground hover:text-primary">{l}</a></li>)}</ul></nav></aside>
          <article className="min-w-0 max-w-3xl">
            <details className="mt-8 rounded-2xl border border-border bg-card p-4 lg:hidden"><summary className="cursor-pointer font-semibold text-ink">Índice de contenidos</summary>
              <ul className="mt-2 space-y-2 text-sm">{TOC.map(([h, l]) => <li key={h}><a href={h} className="text-muted-foreground">{l}</a></li>)}</ul></details>

            <Section id="que-es" className="border-t-0">
              <H2>¿Qué es la gratificación y por qué se paga en Perú?</H2>
              <p>La <strong>gratificación</strong> es un beneficio laboral obligatorio: dos pagos al año, en julio (Fiestas Patrias) y diciembre (Navidad), cada uno equivalente a una remuneración mensual si trabajaste el semestre completo. Su finalidad es ayudarte a cubrir los gastos extra de esas fechas.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[["¿Quién tiene derecho?", "Trabajadores en planilla del sector privado, a plazo fijo o indeterminado, a tiempo completo o parcial."], ["Normativa", "Ley 27735, su reglamento D.S. 005-2002-TR y la Ley 30334 (bonificación extraordinaria)."], ["Gratificación vs. sueldo", "El sueldo se paga cada mes por tu trabajo; la gratificación es un pago adicional dos veces al año, sin aportes a AFP/ONP."], ["Gratificación vs. CTS", "La CTS es un ahorro para cuando quedes sin empleo y se deposita en un banco; la gratificación es de libre disposición y se paga directamente."]].map(([t, d]) => (
                  <div key={t} className="rounded-2xl bg-brand-soft p-4"><h3 className="!mt-0 text-base">{t}</h3><p className="!mt-1 text-sm">{d}</p></div>))}
              </div>
            </Section>

            <Section id="cuando">
              <H2>¿Cuándo se paga la gratificación en Perú?</H2>
              <p>El pago debe hacerse <strong>a más tardar el 15 de julio</strong> y <strong>el 15 de diciembre</strong>. El empleador puede adelantarlo, pero nunca pagar después.</p>
              <div className="relative mt-6 grid grid-cols-2 gap-4">
                <div className="absolute left-4 right-4 top-5 h-1 rounded bg-border" />
                {[["Gratificación de julio", "Semestre enero – junio", "Hasta el 15 de julio"], ["Gratificación de diciembre", "Semestre julio – diciembre", "Hasta el 15 de diciembre"]].map(([t, s, d]) => (
                  <div key={t} className="relative"><span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><CalendarDays className="h-5 w-5" /></span>
                    <h3 className="!mt-3 text-base">{t}</h3><p className="!mt-1 text-sm">{s}</p><p className="!mt-1 text-sm font-semibold text-ink">{d}</p></div>))}
              </div>
              <h3>¿Qué pasa si la empresa no paga a tiempo?</h3>
              <p>El incumplimiento es una infracción sancionable por SUNAFIL. Además, la deuda genera intereses legales laborales a tu favor.</p>
              <h3>¿Y si el 15 es feriado o día no laborable?</h3>
              <p>La norma fija un plazo máximo ("hasta el 15"), así que lo recomendable es que el empleador pague el día hábil anterior. No existe una prórroga automática al siguiente día hábil.</p>
              <h3>¿Qué pasa si dejo de trabajar antes de la fecha de pago?</h3>
              <p>Recibes la <strong>gratificación trunca</strong> por los meses completos laborados en el semestre, dentro de tu liquidación.</p>
            </Section>

            <Section id="calculo">
              <H2>¿Cómo calcular la gratificación en Perú?</H2>
              <div className="mt-5 rounded-2xl bg-ink p-5 text-center font-display text-lg font-semibold text-primary-foreground sm:text-xl">Gratificación = Remuneración computable × Meses completos ÷ 6</div>
              <p>La <strong>remuneración computable</strong> es tu sueldo básico vigente al mes de pago, más la asignación familiar y los conceptos remunerativos regulares (por ejemplo, el promedio de comisiones u horas extras recibidas en al menos 3 meses del semestre). Luego se suma la <strong>bonificación extraordinaria</strong> (9% EsSalud o 6.75% EPS).</p>
              <p>Ejemplos con régimen general y RMV de S/ {LEGAL_CONFIG.rmv.toLocaleString("es-PE")}:</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Example t="Sueldo S/ 1,500, semestre completo" steps={["Gratificación: 1,500 × 6 ÷ 6 = S/ 1,500", "Bonificación 9%: S/ 135"]} total="Total: S/ 1,635.00" />
                <Example t="Sueldo S/ 2,500 con asignación familiar" steps={[`Rem. computable: 2,500 + ${AF.toFixed(0)} = S/ ${(2500 + AF).toLocaleString("es-PE")}`, `Gratificación: S/ ${(2500 + AF).toLocaleString("es-PE")}`, `Bonificación 9%: ${soles((2500 + AF) * 0.09)}`]} total={`Total: ${soles((2500 + AF) * 1.09)}`} />
                <Example t="Sueldo S/ 3,000, 3 meses completos" steps={["Gratificación: 3,000 × 3 ÷ 6 = S/ 1,500", "Bonificación 9%: S/ 135"]} total="Total: S/ 1,635.00" />
                <Example t="Sueldo S/ 2,000 + comisiones" steps={["Comisiones en 4 meses: 400 + 500 + 300 + 600 = 1,800", "Promedio: 1,800 ÷ 6 = S/ 300", "Gratificación: 2,000 + 300 = S/ 2,300", "Bonificación 9%: S/ 207"]} total="Total: S/ 2,507.00" />
                <Example t="Sueldo S/ 2,000 afiliado a EPS" steps={["Gratificación: S/ 2,000", "Bonificación 6.75%: S/ 135"]} total="Total: S/ 2,135.00" />
              </div>
              <p className="text-sm">Esta fórmula no reemplaza las reglas de cada régimen: en la pequeña empresa se aplica el 50% y en la microempresa no hay gratificación legal.</p>
            </Section>

            <Section id="conceptos">
              <H2>¿Qué conceptos se consideran para calcular la gratificación?</H2>
              <p>Se incluye lo que recibes en dinero o especie como contraprestación, de libre disposición y con regularidad. Lo condicional u ocasional no se incluye.</p>
              <Table head={["Concepto", "¿Se incluye?", "Condición"]} rows={[
                ["Sueldo básico", "Sí", "Vigente al mes de pago"], ["Asignación familiar", "Sí", "10% de la RMV"],
                ["Comisiones", "Sí, si son regulares", "Percibidas en al menos 3 meses del semestre; se promedian"],
                ["Horas extras", "Sí, si son regulares", "Mismo criterio de regularidad y promedio"],
                ["Bonificaciones remunerativas", "Sí", "Si son permanentes o regulares (p. ej. bono por cargo)"],
                ["Movilidad supeditada a la asistencia", "No", "Solo la que cubre el traslado al trabajo"],
                ["Alimentación", "Depende", "La alimentación principal sí; si es condición de trabajo, no"],
                ["Bonificaciones extraordinarias", "No", "Pagos ocasionales o por única vez"],
                ["Otros (viáticos, utilidades, CTS)", "No", "No son remuneración computable"],
              ]} />
            </Section>

            <Section id="regimen">
              <H2>¿Cuánto me corresponde de gratificación según el régimen de mi empresa?</H2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[["Régimen general", "1 sueldo por semestre", "Una remuneración computable completa por semestre, o la parte proporcional por meses completos."],
                  ["Pequeña empresa (REMYPE)", "½ sueldo por semestre", "Media remuneración por semestre completo, más la bonificación extraordinaria."],
                  ["Microempresa (REMYPE)", "Sin gratificación legal", "Si ingresaste después de la inscripción en REMYPE. Si ya trabajabas antes, mantienes el régimen general."],
                  ["Régimen agrario (Ley 31110)", "Según tu remuneración", "Si la gratificación ya está incluida en tu remuneración diaria (16.66%), no se paga aparte: no se cuenta dos veces."],
                  ["Otros regímenes especiales", "Reglas propias", "Construcción civil, trabajadoras del hogar, minería, entre otros, pueden tener normas o convenios específicos."]].map(([t, b, d]) => (
                  <div key={t} className="rounded-2xl border border-border bg-card p-5"><h3 className="!mt-0 text-base">{t}</h3><p className="!mt-1 inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-ink">{b}</p><p className="!mt-2 text-sm">{d}</p></div>))}
              </div>
            </Section>

            <Section id="asignacion">
              <H2>¿La asignación familiar se incluye en el cálculo de la gratificación?</H2>
              <p>Sí. La <strong>asignación familiar</strong> (Ley 25129) es un pago mensual del 10% de la RMV — hoy <strong>{soles(AF)}</strong> — para trabajadores con hijos menores de 18 años o mayores que cursen estudios superiores (hasta los 24). Al ser remunerativa, se suma a tu sueldo en la remuneración computable.</p>
              <Table head={["Caso (sueldo S/ 1,800)", "Rem. computable", "Gratificación + 9%"]} rows={[
                ["Sin asignación familiar", soles(1800), soles(1800 * 1.09)],
                ["Con asignación familiar", soles(1800 + AF), soles((1800 + AF) * 1.09)],
              ]} />
            </Section>

            <Section id="bonificacion">
              <H2>¿Cuánto recibo de bonificación extraordinaria por mi gratificación?</H2>
              <p>Como la gratificación no tiene aportes a salud, la Ley 30334 te entrega ese monto como <strong>bonificación extraordinaria</strong>, calculada sobre la gratificación que te corresponda.</p>
              <Table head={["Sistema", "Bonificación", "Gratificación S/ 2,000", "Gratificación S/ 3,500"]} rows={[
                ["EsSalud", "9%", "S/ 180.00", "S/ 315.00"], ["EPS", "6.75%", "S/ 135.00", "S/ 236.25"],
              ]} />
            </Section>

            <Section id="casos">
              <H2>Casos especiales sobre el pago de la gratificación</H2>
              <Faq items={CASOS} />
            </Section>

            <Section id="diferencias">
              <H2>¿Cuál es la diferencia entre gratificación, CTS y utilidades?</H2>
              <Table head={["Beneficio", "Cuándo se paga", "Quiénes", "Cálculo", "Finalidad"]} rows={[
                ["Gratificación", "Hasta el 15 de julio y 15 de diciembre", "Trabajadores en planilla (salvo microempresa REMYPE)", "1 remuneración por semestre + bonificación", "Gastos de Fiestas Patrias y Navidad"],
                ["CTS", "Depósitos en mayo y noviembre (hasta el día 15)", "Trabajadores con jornada de 4+ horas diarias", "Medio sueldo por semestre aprox. (incluye 1/6 de gratificación)", "Protección ante la pérdida del empleo"],
                ["Utilidades", "Dentro de los 30 días tras la declaración de renta (hasta abril-mayo)", "Empresas con más de 20 trabajadores y con renta", "Porcentaje de la renta según actividad (5% a 10%)", "Participar en las ganancias de la empresa"],
              ]} />
            </Section>

            <Section id="faq">
              <H2>Preguntas frecuentes sobre la gratificación en Perú</H2>
              <Faq items={FAQS} />
              <p className="text-xs">Última actualización: {LEGAL_CONFIG.lastUpdatedLabel}. RMV considerada: S/ {LEGAL_CONFIG.rmv.toLocaleString("es-PE")}. Contenido informativo; no reemplaza asesoría legal.</p>
            </Section>
          </article>
        </div>

        {/* CONVERSIÓN */}
        <section className="bg-ink py-14 text-primary-foreground sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold leading-tight text-primary-foreground sm:text-4xl">¿Ya sabes cuánto recibirás? Haz que tu dinero siga creciendo.</h2>
              <p className="mt-4 text-lg opacity-85">Tu gratificación puede ser una oportunidad para alcanzar nuevas metas financieras. En Prestamype encontrarás alternativas de inversión para rentabilizar tu dinero.</p>
              <ul className="mt-6 space-y-2 text-sm opacity-90">{["Retorno estimado hasta 20% anual", "Invierte desde S/ 100", "Facturas registradas en CAVALI", "Proceso 100% online"].map((t) => <li key={t} className="flex gap-2"><ArrowRight className="h-4 w-4 text-brand" />{t}</li>)}</ul>
              <a href={FACTORING_CONFIG.url} target="_blank" rel="noopener" className={cn(btnCls(), "mt-7")}>Conocer inversión factoring</a>
            </div>
            <FactoringSim monto={total} />
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 pb-24 lg:pb-8 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Prestamype · Información referencial actualizada al {LEGAL_CONFIG.lastUpdatedLabel}</footer>

      <a href="#simulador" className={cn(btnCls(), "fixed bottom-4 left-4 right-4 z-30 lg:hidden")}><Calculator className="h-4 w-4" />Calcular mi gratificación</a>
    </div>
  );
}
