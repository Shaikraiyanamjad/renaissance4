import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { RevealText } from "../components/RevealText";

const FIELDS = [
  { name: "name", label: "Your Name", type: "text", required: true },
  { name: "email", label: "Email Address", type: "email", required: true },
  {
    name: "occasion",
    label: "Nature of Occasion",
    type: "text",
    required: false,
  },
  { name: "date", label: "Anticipated Date", type: "text", required: false },
  {
    name: "location",
    label: "Location / Region",
    type: "text",
    required: false,
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="bg-white">
      {/* HEADER */}
      <section className="pt-44 md:pt-56 pb-20 bg-white">
        <div className="container-luxury">
          <RevealText
            as="p"
            className="text-[11px] uppercase tracking-[0.4em] text-[#06369c] mb-10"
          >
            — Contact · Let's Talk
          </RevealText>
          <h1 className="font-display text-[clamp(3rem,10vw,10rem)] leading-[0.9] tracking-[-0.03em]">
            Tell us about your
            <br />
            <em className="font-light italic text-[#06369c]">next event.</em>
          </h1>
          <div className="mt-12 max-w-2xl text-[#0a0a0f]/65 text-[17px] leading-[1.8]">
            Share your event details and vision with our team. We'll review your
            inquiry and reach out within two business days to discuss how
            Renaissance can bring your event to life.
          </div>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="pb-32 md:pb-48 bg-white">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left — info */}
          <aside className="lg:col-span-4 space-y-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#0a0a0f]/40 mb-4">
                Direct
              </p>
              <a
                href="mailto:info@renaissanceevents.com"
                className="group inline-flex items-center gap-3 text-[#0a0a0f] text-[18px] md:text-[22px] font-display border-b border-[#06369c]/40 hover:border-[#06369c] pb-1 transition-colors duration-500"
              >
                <span>info@renaissanceevents.com</span>
                <span className="inline-block group-hover:translate-x-1 transition-transform duration-500 text-[#06369c]">
                  ↗
                </span>
              </a>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#0a0a0f]/40 mb-4">
                Studios
              </p>
              <p className="text-[#0a0a0f]/70 leading-[1.9] text-[15px]">
                New York 
               
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#0a0a0f]/40 mb-4">
                Hours
              </p>
              <p className="text-[#0a0a0f]/70 leading-[1.9] text-[15px]">
                By appointment, Monday to Friday
                <br />
                09:00 — 19:00 local
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#0a0a0f]/40 mb-4">
                Discretion
              </p>
              <p className="text-[#0a0a0f]/70 leading-[1.7] text-[14px] max-w-xs">
                All enquiries are treated in the strictest confidence. NDAs are
                available on request prior to any disclosure.
              </p>
            </div>
          </aside>

          {/* Right — form */}
          <div className="lg:col-span-8">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-[#06369c]/30 pt-12"
              >
                <p className="text-[11px] uppercase tracking-[0.4em] text-[#06369c] mb-6">
                  — Received
                </p>
                <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.05]">
                  Thank you. <br />
                  <em className="italic font-light text-[#0a0a0f]/60">
                    We will write to you shortly.
                  </em>
                </h2>
                <p className="mt-8 text-[#0a0a0f]/60 max-w-md leading-[1.8]">
                  A director from the Renaissance studio will be in touch within
                  two working days to arrange a private introduction.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-2">
                {FIELDS.map((f, i) => (
                  <motion.div
                    key={f.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.9,
                      delay: i * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group relative border-b border-[#0a0a0f]/20 focus-within:border-[#06369c] transition-colors duration-500 py-6"
                  >
                    <label
                      htmlFor={f.name}
                      className="block text-[10px] uppercase tracking-[0.4em] text-[#0a0a0f]/50 mb-3"
                    >
                      {f.label}
                      {f.required && <span className="text-[#06369c]"> *</span>}
                    </label>
                    <input
                      id={f.name}
                      name={f.name}
                      type={f.type}
                      required={f.required}
                      className="w-full bg-transparent text-[#0a0a0f] text-[18px] md:text-[22px] font-display placeholder:text-[#0a0a0f]/20 outline-none"
                    />
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.9,
                    delay: 0.3,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative border-b border-[#0a0a0f]/20 focus-within:border-[#06369c] transition-colors duration-500 py-6"
                >
                  <label
                    htmlFor="message"
                    className="block text-[10px] uppercase tracking-[0.4em] text-[#0a0a0f]/50 mb-3"
                  >
                    A few words about the occasion
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full bg-transparent text-[#0a0a0f] text-[18px] md:text-[20px] font-display placeholder:text-[#0a0a0f]/20 outline-none resize-none"
                  />
                </motion.div>

                <div className="pt-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-[#0a0a0f]/40 max-w-sm">
                    Submitting is a private gesture — no marketing list.
                  </p>
                  <motion.button
                    type="submit"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="group inline-flex items-center gap-6 border border-[#06369c] text-[#06369c] hover:bg-[#06369c] hover:text-white px-12 py-5 text-[11px] uppercase tracking-[0.32em] transition-colors duration-500"
                  >
                    <span>Submit Enquiry</span>
                    <span>→</span>
                  </motion.button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
