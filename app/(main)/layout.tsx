"use client";

import { ReactNode } from "react";
import styled from "@emotion/styled";
import { NavBar } from "../components/NavBar";

const Container = styled.div(() => ({
  maxWidth: 1000,
  margin: "0 auto",
  padding: "0 16px",
  fontFamily: "Work Sans",
}));

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <Container>
      <NavBar />
      {children}
    </Container>
  );
}
