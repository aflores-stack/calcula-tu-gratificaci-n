import { FACTORING_CONFIG } from "@/lib/gratificacion/config";

export type FactoringCurrency = "PEN" | "USD";
export const FACTORING_PERIODS = [1, 3, 9, 12] as const;

export function simularFactoring(capital: number, meses: number, moneda: FactoringCurrency) {
  const minimo = moneda === "PEN" ? FACTORING_CONFIG.minimoSoles : FACTORING_CONFIG.minimoDolares;
  if (!Number.isFinite(capital) || capital < minimo || capital > FACTORING_CONFIG.maximoInversion || !FACTORING_PERIODS.some((period) => period === meses)) return null;
  const ganancia = capital * (Math.pow(1 + FACTORING_CONFIG.tasaMensualSimulador, meses) - 1);
  return { ganancia, total: capital + ganancia };
}