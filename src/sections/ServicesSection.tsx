import { motion } from "framer-motion";
import FadeIn from "../shared/FadeIn";
import { SERVICES } from "../data/services";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[clamp(40px,5vw,60px)] bg-white px-5 py-16 sm:px-8 md:px-10"
      style={{ paddingTop: "clamp(64px,8vw,128px)", paddingBottom: "clamp(80px,10vw,128px)" }}
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C]"
          style={{ fontSize: "clamp(3rem,12vw,160px)", marginBottom: "clamp(48px,7vw,112px)" }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="mx-auto" style={{ maxWidth: "900px" }}>
        {SERVICES.map((service, i) => (
          <motion.div
            key={service.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "50px", amount: 0 }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className={`flex items-start gap-2 border-b border-[#0C0C0C]/15 sm:gap-4 md:gap-6 ${
              i === 0 ? "border-t" : ""
            }`}
            style={{ padding: "clamp(24px,3vw,48px) 0" }}
          >
            <span
              className="flex-shrink-0 font-black leading-none text-[#0C0C0C]"
              style={{ fontSize: "clamp(3rem,10vw,140px)" }}
            >
              {service.number}
            </span>
            <div className="flex flex-col gap-2" style={{ paddingTop: "clamp(4px,1vw,16px)" }}>
              <span
                className="font-medium uppercase text-[#0C0C0C]"
                style={{ fontSize: "clamp(1rem,2.2vw,2.1rem)" }}
              >
                {service.name}
              </span>
              <span
                className="font-light leading-relaxed text-[#0C0C0C]/60"
                style={{ fontSize: "clamp(0.85rem,1.6vw,1.25rem)", maxWidth: "672px" }}
              >
                {service.description}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
