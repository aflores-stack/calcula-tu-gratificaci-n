/**
 * Parámetros legales actualizables. Revisar cada año (RMV, tasas, fechas).
 * Fuentes: Ley 27735 y D.S. 005-2002-TR (gratificaciones), Ley 30334 (bonificación
 * extraordinaria), Ley 25129 (asignación familiar), TUO Ley MYPE D.S. 013-2013-PRODUCE,
 * Ley 31110 (régimen agrario).
 */
export const LEGAL_CONFIG = {
  lastUpdated: "2026-11-26",
  lastUpdatedLabel: "26 de noviembre de 2026",
  /** Remuneración Mínima Vital vigente (D.S. 006-2024-TR). Actualizar si cambia. */
  rmv: 1130,
  /** Asignación familiar: 10% de la RMV (Ley 25129). */
  asignacionFamiliarRate: 0.1,
  /** Bonificación extraordinaria Ley 30334 = aporte del empleador. */
  bonificacion: { essalud: 0.09, eps: 0.0675 },
  /** Proporción de gratificación por régimen (sobre una remuneración por semestre completo). */
  regimenFactor: { general: 1, pequena: 0.5, micro: 0, agrario: 1, otro: 1 },
  /** Meses con pago de conceptos variables requeridos para considerarlos regulares. */
  mesesRegularidad: 3,
  pagoLimite: { julio: "15 de julio", diciembre: "15 de diciembre" },
} as const;

export const FACTORING_CONFIG = {
  url: "https://www.prestamype.com/invertir-factoring",
  /** Retorno anual estimado referencial publicado por Prestamype ("hasta 20%"). */
  tasaMaxAnual: 0.2,
  minimoSoles: 100,
} as const;
