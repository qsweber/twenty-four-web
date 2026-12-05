// Finds every way to combine four numbers with +, -, × and ÷ to make 24.
//
// Ported from the Python `get_solutions` that used to live in
// qsweber/twenty-four-api. It tries every ordering of the numbers, every
// choice of three operators, and each of the five ways to parenthesize four
// operands.

export const TARGET = 24;

type Operator = {
  symbol: string;
  apply: (x: number, y: number) => number | null;
};

const OPERATORS: Operator[] = [
  { symbol: "+", apply: (x, y) => x + y },
  { symbol: "−", apply: (x, y) => x - y },
  { symbol: "×", apply: (x, y) => x * y },
  // Division by zero has no result, so any expression containing it is
  // skipped. (The Python version returned 0 here, which could produce
  // bogus solutions such as "(4 × 6) + (1 ÷ 0)".)
  { symbol: "÷", apply: (x, y) => (y === 0 ? null : x / y) },
];

const EPSILON = 1e-6;

function permutations(numbers: number[]): number[][] {
  if (numbers.length <= 1) {
    return [numbers];
  }

  const result: number[][] = [];
  numbers.forEach((n, i) => {
    const rest = [...numbers.slice(0, i), ...numbers.slice(i + 1)];
    for (const perm of permutations(rest)) {
      result.push([n, ...perm]);
    }
  });

  return result;
}

function uniquePermutations(numbers: number[]): number[][] {
  const seen = new Set<string>();
  return permutations(numbers).filter((perm) => {
    const key = perm.join(",");
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

// A computed value paired with how it is written out. `value` is null once a
// division by zero has happened anywhere in the sub-expression.
type Expr = { value: number | null; text: string };

function num(n: number): Expr {
  return { value: n, text: String(n) };
}

function combine(left: Expr, op: Operator, right: Expr): Expr {
  const value =
    left.value === null || right.value === null
      ? null
      : op.apply(left.value, right.value);
  return { value, text: `(${left.text} ${op.symbol} ${right.text})` };
}

function stripOuterParens(text: string): string {
  return text.startsWith("(") && text.endsWith(")") ? text.slice(1, -1) : text;
}

export function getSolutions(numbers: number[]): string[] {
  if (numbers.length !== 4) {
    throw new Error("must contain exactly 4 numbers");
  }

  const solutions = new Set<string>();

  for (const [a, b, c, d] of uniquePermutations(numbers)) {
    const [A, B, C, D] = [a, b, c, d].map(num);

    for (const f1 of OPERATORS) {
      for (const f2 of OPERATORS) {
        for (const f3 of OPERATORS) {
          const candidates = [
            // ((a f1 b) f2 c) f3 d
            combine(combine(combine(A, f1, B), f2, C), f3, D),
            // (a f1 b) f2 (c f3 d)
            combine(combine(A, f1, B), f2, combine(C, f3, D)),
            // a f1 ((b f2 c) f3 d)
            combine(A, f1, combine(combine(B, f2, C), f3, D)),
            // (a f1 (b f2 c)) f3 d
            combine(combine(A, f1, combine(B, f2, C)), f3, D),
            // a f1 (b f2 (c f3 d))
            combine(A, f1, combine(B, f2, combine(C, f3, D))),
          ];

          for (const { value, text } of candidates) {
            if (value !== null && Math.abs(value - TARGET) < EPSILON) {
              solutions.add(stripOuterParens(text));
            }
          }
        }
      }
    }
  }

  return Array.from(solutions);
}
