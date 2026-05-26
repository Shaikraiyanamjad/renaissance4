import type { ReactNode } from "react";
import { RevealText } from "./RevealText";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  align?: "left" | "center";
  invert?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  invert = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "text-center mx-auto" : ""} ${className}`}
    >
      {eyebrow && (
        <RevealText
          as="p"
          className={`mb-8 text-[11px] uppercase tracking-[0.4em] ${
            invert ? "text-white/60" : "text-[#06369c]"
          }`}
        >
          <span className="inline-block">
            <span className="mr-3 inline-block h-px w-8 align-middle bg-current opacity-60" />
            {eyebrow}
          </span>
        </RevealText>
      )}
      <h2
        className={`font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.02em] ${
          invert ? "text-white" : "text-[#0a0a0f]"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
