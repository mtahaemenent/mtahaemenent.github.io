import Reveal from "./Reveal";

/**
 * Section title block. `accent` (optional) is appended to the title in
 * the italic serif, e.g. title="How I can help your" accent="business".
 */
export default function SectionHeading({ eyebrow, title, accent, description, align = "left", id }) {
  const centered = align === "center";
  return (
    <Reveal className={`mb-12 max-w-2xl md:mb-16 ${centered ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${centered ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2
        id={id}
        className="mt-5 font-display text-[2.1rem] leading-[1.04] font-semibold tracking-[-0.035em] text-fg sm:text-5xl md:text-[3.25rem]"
      >
        {title}
        {accent && (
          <>
            {" "}
            <span className="accent-serif text-[1.08em] text-fg-muted">{accent}</span>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted sm:text-[17px]">{description}</p>
      )}
    </Reveal>
  );
}
