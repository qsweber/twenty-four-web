import { describe, expect, it } from "vitest";
import { getSolutions } from "./solver";

describe("getSolutions", () => {
  it("finds the single solution for 8 3 8 3", () => {
    expect(getSolutions([8, 3, 8, 3])).toEqual(["8 ÷ (3 − (8 ÷ 3))"]);
  });

  it("returns an empty list when there is no solution", () => {
    expect(getSolutions([1, 1, 1, 1])).toEqual([]);
  });

  it("finds solutions that use every parenthesization", () => {
    const solutions = getSolutions([1, 2, 3, 4]);
    expect(solutions).toContain("((1 + 2) + 3) × 4");
    expect(solutions).toContain("(1 + 3) × (2 + 4)");
    expect(solutions).toContain("1 × (2 × (3 × 4))");
  });

  it("does not return duplicates when numbers repeat", () => {
    const solutions = getSolutions([6, 6, 6, 6]);
    expect(new Set(solutions).size).toBe(solutions.length);
    expect(solutions).toContain("((6 + 6) + 6) + 6");
  });

  it("does not treat division by zero as zero", () => {
    // The old API returned 0 for x ÷ 0, which made "(4 × 6) + (1 ÷ 0)" a
    // "solution".
    expect(getSolutions([4, 6, 1, 0])).not.toContain("(4 × 6) + (1 ÷ 0)");
  });

  it("rejects anything other than four numbers", () => {
    expect(() => getSolutions([1, 2, 3])).toThrow();
  });
});
