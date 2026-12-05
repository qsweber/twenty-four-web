"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styled from "@emotion/styled";
import type { CSSObject } from "@emotion/react";

const NavBarWrapper = styled.div(
  (): CSSObject => ({
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 0",
    position: "relative",
  }),
);

const Title = styled(Link)(
  (): CSSObject => ({
    color: "inherit",
    textDecoration: "none",
    textAlign: "left",
    fontWeight: "600",
    fontSize: 36,
  }),
);

const HamburgerButton = styled.button(
  (): CSSObject => ({
    margin: "auto 0",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 28,
    padding: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }),
);

const Menu = styled.nav<{ $isOpen: boolean }>(
  ({ $isOpen }): CSSObject => ({
    position: "absolute",
    top: "100%",
    right: 0,
    backgroundColor: "white",
    border: "1px solid #ddd",
    borderRadius: "4px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    minWidth: "200px",
    display: $isOpen ? "flex" : "none",
    flexDirection: "column",
    padding: "8px 0",
    zIndex: 1000,
  }),
);

const MenuItem = styled(Link, {
  shouldForwardProp: (prop) => prop !== "$isActive",
})<{ $isActive: boolean }>(
  ({ $isActive }): CSSObject => ({
    padding: "12px 20px",
    textDecoration: "none",
    color: "inherit",
    fontWeight: $isActive ? "700" : "600",
    cursor: "pointer",
    backgroundColor: $isActive ? "#f5f5f5" : "transparent",
    "&:hover": {
      backgroundColor: "#f5f5f5",
    },
  }),
);

export function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const rawPathname = usePathname();
  // Normalized so active-link styling is correct whether or not the current
  // URL has a trailing slash. Next's static generation always treats paths
  // as canonical with a trailing slash (per trailingSlash: true), but a
  // visitor can land on the bare path (no redirect enforces the canonical
  // form), and usePathname() then reflects whatever's actually in the
  // address bar - without normalizing, that mismatch between the
  // server-rendered class and the client-computed one is a real hydration
  // error, not just a test artifact.
  const pathname =
    rawPathname && rawPathname !== "/" && rawPathname.endsWith("/")
      ? rawPathname.slice(0, -1)
      : rawPathname;
  const handleMenuItemClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <NavBarWrapper>
      <Title href="/">Twenty Four</Title>
      <HamburgerButton
        aria-label="Menu"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        ☰
      </HamburgerButton>
      <Menu $isOpen={isMenuOpen}>
        <MenuItem
          href="/"
          $isActive={pathname === "/"}
          onClick={handleMenuItemClick}
        >
          Home
        </MenuItem>
        <MenuItem
          href="/about"
          $isActive={pathname === "/about"}
          onClick={handleMenuItemClick}
        >
          How to play
        </MenuItem>
      </Menu>
    </NavBarWrapper>
  );
}
