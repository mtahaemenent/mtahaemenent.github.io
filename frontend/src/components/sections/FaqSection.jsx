import { ChevronDown, Quote } from "lucide-react";
import { FAQ, TESTIMONIALS } from "../../data/faq";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

/**
 * After the contact station (no camera station of its own: the camera
 * holds on the beacon). Testimonials show only when real ones exist.
 */
export default function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="pointer-events-none relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        {TESTIMONIALS.length > 0 && (
          <div className="pointer-events-auto mb-16">
            <SectionHeading eyebrow="Testimonials" title="What clients say" />
            <ul className="grid gap-4">
              {TESTIMONIALS.map((t) => (
                <Reveal as="li" key={t.name + t.quote.slice(0, 16)}>
                  <figure className="glass rounded-2xl !bg-ink-950/75 p-6">
                    <Quote size={20} className="text-holo-cyan" aria-hidden="true" />
                    <blockquote className="mt-3 leading-relaxed text-fg">{t.quote}</blockquote>
                    <figcaption className="mt-4 text-sm text-fg-muted">
                      {t.link ? (
                        <a href={t.link} target="_blank" rel="noopener noreferrer" className="font-medium text-fg">
                          {t.name}
                        </a>
                      ) : (
                        <span className="font-medium text-fg">{t.name}</span>
                      )}
                      {[t.role, t.company].filter(Boolean).length > 0 &&
                        ` · ${[t.role, t.company].filter(Boolean).join(", ")}`}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>
          </div>
        )}

        <div className="pointer-events-auto">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Common" accent="questions" />
          <ul className="space-y-3">
            {FAQ.map((item) => (
              <li key={item.q}>
                <details className="glass group rounded-2xl !bg-ink-950/75 transition-colors open:border-white/15 hover:border-white/12">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium tracking-[-0.01em] text-fg sm:px-6 [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-fg-muted transition-all duration-300 group-open:rotate-180 group-open:border-cyan/40 group-open:text-cyan">
                      <ChevronDown size={15} aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-fg-muted sm:px-6 sm:pb-6">{item.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
