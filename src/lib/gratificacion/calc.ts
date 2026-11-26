import { LEGAL_CONFIG } from "./config";

export type Periodo = "julio" | "diciembre";
export type Regimen = "general" | "micro" | "pequena" | "agrario" | "otro";
export type Seguro = "essalud" | "eps";

export interface GratInput {
  periodo: Periodo;
  anio: number;
  regimen: Regimen;
  /** MYPE: el trabajador ingresó antes de la inscripción de la empresa en REMYPE (conserva régimen general). */
  ingresoAntesRemype?: boolean;
  /** Agrario (Ley 31110): la gratificación ya está incluida en la remuneración diaria. */
  agrarioIncluidoEnRD?: boolean;
  fechaIngreso: string; // YYYY-MM-DD
  fechaCese?: string;
  sueldo: number;
  asignacionFamiliar: boolean;
  seguro: Seguro;
  /** Conceptos remunerativos fijos y regulares mensuales (ej. bono fijo mensual). */
  otrosFijos: number;
  /** Importes variables (comisiones, horas extras) de los 6 meses del semestre. */
  variables: number[];
  /** Días de faltas injustificadas o suspensión perfecta (no computables). */
  diasNoComputables: number;
}

export interface GratResult {
  semestre: { inicio: string; fin: string; label: string };
  basico: number;
  asignacion: number;
  otrosFijos: number;
  promedioVariable: number;
  mesesConVariable: number;
  variableEsRegular: boolean;
  remComputable: number;
  mesesComputables: number;
  diasDescontados: number;
  factorRegimen: number;
  gratificacion: number;
  bonificacion: number;
  tasaBonificacion: number;
  total: number;
  trunca: boolean;
  avisos: string[];
}

const round2 = (n: number) => Math.round(n * 100) / 100;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1));
};

export function semestreDe(periodo: Periodo, anio: number) {
  return periodo === "julio"
    ? { inicio: `${anio}-01-01`, fin: `${anio}-06-30`, label: `enero a junio ${anio}`, startMonth: 0 }
    : { inicio: `${anio}-07-01`, fin: `${anio}-12-31`, label: `julio a diciembre ${anio}`, startMonth: 6 };
}

/** Meses calendario completos dentro del semestre entre ingreso y cese (inclusive). */
export function mesesCompletos(periodo: Periodo, anio: number, ingreso: string, cese?: string) {
  const sem = semestreDe(periodo, anio);
  const ini = parse(ingreso);
  const fin = cese ? parse(cese) : parse(sem.fin);
  let count = 0;
  for (let i = 0; i < 6; i++) {
    const first = new Date(Date.UTC(anio, sem.startMonth + i, 1));
    const last = new Date(Date.UTC(anio, sem.startMonth + i + 1, 0));
    if (ini <= first && fin >= last) count++;
  }
  return count;
}

export function calcularGratificacion(input: GratInput): GratResult {
  const cfg = LEGAL_CONFIG;
  const avisos: string[] = [];
  const sem = semestreDe(input.periodo, input.anio);

  const basico = Math.max(0, input.sueldo);
  const asignacion = input.asignacionFamiliar ? round2(cfg.rmv * cfg.asignacionFamiliarRate) : 0;
  const otrosFijos = Math.max(0, input.otrosFijos);
  const vars = input.variables.slice(0, 6).map((v) => Math.max(0, v || 0));
  const mesesConVariable = vars.filter((v) => v > 0).length;
  const variableEsRegular = mesesConVariable >= cfg.mesesRegularidad;
  const promedioVariable = variableEsRegular ? round2(vars.reduce((a, b) => a + b, 0) / 6) : 0;
  if (mesesConVariable > 0 && !variableEsRegular)
    avisos.push(
      `Tus conceptos variables se pagaron en solo ${mesesConVariable} mes(es); se consideran regulares si se perciben al menos ${cfg.mesesRegularidad} meses del semestre, por eso no se incluyeron.`,
    );

  const remComputable = round2(basico + asignacion + otrosFijos + promedioVariable);

  const trunca = !!input.fechaCese && parse(input.fechaCese) < parse(sem.fin);
  let meses = mesesCompletos(input.periodo, input.anio, input.fechaIngreso, input.fechaCese);
  if (parse(input.fechaIngreso) > parse(sem.fin)) meses = 0;

  let factorRegimen: number = cfg.regimenFactor[input.regimen];
  const esMype = input.regimen === "micro" || input.regimen === "pequena";
  if (esMype && input.ingresoAntesRemype) {
    factorRegimen = 1;
    avisos.push("Ingresaste antes de la inscripción de la empresa en REMYPE: conservas los beneficios del régimen general.");
  } else if (input.regimen === "micro") {
    avisos.push("Los trabajadores de microempresas inscritas en REMYPE no tienen derecho legal a gratificaciones (TUO Ley MYPE). Tu empleador podría otorgarla voluntariamente o por convenio.");
  } else if (input.regimen === "pequena") {
    avisos.push("En la pequeña empresa inscrita en REMYPE la gratificación equivale a media remuneración por semestre completo.");
  }
  if (input.regimen === "agrario") {
    if (input.agrarioIncluidoEnRD) {
      factorRegimen = 0;
      avisos.push("En el régimen agrario (Ley 31110) la gratificación puede estar incluida en tu remuneración diaria (16.66%). Si es así, no se paga por separado en julio o diciembre para no duplicar el beneficio.");
    } else {
      avisos.push("Régimen agrario: se calcula según la Ley 27735 al no estar prorrateada en tu remuneración diaria. La bonificación extraordinaria depende del aporte a EsSalud agrario vigente; confírmalo con tu empleador.");
    }
  }
  if (input.regimen === "otro")
    avisos.push("Los regímenes especiales (construcción civil, hogar, minería, etc.) pueden tener reglas propias. Este cálculo usa la regla general como referencia.");

  if (trunca && meses >= 1) avisos.push("Como cesas antes del fin del semestre, te corresponde gratificación trunca por los meses completos laborados, pagada en tu liquidación.");
  if (meses === 0) avisos.push("No registras meses calendario completos computables en este semestre, por lo que no se genera gratificación.");

  const diasNoComputables = Math.max(0, Math.floor(input.diasNoComputables || 0));
  const base = (remComputable / 6) * meses;
  const descuento = Math.min(base, (remComputable / 180) * diasNoComputables);
  if (diasNoComputables > 0 && meses > 0)
    avisos.push(`Se descontaron ${diasNoComputables} día(s) no computables (faltas injustificadas o suspensión perfecta) a razón de 1/180 por día. Descansos médicos, licencias con goce, maternidad y vacaciones sí se computan.`);

  const gratificacion = round2(Math.max(0, base - descuento) * factorRegimen);
  const tasaBonificacion = cfg.bonificacion[input.seguro];
  const bonificacion = round2(gratificacion * tasaBonificacion);

  return {
    semestre: { inicio: sem.inicio, fin: sem.fin, label: sem.label },
    basico, asignacion, otrosFijos, promedioVariable, mesesConVariable, variableEsRegular,
    remComputable, mesesComputables: meses, diasDescontados: diasNoComputables, factorRegimen,
    gratificacion, bonificacion, tasaBonificacion, total: round2(gratificacion + bonificacion), trunca, avisos,
  };
}

export function validarInput(i: Partial<GratInput>): Record<string, string> {
  const e: Record<string, string> = {};
  if (!i.fechaIngreso) e["fechaIngreso"] = "Indica tu fecha de ingreso.";
  if (!i.sueldo || i.sueldo <= 0) e["sueldo"] = "Ingresa un sueldo mayor a S/ 0.";
  else if (i.sueldo > 500000) e["sueldo"] = "Revisa el monto ingresado.";
  if (i.fechaCese && i.fechaIngreso && i.fechaCese < i.fechaIngreso) e["fechaCese"] = "La fecha de cese no puede ser anterior al ingreso.";
  if ((i.diasNoComputables ?? 0) < 0 || (i.diasNoComputables ?? 0) > 184) e["dias"] = "Ingresa entre 0 y 184 días.";
  if (i.periodo && i.anio && i.fechaIngreso) {
    const fin = semestreDe(i.periodo, i.anio).fin;
    if (i.fechaIngreso > fin) e["fechaIngreso"] = "Tu ingreso es posterior al semestre seleccionado.";
  }
  return e;
}

export const soles = (n: number) =>
  "S/ " + n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
