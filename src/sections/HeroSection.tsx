import FadeIn from "../shared/FadeIn";
import Magnet from "../shared/Magnet";
import ContactButton from "../shared/ContactButton";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "/resume.pdf" },
  { label: "Contact", href: "#contact" },
];

const PORTRAIT_URL = "/images/portrait.png";
const APEXHK_LIVE_DEMO_URL = "https://apexhk-frontend.onrender.com/";

export default function HeroSection() {
  return (
    <section className="relative flex h-screen flex-col" style={{ overflowX: "clip" }}>
      {/* Navbar */}
      <FadeIn as="nav" delay={0} y={-20} className="relative z-20 flex justify-between px-6 pt-6 md:px-10 md:pt-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
          >
            {link.label}
          </a>
        ))}
      </FadeIn>

      {/* Heading */}
      <div className="relative z-10 mt-6 w-full overflow-hidden sm:mt-4 md:-mt-5">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading w-full whitespace-nowrap text-[10.5vw] font-black uppercase leading-none tracking-tight sm:text-[11vw] md:text-[11.5vw] lg:text-[12vw]">
            Hi, i&apos;m harish
          </h1>
        </FadeIn>
      </div>

      {/* Description, tucked just under the heading, upper-left */}
      <div className="relative z-20 mt-3 px-6 sm:mt-3 md:mt-1 md:px-10">
        <FadeIn delay={0.35} y={20} className="max-w-[260px] sm:max-w-[340px] md:max-w-[420px] lg:max-w-[480px]">
          <p
            className="font-bold uppercase leading-snug tracking-wide text-[#D7E2EA]"
            style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.65rem)" }}
          >
            <span
              style={{
                background: "linear-gradient(90deg, #a78bfa 0%, #f472b6 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
              }}
            >
              Java Full Stack Developer
            </span>
          </p>
          <p
            className="mt-2 font-light normal-case leading-snug tracking-wide text-[#D7E2EA]/85"
            style={{ fontSize: "clamp(0.7rem, 1.15vw, 1.1rem)" }}
          >
            Java • Spring Boot • React • REST APIs • MongoDB
          </p>
          <p
            className="mt-1 font-light normal-case leading-snug tracking-wide text-[#D7E2EA]/70"
            style={{ fontSize: "clamp(0.7rem, 1.15vw, 1.1rem)" }}
          >
            Building scalable, secure and production-ready web applications.
          </p>
        </FadeIn>
      </div>

      {/* Surname + purple line + buttons, pulled in close beside the portrait */}
      <div className="absolute right-[2vw] top-[36%] z-20 hidden text-right sm:top-[37%] md:block">
        <FadeIn delay={0.3} y={20}>
          <span
            className="block whitespace-nowrap font-black uppercase leading-none tracking-tight"
            style={{
              fontSize: "clamp(3.25rem, 6.5vw, 7.5rem)",
              background: "linear-gradient(180deg, #c7d2dd 0%, #a78bfa 55%, #7c3aed 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
            }}
          >
            Kaarthick
          </span>
        </FadeIn>
        <FadeIn delay={0.42} y={10} className="mt-3 flex justify-end">
          <div
            className="h-px w-[65%]"
            style={{
              background: "linear-gradient(90deg, transparent, #a78bfa 50%, transparent)",
              boxShadow: "0 0 10px 1px rgba(167,139,250,0.55)",
            }}
          />
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="mt-4 flex justify-end gap-3 sm:gap-4">
          <ContactButton />
          <ContactButton label="Live Demo" href={APEXHK_LIVE_DEMO_URL} target="_blank" rel="noopener noreferrer" />
          <ContactButton label="Download Resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer" />
        </FadeIn>
      </div>

      {/* Hero portrait — the visual centerpiece, overlapping the heading and sitting between description and name */}
      <Magnet
        padding={150}
        strength={3}
        activeTransition="transform 0.3s ease-out"
        inactiveTransition="transform 0.6s ease-in-out"
        className="absolute left-1/2 z-30 w-[320px] -translate-x-1/2"
        style={{ bottom: "-5%", width: "clamp(420px, 38vw, 650px)" }}
      >
        <FadeIn delay={0.6} y={30}>
          <img
            src={PORTRAIT_URL}
            alt="3D rendered portrait of Harish"
            className="w-full object-contain"
            loading="eager"
          />
        </FadeIn>
      </Magnet>

      {/* Mobile-only buttons (surname block is hidden below md, so buttons need a fallback slot) */}
      <div className="relative z-40 mt-auto flex justify-center px-6 pb-7 sm:pb-8 md:hidden">
        <FadeIn delay={0.5} y={20} className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <ContactButton />
          <ContactButton label="Live Demo" href={APEXHK_LIVE_DEMO_URL} target="_blank" rel="noopener noreferrer" />
          <ContactButton label="Download Resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer" />
        </FadeIn>
      </div>
    </section>
  );
}
