import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { RouterProvider, useRouter } from "./lib/router";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import Services from "./pages/Services";

function PageRouter() {
  const { path } = useRouter();

  // Update document title per route
  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "Renaissance Events — The Art of Exceptional Gatherings",
      "/about": "The Atelier — Renaissance Events",
      "/services": "Services — Renaissance Events",
      "/gallery": "Gallery — Renaissance Events",
      "/contact": "Enquire — Renaissance Events",
    };
    document.title = titles[path] ?? titles["/"];
  }, [path]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={path}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {path === "/" && <Home />}
        {path === "/about" && <About />}
        {path === "/services" && <Services />}
        {path === "/gallery" && <Gallery />}
        {path === "/contact" && <Contact />}
      </motion.div>
    </AnimatePresence>
  );
}

function PageCurtain() {
  // Subtle navy curtain that sweeps across on page change for cinematic feel
  const { path } = useRouter();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`curtain-${path}`}
        initial={{ scaleY: 1, originY: 0 }}
        animate={{ scaleY: 0, originY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: [0.83, 0, 0.17, 1] }}
        className="fixed inset-0 z-[80] bg-[#06369c] pointer-events-none"
      />
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Header />
      <PageCurtain />
      <PageRouter />
      <Footer />
    </RouterProvider>
  );
}
