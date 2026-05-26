import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter, type Route } from "../lib/router";

const NAV: { label: string; to: Route }[] = [
  { label: "Index", to: "/" },
  { label: "Atelier", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Enquire", to: "/contact" },
];

export function Header() {
  const { path, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const onHome = path === "/";

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-black/5 py-4"
            : "bg-transparent py-7"
        }`}
      >
        <div className="container-luxury flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="group flex items-center gap-3 select-none"
            aria-label="Renaissance Events home"
          >
            <div className={scrolled ? "bg-[#06369c] p-2 rounded-lg" : ""}>
              <img
                src="/logo.png"
                alt="Renaissance Meetings & Special Events"
                className="h-20 md:h-20 w-auto object-contain"
              />
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-10">
            {NAV.slice(1).map((item) => (
              <button
                key={item.to}
                onClick={() => navigate(item.to)}
                className={`group relative text-[11px] uppercase tracking-[0.32em] transition-colors duration-500 ${
                  scrolled || !onHome
                    ? path === item.to
                      ? "text-[#06369c]"
                      : "text-[#0a0a0f] hover:text-[#06369c]"
                    : path === item.to
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    path === item.to ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen(true)}
            className={`md:hidden flex flex-col gap-1.5 transition-colors ${
              scrolled || !onHome ? "text-[#0a0a0f]" : "text-white"
            }`}
            aria-label="Open menu"
          >
            <span className="block h-px w-7 bg-current" />
            <span className="block h-px w-5 bg-current ml-auto" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-[#06369c] md:hidden"
          >
            <div className="container-luxury flex items-center justify-between py-7">
              <span className="font-display text-[22px] text-white">
                Renaissance
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="text-white text-[11px] uppercase tracking-[0.32em]"
                aria-label="Close menu"
              >
                Close
              </button>
            </div>
            <div className="container-luxury mt-16 flex flex-col gap-4">
              {NAV.map((item, i) => (
                <motion.button
                  key={item.to}
                  onClick={() => navigate(item.to)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.15 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-left font-display text-white text-[clamp(2.5rem,12vw,5rem)] leading-[1.05] border-b border-white/15 pb-4"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
            <div className="container-luxury absolute bottom-10 left-0 right-0 text-white/60 text-[11px] uppercase tracking-[0.32em]">
              info@renaissanceevents.com
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
