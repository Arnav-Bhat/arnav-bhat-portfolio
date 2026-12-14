"use client";

import type { ComponentProps } from "react";
import Link from "next/link";

type PortfolioLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "onNavigate"
> & { href: string };

export function PortfolioLink({ href, ...props }: PortfolioLinkProps) {
  function navigate() {
    if (href.startsWith("#")) {
      // Next scrolls to the fragment. Move the keyboard reading position too.
      // A cached route can have another, hidden main element.
      const target = Array.from(
        document.querySelectorAll<HTMLElement>("main, main > section"),
      ).find((el) => el.id === href.slice(1) && el.getClientRects().length);
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    } else if (
      location.pathname === "/" &&
      location.hash &&
      href.startsWith("/projects/")
    ) {
      // A saved hash would return to the chapter start instead of the chosen project.
      window.history.replaceState(
        null,
        "",
        location.pathname + location.search,
      );
    }
  }
  return <Link {...props} href={href} onNavigate={navigate} />;
}
