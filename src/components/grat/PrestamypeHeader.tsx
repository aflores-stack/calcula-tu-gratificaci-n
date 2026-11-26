import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/prestamype-logo.svg.asset.json";
import { cn } from "@/lib/utils";

const SITE = "https://www.prestamype.com";
const menus = [
  { label: "Financiamiento", groups: [
    { label: "Solicita préstamos", links: [
      ["Préstamos", "con garantía hipotecaria", "/prestamos"],
      ["Financiamiento mediante Fideicomiso en Titulización", "Capital inmediato con respaldo inteligente", "/fideicomiso"],
      ["Crédito hipotecario", "Adquiere un nuevo inmueble", "/creditos-hipotecarios"],
    ] },
    { label: "Financia tus facturas", links: [
      ["Factoring", "Obtén liquidez para tu empresa", "/factoring"],
      ["Confirming", "Adelanta el pago a tus proveedores", "/confirming"],
    ] },
    { label: "Otras soluciones", links: [
      ["Gestión de facturas", "Facilita y organiza la gestión de tus facturas", "/gestion-de-facturas"],
      ["Cambio Seguro", "Cambia dólares y soles", "https://cambioseguro.com/"],
    ] },
  ] },
  { label: "Inversiones", groups: [
    { label: "Haz crecer tu dinero", links: [
      ["Invertir en préstamos", "con garantía hipotecaria", "/invertir-prestamos"],
      ["Invertir en factoring", "desde S/ 100 o $ 25", "/invertir-factoring"],
      ["Gestora de Fondos Privados", "Conoce más", "/gestora-de-fondos"],
      ["Conocer más", "", "/invertir"],
    ] },
    { label: "Otras soluciones", links: [["Cambio Seguro", "Cambia dólares y soles", "https://cambioseguro.com/"]] },
  ] },
  { label: "Ver más", groups: [
    { label: "Gana con nosotros", links: [
      ["Broker Factoring", "Gana sin límites", "https://page.prestamype.com/broker-factoring"],
      ["Broker", "Gana hasta S/ 5,000", "/brokers-prestamos"],
      ["Referidos", "Gana por cada referido", "/recomendacion"],
    ] },
    { label: "Acerca de nosotros", links: [
      ["Nosotros", "", "/nosotros"], ["Artículos", "", "/articulos"],
      ["Campañas vigentes", "", "https://page.prestamype.com/productos-tyc"],
      ["Trabaja con nosotros", "", "https://grupoprestamype.hiringroom.com/jobs"],
    ] },
  ] },
] as const;

export function PrestamypeHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setActive(null);
        setMobileOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
        setMobileOpen(false);
        header.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-border bg-card">
      <div className="relative mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <a href={SITE} aria-label="Prestamype — Inicio" className="shrink-0">
          <img src={logo.url} alt="Prestamype" width={185} height={37} className="h-auto w-[155px] sm:w-[175px]" />
        </a>
        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild size="sm" className="h-9 rounded-[8px]"><a href={`${SITE}/iniciar-sesion`}>Iniciar sesión</a></Button>
          <Button variant="ghost" size="icon" aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={mobileOpen} aria-controls="prestamype-navigation" onClick={() => { setMobileOpen(!mobileOpen); setActive(null); }}>
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>
        <nav id="prestamype-navigation" aria-label="Navegación principal de Prestamype" className={cn("max-lg:absolute max-lg:left-0 max-lg:right-0 max-lg:top-full max-lg:max-h-[calc(100dvh-76px)] max-lg:overflow-y-auto max-lg:border-b max-lg:border-border max-lg:bg-card max-lg:px-4 max-lg:py-4 lg:flex lg:items-center lg:gap-3 xl:gap-5", mobileOpen ? "block" : "hidden")}>
          {menus.map((menu, index) => (
            <div key={menu.label} className="max-lg:border-b max-lg:border-border">
              <Button variant="ghost" aria-expanded={active === menu.label} aria-controls={`prestamype-menu-${index}`} className="h-11 px-2 text-muted-foreground max-lg:w-full max-lg:justify-between" onClick={() => setActive(active === menu.label ? null : menu.label)}>{menu.label}</Button>
              {active === menu.label && (
                <div id={`prestamype-menu-${index}`} className="bg-card py-5 lg:absolute lg:left-0 lg:right-0 lg:top-full lg:border lg:border-border lg:p-8 lg:shadow-card">
                  <div className={cn("grid gap-7", menu.groups.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2")}>
                    {menu.groups.map((group) => (
                      <div key={group.label}>
                        <p className="mb-3 text-sm font-semibold text-ink">{group.label}</p>
                        <ul className="space-y-1">
                          {group.links.map(([label, description, href]) => (
                            <li key={href}><a href={href.startsWith("https:") ? href : `${SITE}${href}`} className="block rounded-lg px-3 py-3 transition-colors hover:bg-brand-soft focus-visible:outline-primary">
                              <span className="block text-sm font-medium text-ink">{label}</span>
                              {description && <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{description}</span>}
                            </a></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <a href={`${SITE}/centro-de-asistencia/`} className="block px-2 py-3 text-sm font-medium text-muted-foreground hover:text-ink">Centro de ayuda</a>
          <div className="flex gap-2 max-lg:mt-4 lg:ml-3">
            <Button asChild variant="outline" className="h-9 rounded-[8px] border-primary px-3 shadow-none"><a href={`${SITE}/registro`}>Regístrate</a></Button>
            <Button asChild className="hidden h-9 rounded-[8px] px-4 shadow-none lg:inline-flex"><a href={`${SITE}/iniciar-sesion`}>Iniciar sesión</a></Button>
          </div>
        </nav>
      </div>
    </header>
  );
}