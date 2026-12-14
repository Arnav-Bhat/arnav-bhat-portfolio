"use client";
import { PortfolioLink } from "@/components/navigation/PortfolioLink";

import React, { useRef } from "react";

import { useExperiencePreferences } from "@/hooks/useExperiencePreferences";

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
}

type AnchorProps = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type ButtonProps = BaseProps & {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: () => void;
};

export type MagneticActionProps = AnchorProps | ButtonProps;

const VARIANT_CLASSES: Record<NonNullable<BaseProps["variant"]>, string> = {
  primary:
    "bg-[#67E8F9] text-[#05070B] font-semibold hover:bg-[#22D3EE] shadow-[0_0_24px_rgba(103,232,249,0.22)]",
  secondary:
    "border border-[#263449] bg-[#0B1220]/90 text-[#F8FAFC] hover:border-[#67E8F9]/60 hover:bg-[#101A2B]",
  ghost:
    "border border-transparent text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#263449]",
};

export function MagneticAction(props: MagneticActionProps) {
  const { prefersReducedMotion } = useExperiencePreferences();
  const ref = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm transition-[background-color,border-color,color,transform] duration-200 min-h-[44px] ${VARIANT_CLASSES[props.variant ?? "primary"]} ${props.className ?? ""}`;

  if (props.href !== undefined) {
    if (props.external) {
      return (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={props.onClick}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {props.children}
        </a>
      );
    }
    return (
      <PortfolioLink
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={props.href}
        className={classes}
        onClick={props.onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {props.children}
      </PortfolioLink>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={props.type ?? "button"}
      className={classes}
      onClick={props.onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {props.children}
    </button>
  );
}
