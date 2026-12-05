"use client";

import { Section } from "../components/Section";
import { Solver } from "../components/Solver";

export default function Home() {
  return (
    <div>
      <Section>
        Enter four numbers to see every way to combine them with +, −, × and ÷
        to make 24.
      </Section>
      <Solver />
    </div>
  );
}
