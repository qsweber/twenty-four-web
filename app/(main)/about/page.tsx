"use client";

import { Section } from "../../components/Section";

export default function About() {
  return (
    <div>
      <h1>How to play</h1>
      <Section>
        Deal four cards (or pick any four numbers). Using each number exactly
        once, and any combination of addition, subtraction, multiplication and
        division, try to make 24.
      </Section>
      <Section>
        For example, 8, 3, 8 and 3 can be solved as 8 ÷ (3 − (8 ÷ 3)).
      </Section>
      <Section>
        Stuck? Enter the numbers on the home page to see every solution.
      </Section>
    </div>
  );
}
