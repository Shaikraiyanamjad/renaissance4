import { useRouter, type Route } from "../lib/router";
import { RevealText } from "./RevealText";

const COLS: { title: string; items: { label: string; to: Route }[] }[] = [
  {
    title: "Navigate",
    items: [
      { label: "Atelier", to: "/about" },
      { label: "Services", to: "/services" },
      { label: "Gallery", to: "/gallery" },
      { label: "Enquire", to: "/contact" },
    ],
  },
  {
    title: "Disciplines",
    items: [
      { label: "Weddings", to: "/services" },
      { label: "Corporate", to: "/services" },
      { label: "Celebrations", to: "/services" },
      { label: "Destination", to: "/services" },
    ],
  },
];

export function Footer() {
  const { navigate } = useRouter();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0a0a0f] text-white overflow-hidden">
      <div className="container-luxury pt-32 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-6">
            <RevealText
              as="p"
              className="text-[11px] uppercase tracking-[0.4em] text-white/50 mb-8"
            >
              — Begin a conversation
            </RevealText>
            <RevealText
              as="h3"
              className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] mb-10"
              splitWords
            >
              Extraordinary moments are crafted in silence.
            </RevealText>
            <button
              onClick={() => navigate("/contact")}
              className="group inline-flex items-center gap-4 text-white text-[12px] uppercase tracking-[0.32em] border-b border-white/30 pb-2 hover:border-white transition-colors duration-500"
            >
              <span>info@renaissanceevents.com</span>
              <span className="inline-block group-hover:translate-x-1 transition-transform duration-500">
                ↗
              </span>
            </button>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-10">
            {COLS.map((col) => (
              <div key={col.title}>
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-6">
                  {col.title}
                </p>
                <ul className="space-y-3">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <button
                        onClick={() => navigate(item.to)}
                        className="text-white/80 hover:text-white text-[15px] transition-colors duration-300"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="font-display text-[clamp(4rem,16vw,11rem)] leading-[0.85] tracking-[-0.04em] text-white/95">
            Renaissance
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[11px] uppercase tracking-[0.32em] text-white/40">
          <span>© {year} Renaissance Events. All rights reserved.</span>
          <span>The art of exceptional gatherings — worldwide.</span>
        </div>
      </div>
    </footer>
  );
}
