import FadeIn from "../shared/FadeIn";
import AnimatedText from "../shared/AnimatedText";
import ContactButton from "../shared/ContactButton";

const ABOUT_TEXT =
  "I'm Harish Kaarthick, a 2025 IT graduate from Sathyabama Institute of Science and Technology, passionate about full stack development and AI. I love building scalable applications using Java Spring Boot and React, and exploring how LLMs and RAG can power the next generation of intelligent apps. From e-commerce platforms to multi-tenant SaaS systems to AI document chatbots, I enjoy taking ideas from concept to production. Let's build something incredible together!";

const DECORATIONS = [
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
    alt: "",
    position: "top-[4%] left-[1%] sm:left-[2%] md:left-[4%]",
    size: "w-[120px] sm:w-[160px] md:w-[210px]",
    fade: { delay: 0.1, x: -80, y: 0, duration: 0.9 },
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png",
    alt: "",
    position: "top-[4%] right-[1%] sm:right-[2%] md:right-[4%]",
    size: "w-[120px] sm:w-[160px] md:w-[210px]",
    fade: { delay: 0.15, x: 80, y: 0, duration: 0.9 },
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png",
    alt: "",
    position: "bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]",
    size: "w-[100px] sm:w-[140px] md:w-[180px]",
    fade: { delay: 0.25, x: -80, y: 0, duration: 0.9 },
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png",
    alt: "",
    position: "bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]",
    size: "w-[130px] sm:w-[170px] md:w-[220px]",
    fade: { delay: 0.3, x: 80, y: 0, duration: 0.9 },
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center px-5 py-20 sm:px-8 md:px-10"
      style={{ overflowX: "clip" }}
    >
      {DECORATIONS.map((deco, i) => (
        <FadeIn
          key={i}
          delay={deco.fade.delay}
          x={deco.fade.x}
          y={deco.fade.y}
          duration={deco.fade.duration}
          className={`absolute z-0 ${deco.position} ${deco.size}`}
        >
          <img src={deco.src} alt={deco.alt} loading="lazy" />
        </FadeIn>
      ))}

      <div
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
        style={{ gap: "clamp(40px, 5vw, 64px)" }}
      >
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            About me
          </h2>
        </FadeIn>

        <div
          className="flex flex-col items-center"
          style={{ gap: "clamp(64px, 6vw, 96px)" }}
        >
          <AnimatedText
            text={ABOUT_TEXT}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
          />
          <FadeIn delay={0.1} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
