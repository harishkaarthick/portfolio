import { useRef, type RefObject } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FadeIn from "../shared/FadeIn";
import ContactButton from "../shared/ContactButton";
import LiveProjectButton from "../shared/LiveProjectButton";
import { PROJECTS, type Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
  totalCards: number;
  containerRef: RefObject<HTMLDivElement | null>;
}

function ProjectCard({ project, index, totalCards, containerRef }: ProjectCardProps) {
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [index / totalCards, 1], [1, targetScale]);

  return (
    <div className="sticky" style={{ height: "85vh", top: `${96 + index * 28}px` }}>
      <motion.div
        style={{ scale, transformOrigin: "top center" }}
        className="flex h-full flex-col gap-[clamp(10px,1.5vw,16px)] rounded-[clamp(28px,4vw,60px)] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-[clamp(16px,2vw,32px)]"
      >
        {/* Header row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-[clamp(8px,2vw,20px)]">
            <span
              className="flex-shrink-0 font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: "clamp(2.5rem,8vw,120px)" }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-0.5">
              <span
                className="uppercase tracking-wider text-[#D7E2EA]/55"
                style={{ fontSize: "clamp(0.65rem,1.1vw,0.95rem)" }}
              >
                {project.category}
              </span>
              <span
                className="font-bold uppercase text-[#D7E2EA]"
                style={{ fontSize: "clamp(0.9rem,2.2vw,1.9rem)" }}
              >
                {project.name}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap justify-end gap-3">
            {project.liveDemo && (
              <LiveProjectButton label="Live Demo" href={project.liveDemo} target="_blank" rel="noopener noreferrer" />
            )}
            <LiveProjectButton label="View on GitHub" href={project.link} target="_blank" rel="noopener noreferrer" />
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1" style={{ maxWidth: "720px" }}>
          <p
            className="font-light leading-relaxed text-[#D7E2EA]/70"
            style={{ fontSize: "clamp(0.8rem,1.3vw,1.05rem)" }}
          >
            {project.description}
          </p>
          <p
            className="font-medium uppercase tracking-wide text-[#D7E2EA]/45"
            style={{ fontSize: "clamp(0.7rem,1.05vw,0.9rem)" }}
          >
            {project.stack}
          </p>
        </div>

        {/* Images */}
        <div className="flex min-h-0 flex-1 gap-[clamp(8px,1.2vw,12px)]">
          <div className="flex w-[40%] flex-col gap-[clamp(8px,1.2vw,12px)]">
            <img
              src={project.col1Image1}
              alt=""
              loading="lazy"
              className="block w-full rounded-[clamp(28px,4vw,60px)] object-cover"
              style={{ height: "clamp(130px,16vw,230px)" }}
            />
            <img
              src={project.col1Image2}
              alt=""
              loading="lazy"
              className="block w-full rounded-[clamp(28px,4vw,60px)] object-cover"
              style={{ height: "clamp(160px,22vw,340px)" }}
            />
          </div>
          <div className="w-[60%]">
            <img
              src={project.col2Image}
              alt=""
              loading="lazy"
              className="block h-full w-full rounded-[clamp(28px,4vw,60px)] object-cover"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative z-10 rounded-t-[clamp(40px,5vw,60px)] bg-[#0C0C0C] px-5 sm:px-8 md:px-10"
      style={{
        marginTop: "clamp(-40px,-4vw,-56px)",
        paddingTop: "clamp(64px,8vw,100px)",
        paddingBottom: "clamp(64px,8vw,80px)",
      }}
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: "clamp(3rem,12vw,160px)", marginBottom: "clamp(40px,5vw,80px)" }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="relative">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            totalCards={PROJECTS.length}
            containerRef={containerRef}
          />
        ))}
      </div>

      {/* Footer / Contact */}
      <div
        id="contact"
        className="flex flex-col items-center gap-6"
        style={{ paddingTop: "clamp(64px,8vw,100px)" }}
      >
        <p
          className="font-light uppercase tracking-wider text-[#D7E2EA]/45"
          style={{ fontSize: "clamp(0.8rem,1.4vw,1.05rem)" }}
        >
          Let's build something great together -- I'm actively looking for full-time
          opportunities as a Software Engineer / Full Stack Developer.
        </p>
        <ContactButton />
        <div
          className="flex flex-col items-center gap-2 text-[#D7E2EA]/60"
          style={{ fontSize: "clamp(0.8rem,1.3vw,1rem)" }}
        >
          <a href="mailto:harishkaarthick@gmail.com" className="hover:text-[#D7E2EA] transition-colors">
            harishkaarthick@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/harish-kaarthick-988b34251/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D7E2EA] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/harishkaarthick"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D7E2EA] transition-colors"
          >
            GitHub
          </a>
          <span>Tamil Nadu, India</span>
        </div>
      </div>
    </section>
  );
}
