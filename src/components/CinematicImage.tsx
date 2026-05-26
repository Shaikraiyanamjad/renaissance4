import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface CinematicImageProps {
  src: string;
  alt: string;
  className?: string;
  parallax?: boolean;
  overlay?: number;
  priority?: boolean;
}

export function CinematicImage({
  src,
  alt,
  className = "",
  parallax = true,
  overlay = 0,
  priority = false,
}: CinematicImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={parallax ? { y, scale } : undefined}
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
      {overlay > 0 && (
        <div
          className="absolute inset-0 bg-black pointer-events-none"
          style={{ opacity: overlay }}
        />
      )}
    </div>
  );
}
