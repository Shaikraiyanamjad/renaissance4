import { motion } from "framer-motion";
import { useState } from "react";
import { LuxuryButton } from "../components/LuxuryButton";
import { RevealText } from "../components/RevealText";
import { useRouter } from "../lib/router";

const ITEMS = [
  {
    src: "/images/event-corporate-bar.jpg",
    title: "Verizon Brand Theatre",
    place: "Manhattan",
    year: "2026",
    span: "col-span-12 md:col-span-8 aspect-[16/10]",
  },
  {
    src: "/images/luxury-wedding.jpg",
    title: "Mediterranean Wedding",
    place: "Capri",
    year: "2025",
    span: "col-span-12 md:col-span-4 aspect-[4/5]",
  },
  {
    src: "/images/event-tent-outdoor.jpg",
    title: "Garden Reception",
    place: "Hamptons",
    year: "2025",
    span: "col-span-6 md:col-span-4 aspect-[4/5]",
  },
  {
    src: "/images/event-corporate-gala.jpg",
    title: "Annual Gala",
    place: "Los Angeles",
    year: "2025",
    span: "col-span-6 md:col-span-4 aspect-[4/5]",
  },
  {
    src: "/images/luxury-celebration.jpg",
    title: "Rooftop Anniversary",
    place: "Dubai",
    year: "2024",
    span: "col-span-12 md:col-span-4 aspect-[4/5]",
  },
  {
    src: "/images/destination-event.jpg",
    title: "Cliff-side Dinner",
    place: "Amalfi",
    year: "2024",
    span: "col-span-12 md:col-span-7 aspect-[16/10]",
  },
  {
    src: "/images/event-catering-dessert.jpg",
    title: "Patron Reception",
    place: "Beverly Hills",
    year: "2024",
    span: "col-span-12 md:col-span-5 aspect-[5/6]",
  },
  {
    src: "/images/hero-ballroom.jpg",
    title: "Hôtel Particulier",
    place: "Paris",
    year: "2024",
    span: "col-span-12 md:col-span-8 aspect-[16/10]",
  },
  {
    src: "/images/about-craft.jpg",
    title: "In the Atelier",
    place: "New York",
    year: "2024",
    span: "col-span-12 md:col-span-4 aspect-[4/5]",
  },
];

const FILTERS = ["All", "Meetings", "Sponsorship", "Fundraising", "Consulting"];

export default function Gallery() {
  const { navigate } = useRouter();
  const [filter, setFilter] = useState("All");

  return (
    <main className="bg-white">
      {/* HEADER */}
      <section className="pt-44 md:pt-56 pb-16 bg-white">
        <div className="container-luxury">
          <RevealText
            as="p"
            className="text-[11px] uppercase tracking-[0.4em] text-[#06369c] mb-10"
          >
            — Gallery · Our Work
          </RevealText>
          <h1 className="font-display text-[clamp(3rem,10vw,10rem)] leading-[0.9] tracking-[-0.03em]">
            Events that
            <br />
            <em className="font-light italic text-[#06369c]">moved people.</em>
          </h1>

          <div className="mt-16 flex flex-wrap items-center gap-8 border-t border-[#0a0a0f]/15 pt-8">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative text-[11px] uppercase tracking-[0.32em] py-1 transition-colors duration-500 ${
                  filter === f
                    ? "text-[#06369c]"
                    : "text-[#0a0a0f]/50 hover:text-[#0a0a0f]"
                }`}
              >
                {f}
                {filter === f && (
                  <motion.span
                    layoutId="gallery-underline"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-[#06369c]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MASONRY GRID */}
      <section className="pb-32 md:pb-48 bg-white">
        <div className="container-luxury">
          <div className="grid grid-cols-12 gap-3 md:gap-5">
            {ITEMS.map((it, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 1.1,
                  delay: (i % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative overflow-hidden ${it.span}`}
              >
                <motion.img
                  src={it.src}
                  alt={it.title}
                  loading="lazy"
                  decoding="async"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/85 via-[#0a0a0f]/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-white/70 mb-3">
                    <span>{it.year}</span>
                    <span className="h-px w-6 bg-white/40" />
                    <span>{it.place}</span>
                  </div>
                  <h3 className="font-display text-[24px] md:text-[30px] leading-[1.1]">
                    {it.title}
                  </h3>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 md:py-40 bg-[#0a0a0f] text-white text-center">
        <div className="container-luxury">
          <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95]">
            A private archive
            <br />
            <em className="font-light italic text-white/70">
              opens by invitation.
            </em>
          </h2>
          <div className="mt-14">
            <LuxuryButton variant="dark" onClick={() => navigate("/contact")}>
              Request Access
            </LuxuryButton>
          </div>
        </div>
      </section>
    </main>
  );
}
