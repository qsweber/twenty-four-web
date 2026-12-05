"use client";

import { ChangeEvent, KeyboardEvent, useMemo, useRef, useState } from "react";
import styled from "@emotion/styled";
import type { CSSObject } from "@emotion/react";
import { getSolutions } from "../../lib/solver";
import { Section } from "./Section";

const Inputs = styled.div(
  (): CSSObject => ({
    display: "flex",
    gap: 12,
    marginTop: 20,
  }),
);

const NumberInput = styled.input(
  (): CSSObject => ({
    width: 64,
    height: 64,
    fontSize: 32,
    fontWeight: 600,
    textAlign: "center",
    border: "1px solid #ddd",
    borderRadius: 4,
    fontFamily: "inherit",
    "&:focus": {
      outline: "none",
      borderColor: "#000",
    },
  }),
);

const Button = styled.button(
  (): CSSObject => ({
    padding: "0 20px",
    background: "none",
    border: "1px solid #ddd",
    borderRadius: 4,
    cursor: "pointer",
    fontSize: 16,
    fontWeight: 600,
    fontFamily: "inherit",
    "&:hover": {
      backgroundColor: "#f5f5f5",
    },
  }),
);

const SolutionList = styled.ul(
  (): CSSObject => ({
    listStyle: "none",
    padding: 0,
    margin: 0,
  }),
);

const Solution = styled.li(
  (): CSSObject => ({
    padding: "8px 0",
    fontSize: 20,
    fontFamily:
      'source-code-pro, Menlo, Monaco, Consolas, "Courier New", monospace',
    borderBottom: "1px solid #eee",
  }),
);

const Muted = styled.div(
  (): CSSObject => ({
    color: "#666",
  }),
);

const EMPTY = ["", "", "", ""];

export function Solver() {
  const [values, setValues] = useState<string[]>(EMPTY);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const solutions = useMemo(() => {
    const numbers = values.map((v) => parseInt(v, 10));
    return numbers.every((n) => !Number.isNaN(n))
      ? getSolutions(numbers)
      : null;
  }, [values]);

  const handleChange =
    (index: number) => (e: ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.replace(/\D/g, "").slice(0, 2);
      setValues((prev) => prev.map((v, i) => (i === index ? value : v)));
      // Single digits are by far the most common input, so move on as soon as
      // one is typed; a second digit can still be added before tabbing away.
      if (value.length === 2 || (value.length === 1 && value !== "1")) {
        inputs.current[index + 1]?.focus();
      }
    };

  const handleKeyDown =
    (index: number) => (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && values[index] === "" && index > 0) {
        inputs.current[index - 1]?.focus();
      }
    };

  const clear = () => {
    setValues(EMPTY);
    inputs.current[0]?.focus();
  };

  return (
    <div>
      <Inputs>
        {values.map((value, i) => (
          <NumberInput
            key={i}
            ref={(el) => {
              inputs.current[i] = el;
            }}
            inputMode="numeric"
            aria-label={`Number ${i + 1}`}
            value={value}
            onChange={handleChange(i)}
            onKeyDown={handleKeyDown(i)}
            onFocus={(e) => e.target.select()}
          />
        ))}
        <Button onClick={clear}>Clear</Button>
      </Inputs>
      {solutions && (
        <Section>
          {solutions.length === 0 ? (
            <Muted>No solutions.</Muted>
          ) : (
            <>
              <Muted>
                {solutions.length}{" "}
                {solutions.length === 1 ? "solution" : "solutions"}
              </Muted>
              <SolutionList>
                {solutions.map((s) => (
                  <Solution key={s}>{s}</Solution>
                ))}
              </SolutionList>
            </>
          )}
        </Section>
      )}
    </div>
  );
}
