import { motion } from "framer-motion";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface LuxuryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "light" | "dark" | "ghost";
}

export function LuxuryButton({
  children,
  variant = "dark",
  className = "",
  ...rest
}: LuxuryButtonProps) {
  const styles = {
    dark: "text-white border-white/30 hover:border-white",
    light: "text-[#06369c] border-[#06369c]/30 hover:border-[#06369c]",
    ghost: "text-current border-current/20 hover:border-current",
  }[variant];

  return (
    <motion.button
      whileHover="hover"
      initial="rest"
      animate="rest"
      className={`group relative inline-flex items-center gap-6 border px-10 py-5 text-[11px] uppercase tracking-[0.32em] transition-colors duration-700 ${styles} ${className}`}
      {...(rest as any)}
    >
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 flex w-10 overflow-hidden">
        <motion.span
          variants={{
            rest: { x: 0 },
            hover: { x: 4 },
          }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          →
        </motion.span>
      </span>
    </motion.button>
  );
}
