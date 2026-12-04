import { Mail } from "lucide-react";
import { profile } from "../../data/profile";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

/** Icon links for every social profile that is filled in profile.js. */
export default function SocialLinks({ className = "", includeEmail = true }) {
  const links = [
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon, external: true },
    profile.github && { href: profile.github, label: "GitHub", Icon: GithubIcon, external: true },
    includeEmail && profile.email && { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
  ].filter(Boolean);

  if (!links.length) return null;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {links.map(({ href, label, Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="grid h-10 w-10 place-items-center rounded-full border border-line-strong bg-white/[0.03] text-fg-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.06] hover:text-fg"
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}
