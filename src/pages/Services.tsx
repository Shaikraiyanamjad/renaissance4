import { CinematicImage } from "../components/CinematicImage";
import { LuxuryButton } from "../components/LuxuryButton";
import { RevealText } from "../components/RevealText";
import { useRouter } from "../lib/router";

const SERVICES = [
  {
    n: "01",
    title: "Meetings & Conferences",
    tag: "Strategic Planning",
    image: "/images/event-corporate-gala.jpg",
    intro:
      "From annual meetings to large-scale conferences, we design strategic programs that engage your audience and achieve your business objectives.",
    bullets: [
      "Conference Design",
      "Annual Meeting Planning",
      "Program Management",
      "Speaker Coordination",
      "Attendee Engagement",
      "Post-Event Analysis",
    ],
  },
  {
    n: "02",
    title: "Sponsorship Sales",
    tag: "Revenue Generation",
    image: "/images/event-corporate-bar.jpg",
    intro:
      "Maximize your event revenue with expert sponsorship sales strategies, partnership development, and on-site activation programs.",
    bullets: [
      "Sponsor Prospecting",
      "Exhibit Sales",
      "Show Management",
      "Sponsorship Packages",
      "Activation Planning",
      "ROI Reporting",
    ],
  },
  {
    n: "03",
    title: "Fundraising Events",
    tag: "Mission Impact",
    image: "/images/luxury-celebration.jpg",
    intro:
      "Transform your fundraising mission with elegant, strategic events that connect donors to your cause and maximize contribution.",
    bullets: [
      "Gala Planning",
      "Donor Events",
      "Campaign Events",
      "Auction Management",
      "Media Relations",
      "Donor Stewardship",
    ],
  },
  {
    n: "04",
    title: "Hospitality & Consulting",
    tag: "Strategic Expertise",
    image: "/images/destination-event.jpg",
    intro:
      "From site selection and venue negotiation to comprehensive event consulting, we guide every strategic decision in your event planning.",
    bullets: [
      "Venue Selection",
      "Contract Negotiation",
      "Budget Management",
      "Logistics Planning",
      "Brand Consulting",
      "Risk Management",
    ],
  },
];

export default function Services() {
  const { navigate } = useRouter();

  return (
    <main className="bg-white">
      {/* HEADER */}
      <section className="pt-44 md:pt-56 pb-24 bg-white">
        <div className="container-luxury">
          <RevealText
            as="p"
            className="text-[11px] uppercase tracking-[0.4em] text-[#06369c] mb-10"
          >
            — Services
          </RevealText>
          <h1 className="font-display text-[clamp(3rem,10vw,10rem)] leading-[0.9] tracking-[-0.03em]">
            Full-service event
            <br />
            <em className="font-light italic text-[#06369c]">
              marketing expertise.
            </em>
          </h1>
        </div>
      </section>

      {/* SERVICE BLOCKS */}
      {SERVICES.map((s, i) => {
        const reverse = i % 2 === 1;
        const dark = i % 2 === 1;
        return (
          <section
            key={s.n}
            className={`relative py-32 md:py-48 ${
              dark ? "bg-[#0a0a0f] text-white" : "bg-[#f5f3ee] text-[#0a0a0f]"
            }`}
          >
            <div
              className={`container-luxury grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center ${
                reverse ? "lg:[direction:rtl]" : ""
              }`}
            >
              <div className="lg:col-span-7 lg:[direction:ltr]">
                <CinematicImage
                  src={s.image}
                  alt={s.title}
                  overlay={dark ? 0.15 : 0}
                  className="w-full h-full min-h-[500px] object-cover"
                />
              </div>
              <div className="lg:col-span-5 lg:[direction:ltr]">
                <div className="flex items-center gap-4 mb-8 text-[10px] uppercase tracking-[0.4em] opacity-60">
                  <span className="font-mono">{s.n}</span>
                  <span className="h-px w-10 bg-current opacity-50" />
                  <span>{s.tag}</span>
                </div>
                <RevealText
                  as="h2"
                  className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em] mb-10"
                  splitWords
                >
                  {s.title}
                </RevealText>
                <p
                  className={`text-[17px] leading-[1.8] max-w-[480px] ${
                    dark ? "text-white/70" : "text-[#0a0a0f]/70"
                  }`}
                >
                  {s.intro}
                </p>
                <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-4">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className={`text-[13px] uppercase tracking-[0.18em] ${
                        dark ? "text-white/70" : "text-[#0a0a0f]/70"
                      } border-t ${
                        dark ? "border-white/15" : "border-[#0a0a0f]/15"
                      } pt-3`}
                    >
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-14">
                  <LuxuryButton
                    variant={dark ? "dark" : "light"}
                    onClick={() => navigate("/contact")}
                  >
                    Enquire
                  </LuxuryButton>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="py-32 md:py-48 bg-white text-center">
        <div className="container-luxury">
          <h2 className="font-display text-[clamp(2.5rem,7vw,7rem)] leading-[0.95]">
            Ready for your next
            <br />
            <em className="font-light italic text-[#06369c]">
              remarkable event?
            </em>
          </h2>
          <div className="mt-14">
            <LuxuryButton variant="light" onClick={() => navigate("/contact")}>
              Get Started Today
            </LuxuryButton>
          </div>
        </div>
      </section>
    </main>
  );
}
