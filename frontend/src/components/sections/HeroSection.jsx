import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Download, MapPin } from "lucide-react";
import { profile } from "../../data/profile";
import { useUniverse } from "../../store/universe";
import { scrollToSection } from "../../hooks/useScrollStations";
import { prefillContact } from "../../lib/contact";
import SocialLinks from "../ui/SocialLinks";
import HoloPortrait from "../ui/HoloPortrait";
import NetworkGlobe from "../hero/NetworkGlobe";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } };
const item = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * First screen: a professional introduction. Name, roles, tagline, a
 * short "about me", focus areas and calls to action on the left; the
 * holographic portrait stands in front of the 3D globe on the right
 * (above the text on phones).
 */
export default function HeroSection() {
  const done = useUniverse((s) => s.introDone);
  const lite = useUniverse((s) => s.mode === "lite");
  const atTop = useUniverse((s) => s.station === 0);
  const roles = profile.title.split(" | ");

  return (
    <section
      id="home"
      aria-labelledby="hero-name"
      data-station="0"
      className="pointer-events-none relative flex min-h-[100svh] items-center overflow-x-clip pt-24 pb-24 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-8">
        {/* Text is painted immediately (no entrance animation): it's the page's main content. */}
        <motion.div
          variants={container}
          initial={false}
          animate={done ? "show" : "hidden"}
          className="pointer-events-auto order-2 max-w-xl lg:order-1"
        >
          {profile.availability.open && (
            <motion.div variants={item}>
              <button
                type="button"
                onClick={() => prefillContact()}
                className="glass group inline-flex items-center gap-2.5 rounded-full py-1.5 pr-3.5 pl-2.5 text-[13px] text-fg-muted transition-colors hover:text-fg"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping-soft absolute inset-0 rounded-full bg-signal" />
                  <span className="relative h-2 w-2 rounded-full bg-signal" />
                </span>
                {profile.availability.label}
                <ArrowRight
                  size={13}
                  className="-ml-0.5 text-fg-subtle transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-fg"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          )}

          <motion.h1
            id="hero-name"
            variants={item}
            className="mt-7 font-display text-[2.9rem] leading-[0.95] font-semibold tracking-[-0.045em] text-fg [text-shadow:0_2px_30px_rgba(5,5,5,0.9)] sm:text-[4.2rem] lg:text-[4.9rem]"
          >
            {profile.name.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="accent-serif accent-red text-[1.08em] [text-shadow:none]">
              {profile.name.split(" ").slice(-1)}
            </span>
          </motion.h1>

          <motion.ul variants={item} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5" aria-label="Roles">
            {roles.map((role, i) => (
              <li
                key={role}
                className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-fg-muted uppercase sm:text-[12px]"
              >
                {i > 0 && <span className="h-1 w-1 rounded-full bg-cyan/70" aria-hidden="true" />}
                {role}
              </li>
            ))}
          </motion.ul>

          <motion.p
            variants={item}
            className="mt-7 max-w-[34rem] font-sans text-[1.3rem] leading-[1.3] font-medium tracking-[-0.02em] text-fg [text-shadow:0_2px_24px_rgba(5,5,5,0.9)] sm:text-[1.55rem]"
          >
            {profile.valueLine}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 text-base leading-relaxed text-fg-muted [text-shadow:0_1px_20px_rgba(5,5,5,0.95)] sm:text-[17px]"
          >
            {profile.intro}
          </motion.p>

          <motion.p variants={item} className="mt-4 flex items-center gap-2 text-sm text-fg-muted">
            <MapPin size={15} className="shrink-0 text-fg-subtle" aria-hidden="true" />
            {profile.timezones}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            {profile.links.calendly ? (
              <a href={profile.links.calendly} target="_blank" rel="noopener noreferrer" className="btn-primary group">
                <CalendarCheck size={18} aria-hidden="true" />
                Book a free call
              </a>
            ) : (
              <button
                type="button"
                onClick={() => prefillContact("", "I'd like to book a free call about ")}
                className="btn-primary group"
              >
                <CalendarCheck size={18} aria-hidden="true" />
                Book a free call
              </button>
            )}
            <button type="button" onClick={() => scrollToSection("projects")} className="btn-ghost group">
              See my work
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} download className="btn-ghost">
                <Download size={18} aria-hidden="true" />
                Download CV
              </a>
            )}
            <SocialLinks includeEmail={false} className="sm:ml-1" />
          </motion.div>

          {profile.trust.length > 0 && (
            <motion.ul
              variants={item}
              aria-label="Background"
              className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-[13px] text-fg-muted"
            >
              {profile.trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-fg-subtle" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </motion.ul>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={done ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto relative order-1 mx-auto w-full max-w-[14rem] sm:max-w-[17rem] lg:order-2 lg:max-w-[21rem]"
        >
          {lite && (
            <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[170%] -translate-x-1/2 -translate-y-1/2">
              <NetworkGlobe />
            </div>
          )}
          <HoloPortrait large />
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection("projects")}
        initial={{ opacity: 0 }}
        animate={{ opacity: done && atTop ? 1 : 0 }}
        transition={{ delay: atTop ? 0.6 : 0, duration: 0.6 }}
        className="group pointer-events-auto absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[10px] tracking-[0.3em] text-fg-subtle uppercase transition-colors hover:text-fg sm:flex"
      >
        Scroll to explore
        <span className="relative h-9 w-[1px] overflow-hidden bg-white/10" aria-hidden="true">
          <span className="absolute inset-x-0 top-0 h-3 animate-[scroll-cue_1.8s_cubic-bezier(0.65,0,0.35,1)_infinite] bg-gradient-to-b from-transparent to-cyan motion-reduce:animate-none" />
        </span>
      </motion.button>
    </section>
  );
}
