import { useUniverse } from "../../store/universe";
import Reveal from "../ui/Reveal";

/**
 * Layout shared by the Stage 4 environments: a glass panel on the left
 * (below the 3D object on phones) while the camera holds on the
 * environment. In 2D mode it becomes a normal section.
 */
export default function EnvSection({ id, station, eyebrow, title, intro, wide = false, children }) {
  const lite = useUniverse((s) => s.mode === "lite");
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      data-station={station}
      aria-labelledby={titleId}
      className={`pointer-events-none relative ${lite ? "py-16 sm:py-20" : "min-h-[170svh] pt-[54svh] pb-28 lg:min-h-[160svh] lg:pt-[16svh]"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className={`pointer-events-auto w-full ${wide ? "max-w-[40rem]" : "max-w-[36rem]"}`}>
          <div className="glass gradient-border rounded-[1.5rem] !bg-ink-950/75 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_40px_100px_-40px_rgba(0,0,0,0.95)] sm:p-8">
            <p className="eyebrow">{eyebrow}</p>
            <h2
              id={titleId}
              className="mt-4 font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-fg sm:text-[2.25rem]"
            >
              {title}
            </h2>
            {intro && <p className="mt-3 text-sm leading-relaxed text-fg-muted sm:text-base">{intro}</p>}
            <div className="mt-6">{children}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
