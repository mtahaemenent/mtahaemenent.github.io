/**
 * One document-level listener drives the cursor spotlight on every
 * `.spot` card (styles in index.css): it writes the pointer position,
 * relative to the card under the cursor, into --mx / --my. Mouse and
 * trackpad only; touch devices never see the effect, so it isn't attached.
 */
export function installSpotlight() {
  if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) return () => {};
  const onMove = (e) => {
    const card = e.target instanceof Element ? e.target.closest(".spot") : null;
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  return () => document.removeEventListener("pointermove", onMove);
}
