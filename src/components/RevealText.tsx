import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface RevealTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div" | "blockquote";
  splitWords?: boolean;
}

const wordVariants: Variants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: 0,
    transition: {
      duration: 1.1,
      delay: i * 0.06,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function RevealText({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  splitWords = false,
}: RevealTextProps) {
  if (splitWords && typeof children === "string") {
    const words = children.split(" ");
    return (
      <Tag className={className}>
        {words.map((w, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden align-bottom"
            style={{ marginRight: "0.25em" }}
          >
            <motion.span
              className="inline-block"
              custom={i + delay * 10}
              variants={wordVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </Tag>
    );
  }

  const MotionTag = motion[Tag as "div"] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      custom={delay}
      variants={fadeVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </MotionTag>
  );
}
