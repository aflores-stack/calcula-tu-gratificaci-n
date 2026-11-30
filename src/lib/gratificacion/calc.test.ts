import { describe, expect, it } from "vitest";
import { calcularGratificacion, type GratInput } from "./calc";

const base: GratInput = {
  periodo: "julio", anio: 2026, regimen: "general", fechaIngreso: "2024-01-01", sueldo: 1500,
  asignacionFamiliar: false, seguro: "essalud", otrosFijos: 0, variables: [0, 0, 0, 0, 0, 0], diasNoComputables: 0,
};

describe("gratificación", () => {
  it("semestre completo régimen general + 9% EsSalud", () => {
    const r = calcularGratificacion(base);
    expect(r.gratificacion).toBe(1500);
    expect(r.bonificacion).toBe(135);
  });
  it("EPS aplica 6.75%", () => {
    expect(calcularGratificacion({ ...base, seguro: "eps" }).bonificacion).toBe(101.25);
  });
  it("asignación familiar suma 10% RMV (S/ 123 con RMV de S/ 1,230)", () => {
    const r = calcularGratificacion({ ...base, sueldo: 2500, asignacionFamiliar: true });
    expect(r.asignacion).toBe(123);
    expect(r.gratificacion).toBe(2623);
  });
  it("ingreso a mitad de mes no cuenta ese mes", () => {
    const r = calcularGratificacion({ ...base, sueldo: 3000, fechaIngreso: "2026-03-15" });
    expect(r.mesesComputables).toBe(3);
    expect(r.gratificacion).toBe(1500);
  });
  it("pequeña empresa = 50%, microempresa = 0", () => {
    expect(calcularGratificacion({ ...base, regimen: "pequena" }).gratificacion).toBe(750);
    expect(calcularGratificacion({ ...base, regimen: "micro" }).gratificacion).toBe(0);
  });
  it("variables solo si son regulares (3+ meses)", () => {
    expect(calcularGratificacion({ ...base, variables: [600, 600, 600, 0, 0, 0] }).promedioVariable).toBe(300);
    expect(calcularGratificacion({ ...base, variables: [600, 600, 0, 0, 0, 0] }).promedioVariable).toBe(0);
  });
  it("trunca por cese", () => {
    const r = calcularGratificacion({ ...base, fechaCese: "2026-04-10" });
    expect(r.mesesComputables).toBe(3);
    expect(r.trunca).toBe(true);
  });
  it("compara ambos regímenes con sueldo de 2500 y asignación de 123", () => {
    const input = { ...base, sueldo: 2500, asignacionFamiliar: true };
    const general = calcularGratificacion(input);
    const pequena = calcularGratificacion({ ...input, regimen: "pequena" });
    expect(general.asignacion).toBe(123);
    expect(general.total).toBe(2859.07);
    expect(pequena.gratificacion).toBe(1311.5);
    expect(pequena.bonificacion).toBe(118.04);
    expect(pequena.total).toBe(1429.54);
  });
  it("compara ambos regímenes con EPS y tres meses completos por ingreso", () => {
    const input: GratInput = { ...base, sueldo: 3000, seguro: "eps", fechaIngreso: "2026-03-15" };
    const general = calcularGratificacion(input);
    const pequena = calcularGratificacion({ ...input, regimen: "pequena" });
    expect(general.mesesComputables).toBe(3);
    expect(general.total).toBe(1601.25);
    expect(pequena.mesesComputables).toBe(3);
    expect(pequena.total).toBe(800.63);
  });
});
