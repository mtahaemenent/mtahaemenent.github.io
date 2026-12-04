import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";
import { prefillContact } from "../../lib/contact";
import SocialLinks from "../ui/SocialLinks";

/**
 * Closing statement + links. The oversized outline wordmark at the bottom
 * is decorative (aria-hidden); the real name is in the text above it.
 */
export default function Footer() {
  const contactHref = profile.email ? `mailto:${profile.email}` : profile.github;
  return (
    <footer className="relative overflow-hidden border-t border-line">
      {/* Faint crimson horizon behind the closing statement */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,42,61,0.12),transparent_65%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Next step</p>
            <h2 className="mt-5 font-display text-[2.4rem] leading-[1] font-semibold tracking-[-0.045em] text-fg sm:text-6xl">
              Have an idea worth <span className="accent-serif accent-red text-[1.08em]">building?</span>
            </h2>
            <p className="mt-5 max-w-md text-fg-muted">
              Tell me what you want to automate or build. You'll get an honest answer and a fixed quote.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {/* A link, not a button: the footer also sits on case-study pages, where #contact isn't on screen. */}
            <Link to={{ pathname: "/", hash: "#contact" }} onClick={() => prefillContact()} className="btn-primary">
              Start a project <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            {contactHref && (
              <a
                href={contactHref}
                className="btn-ghost"
                {...(profile.email ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              >
                {profile.email ? "Email me" : "GitHub"}
              </a>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link to={{ pathname: "/", hash: "#services" }} className="text-fg-muted transition-colors hover:text-fg">
              Services
            </Link>
            <Link to={{ pathname: "/", hash: "#projects" }} className="text-fg-muted transition-colors hover:text-fg">
              Work
            </Link>
            <Link to="/notes" className="text-fg-muted transition-colors hover:text-fg">
              Notes
            </Link>
            <Link to={{ pathname: "/", hash: "#contact" }} className="text-fg-muted transition-colors hover:text-fg">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <SocialLinks />
            <Link
              to={{ pathname: "/", hash: "#home" }}
              className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg-muted transition-all hover:-translate-y-0.5 hover:border-white/25 hover:text-fg"
              aria-label="Back to top"
            >
              <ArrowUp size={17} />
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-wide text-fg-subtle">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>{profile.location}</p>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-6 -mb-[0.22em] text-center font-display text-[17vw] leading-[0.8] font-semibold tracking-[-0.06em] whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgba(255,255,255,0.07)] lg:text-[13.5rem]"
        >
          {profile.name.split(" ").slice(-1)[0]}
        </p>
      </div>
    </footer>
  );
}
