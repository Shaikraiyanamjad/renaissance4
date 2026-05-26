import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { CinematicImage } from "../components/CinematicImage";
import { LuxuryButton } from "../components/LuxuryButton";
import { RevealText } from "../components/RevealText";
import { SectionHeading } from "../components/SectionHeading";
import { useRouter } from "../lib/router";

const DISCIPLINES = [
  {
    id: "meetings",
    number: "01",
    label: "Meetings & Conferences",
    tag: "Ideation & Design",
    image: "/images/event-corporate-gala.jpg",
    description:
      "Strategic meeting planning and conference design that seamlessly integrate business initiatives with unforgettable experiences for your guests.",
    services: [
      "Annual Meetings",
      "Conference Design",
      "Program Management",
      "Speaker Coordination",
    ],
  },
  {
    id: "sponsorship",
    number: "02",
    label: "Sponsorship & Sales",
    tag: "Revenue Generation",
    image: "/images/event-corporate-bar.jpg",
    description:
      "Expert sponsorship sales and show management to maximize your event's revenue while creating meaningful brand partnerships.",
    services: [
      "Exhibit Sales",
      "Show Management",
      "Sponsor Activation",
      "Partnership Development",
    ],
  },
  {
    id: "fundraising",
    number: "03",
    label: "Fundraising & Development",
    tag: "Mission-Driven Events",
    image: "/images/luxury-celebration.jpg",
    description:
      "Transformative fundraising events and donor development programs that elevate your mission and build lasting supporter relationships.",
    services: [
      "Donor Events",
      "Fundraising Galas",
      "Media Relations",
      "Donor Development",
    ],
  },
  {
    id: "consulting",
    number: "04",
    label: "Hospitality & Consulting",
    tag: "Strategic Expertise",
    image: "/images/destination-event.jpg",
    description:
      "Comprehensive hospitality consulting and venue selection services to ensure every detail aligns with your event strategy and brand positioning.",
    services: [
      "Site Selection",
      "Venue Negotiation",
      "Logistics Planning",
      "Brand Consulting",
    ],
  },
];

export default function Home() {
  const { navigate } = useRouter();
  const [active, setActive] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const activeDiscipline = DISCIPLINES.find((d) => d.id === active);

  return (
    <main className="bg-white">
      {/* INTERACTIVE NAVIGATION HERO */}
      <section
        ref={heroRef}
        className="relative min-h-screen w-full bg-[#06369c] text-white overflow-hidden grain"
      >
        {/* Ambient background image that morphs based on active item */}
        <AnimatePresence mode="wait">
          {activeDiscipline && (
            <motion.div
              key={activeDiscipline.id}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 0.35, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <img
                src={activeDiscipline.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#06369c]/70 via-[#06369c]/40 to-[#041f5c]/85" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 container-luxury pt-40 md:pt-48 pb-24 min-h-screen flex flex-col"
        >
          {/* Top meta */}
          <div className="flex items-start justify-between mb-20 md:mb-28">
            <RevealText
              as="p"
              className="text-[10px] uppercase tracking-[0.5em] text-white/60 max-w-[200px]"
            >
              Est. MMXII — A House of Singular Gatherings
            </RevealText>
            <div className="hidden md:flex flex-col items-end gap-1 text-[10px] uppercase tracking-[0.4em] text-white/50">
              <span>New York </span>
              
            </div>
          </div>

          {/* Main interactive list */}
          <div className="flex-1 w-full">
            <ul
              className="space-y-4 md:space-y-6"
              onMouseLeave={() => setActive(null)}
            >
              {DISCIPLINES.map((d, i) => {
                const isActive = active === d.id;
                const isDimmed = active !== null && !isActive;
                return (
                  <motion.li
                    key={d.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1.1,
                      delay: 0.4 + i * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    <div className="flex items-start gap-8 lg:gap-16 group">
                      {/* Label Button */}
                      <button
                        onMouseEnter={() => setActive(d.id)}
                        onFocus={() => setActive(d.id)}
                        onClick={() => navigate("/services")}
                        className="flex-1 relative flex items-baseline gap-6 text-left py-3 md:py-4"
                      >
                        <span
                          className={`font-mono text-[11px] tracking-widest transition-all duration-700 flex-shrink-0 ${
                            isActive ? "text-white" : "text-white/40"
                          }`}
                        >
                          {d.number}
                        </span>
                        <span
                          className={`font-display leading-[0.95] tracking-[-0.02em] text-[clamp(2rem,5vw,5rem)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isActive
                              ? "text-white translate-x-3"
                              : isDimmed
                                ? "text-white/25"
                                : "text-white/85"
                          }`}
                        >
                          {d.label}
                        </span>
                        <span
                          className={`hidden md:inline-block ml-auto self-center text-[10px] uppercase tracking-[0.32em] transition-all duration-700 flex-shrink-0 ${
                            isActive
                              ? "text-white opacity-100 translate-x-0"
                              : "text-white/40 opacity-0 -translate-x-4"
                          }`}
                        >
                          {d.tag} ↗
                        </span>
                      </button>

                      {/* Adjacent Image */}
                      <AnimatePresence mode="wait">
                        {isActive && (
                          <motion.div
                            key={d.id}
                            initial={{ opacity: 0, scale: 0.95, x: -20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95, x: -20 }}
                            transition={{
                              duration: 0.6,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="hidden lg:block flex-shrink-0"
                          >
                            <div className="relative aspect-[4/5] w-[240px] overflow-hidden">
                              <motion.img
                                src={d.image}
                                alt={d.label}
                                initial={{ scale: 1.15 }}
                                animate={{ scale: 1 }}
                                transition={{
                                  duration: 1.6,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="absolute inset-0 h-full w-full object-cover"
                              />
                              <div className="absolute inset-0 bg-[#06369c]/15" />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Bottom marquee */}
          <div className="mt-20 flex items-end justify-between gap-10 text-[10px] uppercase tracking-[0.4em] text-white/40">
            <span>Scroll — Discover the Atelier</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden md:block"
            >
              ↓
            </motion.span>
            <span className="hidden md:inline">© MMXXVI</span>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="relative py-32 md:py-48 bg-white">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <CinematicImage
              src="/images/about-craft.jpg"
              alt="The Renaissance Atelier"
              className="aspect-[3/4] w-full"
            />
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <SectionHeading
              eyebrow="The Atelier"
              title={
                <>
                  We do not produce
                  <br />
                  <em className="font-light italic text-[#06369c]">events.</em>
                  <br />
                  We compose
                  <br />
                  <em className="font-light italic">irreplaceable nights.</em>
                </>
              }
            />
            <RevealText
              as="p"
              delay={0.2}
              className="mt-12 max-w-[560px] text-[#0a0a0f]/70 text-[17px] leading-[1.7]"
            >
              Renaissance is a privately held atelier of producers, designers
              and architects of experience. We are commissioned by families,
              founders and houses who require a single thing — work that cannot
              be repeated, even by us.
            </RevealText>
            <div className="mt-14 grid grid-cols-3 gap-10 max-w-[560px]">
              {[
                { n: "14", l: "Years" },
                { n: "37", l: "Countries" },
                { n: "412", l: "Productions" },
              ].map((s, i) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="font-display text-[48px] leading-none text-[#06369c]">
                    {s.n}
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.32em] text-[#0a0a0f]/50">
                    {s.l}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-14">
              <LuxuryButton variant="light" onClick={() => navigate("/about")}>
                Read the Philosophy
              </LuxuryButton>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED EXPERIENCES — full-bleed cinematic */}
      <section className="relative bg-[#0a0a0f] text-white py-32 md:py-48 overflow-hidden">
        <div className="container-luxury mb-20 md:mb-28 flex items-end justify-between gap-10">
          <SectionHeading
            eyebrow="Featured Experiences"
            invert
            title={
              <>
                Selected
                <br />
                <em className="font-light italic text-white/70">
                  commissions.
                </em>
              </>
            }
          />
          <p className="hidden md:block max-w-xs text-white/50 text-[14px] leading-relaxed">
            A glimpse into recent productions — by invitation only, presented
            here in confidence.
          </p>
        </div>

        <div className="space-y-32 md:space-y-48">
          {[
            {
              year: "2026",
              title: "A Verizon Brand Theatre",
              place: "Manhattan, NY",
              copy: "A 1,200-guest brand theatre produced inside a private ballroom — bespoke ice sculpture, immersive projection, choreographed service.",
              img: "/images/event-corporate-bar.jpg",
            },
            {
              year: "2025",
              title: "Tented Garden Reception",
              place: "Hamptons, NY",
              copy: "An afternoon of refined hospitality beneath a private pavilion — orchard florals, white linen, the quietest kind of opulence.",
              img: "/images/event-tent-outdoor.jpg",
            },
            {
              year: "2025",
              title: "Hotel Patron Reception",
              place: "Beverly Hills, CA",
              copy: "A patron's dessert service curated in marble and silver — a single course conceived as the evening's quiet centerpiece.",
              img: "/images/event-catering-dessert.jpg",
            },
          ].map((p, i) => {
            const reverse = i % 2 === 1;
            return (
              <div
                key={p.title}
                className={`container-luxury grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                  reverse ? "lg:[direction:rtl]" : ""
                }`}
              >
                <div className="lg:col-span-7 lg:[direction:ltr]">
                  <CinematicImage
                    src={p.img}
                    alt={p.title}
                    overlay={0.15}
                    className="aspect-[16/10] w-full"
                  />
                </div>
                <div className="lg:col-span-5 lg:[direction:ltr]">
                  <div className="flex items-center gap-4 mb-6 text-[10px] uppercase tracking-[0.4em] text-white/50">
                    <span>{p.year}</span>
                    <span className="h-px w-8 bg-white/30" />
                    <span>{p.place}</span>
                  </div>
                  <RevealText
                    as="h3"
                    className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] mb-6"
                    splitWords
                  >
                    {p.title}
                  </RevealText>
                  <p className="text-white/65 text-[16px] leading-[1.75] max-w-[460px]">
                    {p.copy}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="container-luxury mt-32 flex justify-center">
          <LuxuryButton variant="dark" onClick={() => navigate("/gallery")}>
            View the Gallery
          </LuxuryButton>
        </div>
      </section>

      {/* SIGNATURE SERVICES */}
      <section className="py-32 md:py-48 bg-[#f5f3ee]">
        <div className="container-luxury">
          <div className="flex items-end justify-between flex-wrap gap-10 mb-20">
            <SectionHeading
              eyebrow="Signature Services"
              title={
                <>
                  The full
                  <br />
                  <em className="font-light italic text-[#06369c]">
                    capability.
                  </em>
                </>
              }
            />
            <p className="max-w-sm text-[#0a0a0f]/60 text-[15px] leading-relaxed">
              Each engagement is led end-to-end by a single creative director —
              supported by an internal house of specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[#0a0a0f]/15">
            {[
              {
                n: "01",
                t: "Creative Direction",
                d: "A singular vision authored for the occasion alone.",
              },
              {
                n: "02",
                t: "Production & Logistics",
                d: "Embassy-grade planning across borders and time zones.",
              },
              {
                n: "03",
                t: "Floral & Set Design",
                d: "Architectural installations, custom-built for the night.",
              },
              {
                n: "04",
                t: "Guest Experience",
                d: "Travel, residence and service curated to the individual.",
              },
              {
                n: "05",
                t: "Culinary Curation",
                d: "Menus authored with three-star chefs and patrons in mind.",
              },
              {
                n: "06",
                t: "Entertainment",
                d: "Private performances by artists rarely seen in public.",
              },
              {
                n: "07",
                t: "Couture Stationery",
                d: "Letterpress, foil and bespoke calligraphy commissions.",
              },
              {
                n: "08",
                t: "Confidential Security",
                d: "Discreet, intelligence-led protection at every hour.",
              },
            ].map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.9,
                  delay: (i % 4) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative p-8 md:p-10 border-b border-r border-[#0a0a0f]/15 last:border-r-0 [&:nth-child(4n)]:border-r-0 hover:bg-white transition-colors duration-700"
              >
                <span className="font-mono text-[11px] tracking-widest text-[#06369c]">
                  {s.n}
                </span>
                <h3 className="mt-8 font-display text-[26px] leading-[1.1] text-[#0a0a0f]">
                  {s.t}
                </h3>
                <p className="mt-4 text-[14px] text-[#0a0a0f]/60 leading-[1.7]">
                  {s.d}
                </p>
                <span className="absolute bottom-6 right-6 text-[#06369c] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700">
                  ↗
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-20 md:py-20 bg-white">
        <div className="container-luxury">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-20">
            <SectionHeading
              eyebrow="The Gallery"
              title={
                <>
                  Image, in
                  <br />
                  <em className="font-light italic text-[#06369c]">passing.</em>
                </>
              }
            />
          </div>

          <div className="grid grid-cols-12 gap-3 md:gap-5">
            <CinematicImage
              src="/images/event-corporate-bar.jpg"
              alt=""
              className="col-span-12 md:col-span-7 aspect-[16/11]"
            />
            <CinematicImage
              src="/images/event-tent-outdoor.jpg"
              alt=""
              className="col-span-6 md:col-span-5 aspect-[4/5]"
            />
            <CinematicImage
              src="/images/event-corporate-gala.jpg"
              alt=""
              className="col-span-6 md:col-span-5 aspect-[4/5]"
            />
            <CinematicImage
              src="/images/luxury-celebration.jpg"
              alt=""
              className="col-span-12 md:col-span-7 aspect-[16/11]"
            />
            <CinematicImage
              src="/images/destination-event.jpg"
              alt=""
              className="col-span-12 md:col-span-8 aspect-[16/9]"
            />
            <CinematicImage
              src="/images/event-catering-dessert.jpg"
              alt=""
              className="col-span-12 md:col-span-4 aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      {/* CLIENT EXPERIENCE / TESTIMONIAL */}

      {/* PROCESS TIMELINE */}
      <section className="py-32 md:py-48 bg-white">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="The Method"
            title={
              <>
                Five movements,
                <br />
                <em className="font-light italic text-[#06369c]">
                  one composition.
                </em>
              </>
            }
          />

          <div className="mt-24 grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-6">
            {[
              {
                n: "I",
                t: "Audience",
                d: "A private introduction with the principal.",
              },
              {
                n: "II",
                t: "Atelier",
                d: "Concept, mood and architecture authored in studio.",
              },
              {
                n: "III",
                t: "Construction",
                d: "Production engineered with precision and confidence.",
              },
              {
                n: "IV",
                t: "Performance",
                d: "The evening — delivered, attended, unforgettable.",
              },
              {
                n: "V",
                t: "Legacy",
                d: "Archival film, print and recollection prepared.",
              },
            ].map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 1,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pt-8 border-t border-[#0a0a0f]/15"
              >
                <span className="font-display text-[#06369c] text-[40px] leading-none italic">
                  {s.n}
                </span>
                <h3 className="mt-6 font-display text-[24px] leading-[1.15] text-[#0a0a0f]">
                  {s.t}
                </h3>
                <p className="mt-3 text-[14px] text-[#0a0a0f]/60 leading-[1.7]">
                  {s.d}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 md:py-48 bg-[#0a0a0f] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
            src="/images/event-corporate-gala.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/85 via-[#0a0a0f]/60 to-[#0a0a0f]/95" />
        </div>
        <div className="container-luxury relative z-10 text-center">
          <RevealText
            as="p"
            className="text-[11px] uppercase tracking-[0.4em] text-white/60 mb-10"
          >
            — Commissions
          </RevealText>
          <h2 className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.95] tracking-[-0.03em] max-w-6xl mx-auto">
            Begin a quiet
            <br />
            <em className="font-light italic text-white/80">conversation.</em>
          </h2>
          <p className="mt-12 max-w-xl mx-auto text-white/65 text-[16px] leading-[1.8]">
            Engagements begin with a private introduction. We accept a limited
            number of commissions each season to preserve the integrity of our
            work.
          </p>
          <div className="mt-14">
            <LuxuryButton variant="dark" onClick={() => navigate("/contact")}>
              Request an Audience
            </LuxuryButton>
          </div>
        </div>
      </section>
    </main>
  );
}
