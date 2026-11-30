import { describe, expect, it } from "vitest";
import { simularFactoring } from "./factoring";

describe("Official factoring simulation", () => {
  it("compounds at the official monthly rate for the selected period", () => {
    expect(simularFactoring(1000, 1, "PEN")?.ganancia).toBeCloseTo(16.7, 2);
    expect(simularFactoring(1000, 12, "PEN")?.ganancia).toBeCloseTo(219.8709, 3);
  });
  it("accepts investments from S/ 100", () => {
    expect(simularFactoring(99, 12, "PEN")).toBeNull();
    expect(simularFactoring(100, 12, "PEN")?.total).toBeGreaterThan(100);
  });
  it("accepts dollar investments from $25 without converting the entered amount", () => {
    expect(simularFactoring(24, 1, "USD")).toBeNull();
    expect(simularFactoring(25, 1, "USD")?.total).toBeCloseTo(25.4175, 4);
  });
  it("rejects unsupported periods and invalid amounts", () => {
    expect(simularFactoring(1000, 6, "PEN")).toBeNull();
    expect(simularFactoring(NaN, 12, "PEN")).toBeNull();
    expect(simularFactoring(1000001, 12, "PEN")).toBeNull();
  });
});