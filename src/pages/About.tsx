import { CinematicImage } from "../components/CinematicImage";
import { LuxuryButton } from "../components/LuxuryButton";
import { RevealText } from "../components/RevealText";
import { SectionHeading } from "../components/SectionHeading";
import { useRouter } from "../lib/router";

export default function About() {
  const { navigate } = useRouter();

  return (
    <main className="bg-white">
      {/* HEADER */}
      <section className="pt-44 md:pt-56 pb-24 md:pb-32 bg-white">
        <div className="container-luxury">
          <RevealText
            as="p"
            className="text-[11px] uppercase tracking-[0.4em] text-[#06369c] mb-10"
          >
            — The Atelier · Est. MMXII
          </RevealText>
          <h1 className="font-display text-[clamp(3rem,10vw,10rem)] leading-[0.9] tracking-[-0.03em]">
            Creating the
            <br />
            <em className="font-light italic text-[#06369c]">
              brand experience.
            </em>
          </h1>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-10">
            <p className="md:col-span-7 md:col-start-6 text-[#0a0a0f]/70 text-[18px] leading-[1.75]">
              For more than 25 years, Renaissance Meetings & Special Events has
              been connecting clients to unique experiences. We are a
              full-service event marketing firm specializing in meetings,
              conferences, special events, fundraising, and sponsorship. What
              makes us different is our ability to create and design events that
              speak to your brand, seamlessly integrating business and marketing
              initiatives.
            </p>
          </div>
        </div>
      </section>

      {/* EDITORIAL IMAGE */}

      {/* ALTERNATING LAYOUT 1 */}
      <section className="py-32 md:py-48">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Philosophy"
              title={
                <>
                  Excellence in
                  <br />
                  <em className="font-light italic text-[#06369c]">
                    every detail.
                  </em>
                </>
              }
            />
            <RevealText
              as="p"
              className="mt-12 text-[#0a0a0f]/70 text-[17px] leading-[1.75] max-w-[520px]"
            >
              We measure success not by the size of your event, but by the
              impact of your message and the experience of your audience. From
              ideation through execution, we manage every detail so you can
              focus on your business. Our expertise spans meetings, conferences,
              fundraising, and sponsorship activation — delivered with precision
              and creativity.
            </RevealText>
            <RevealText
              as="p"
              delay={0.15}
              className="mt-8 text-[#0a0a0f]/70 text-[17px] leading-[1.75] max-w-[520px]"
            >
              With over 25 years of experience, we've built our reputation on
              delivering excellence. We don't think of ourselves as 'logistics
              only' — we are strategic partners who understand your business,
              your brand, and your goals.
            </RevealText>
          </div>
          <div className="lg:col-span-6">
            <CinematicImage
              src="/images/about-craft.jpg"
              alt=""
              className="aspect-[4/5] w-full"
            />
          </div>
        </div>
      </section>

      {/* ALTERNATING LAYOUT 2 */}
      <section className="py-32 md:py-48 bg-[#f5f3ee]">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <CinematicImage
              src="/images/luxury-wedding.jpg"
              alt=""
              className="aspect-[4/5] w-full"
            />
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <SectionHeading
              eyebrow="Approach"
              title={
                <>
                  Strategic planning
                  <br />
                  <em className="font-light italic text-[#06369c]">
                    meets creativity.
                  </em>
                </>
              }
            />
            <RevealText
              as="p"
              className="mt-12 text-[#0a0a0f]/70 text-[17px] leading-[1.75] max-w-[520px]"
            >
              Every engagement is led by a dedicated project team with deep
              expertise in event strategy, branding, and execution. Whether
              you're launching a product, hosting an annual meeting, or running
              a fundraising gala, we bring strategic thinking and creative
              excellence to every aspect of your event.
            </RevealText>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="py-32 md:py-48 bg-white">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Principles"
            title={
              <>
                The values
                <br />
                <em className="font-light italic text-[#06369c]">
                  we will not negotiate.
                </em>
              </>
            }
          />
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
            {[
              {
                n: "I",
                t: "Discretion",
                d: "We protect the privacy and confidentiality of every client and event we produce.",
              },
              {
                n: "II",
                t: "Originality",
                d: "No two Renaissance events are alike. Each program is custom-designed for your goals.",
              },
              {
                n: "III",
                t: "Reliability",
                d: "Flawless execution from conception through completion—every element, every time.",
              },
              {
                n: "IV",
                t: "Quality",
                d: "We partner with premium vendors and venues, never cutting corners on experience.",
              },
              {
                n: "V",
                t: "Strategic Thinking",
                d: "Every detail serves your brand strategy and business objectives.",
              },
              {
                n: "VI",
                t: "Client Partnership",
                d: "We listen, advise, and execute—always with your vision and success as our priority.",
              },
            ].map((p) => (
              <div key={p.n} className="pt-8 border-t border-[#0a0a0f]/15">
                <span className="font-display italic text-[#06369c] text-[36px] leading-none">
                  {p.n}
                </span>
                <h3 className="mt-6 font-display text-[24px] text-[#0a0a0f]">
                  {p.t}
                </h3>
                <p className="mt-4 text-[14px] text-[#0a0a0f]/60 leading-[1.8]">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 md:py-48 bg-[#06369c] text-white text-center">
        <div className="container-luxury">
          <h2 className="font-display text-[clamp(2.5rem,7vw,7rem)] leading-[0.95]">
            Let's create
            <br />
            <em className="font-light italic">something remarkable.</em>
          </h2>
          <div className="mt-14">
            <LuxuryButton variant="dark" onClick={() => navigate("/contact")}>
              Start Your Event
            </LuxuryButton>
          </div>
        </div>
      </section>
    </main>
  );
}
