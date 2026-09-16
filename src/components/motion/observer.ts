/**
 * Fallback reveal driver, for browsers without scroll-progress timelines.
 *
 * Where `animation-timeline: view()` exists, the CSS owns the whole effect and
 * this file does nothing at all — no observer is constructed and no element is
 * ever touched. That is the common path now; everything here is the safety net
 * underneath it.
 *
 * The net still has to behave the same way: reveals repeat. The observer
 * therefore toggles in both directions rather than unobserving on first
 * intersection, so a block that scrolls off and comes back plays again.
 */

/** Cached: CSS.supports is not free, and this is asked once per revealed node. */
let hasViewTimeline: boolean | null = null;

export function supportsScrollTimeline(): boolean {
    if (hasViewTimeline !== null) return hasViewTimeline;
    hasViewTimeline =
        typeof CSS !== "undefined" &&
        typeof CSS.supports === "function" &&
        CSS.supports("animation-timeline: view()");
    return hasViewTimeline;
}

let observer: IntersectionObserver | null = null;

function shared(): IntersectionObserver {
    if (observer) return observer;

    observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                const el = entry.target as HTMLElement;
                // Both directions. A block that leaves the viewport returns to
                // its "out" state so that coming back replays the entrance.
                el.dataset.reveal = entry.isIntersecting ? "in" : "";
            }
        },
        {
            // Asymmetric on purpose: bring blocks in a little before the fold,
            // but only reset them once they are well clear of it, so a reveal
            // never re-triggers under the reader's own eye.
            rootMargin: "-8% 0px -8% 0px",
            threshold: 0,
        }
    );

    return observer;
}

/**
 * Starts watching `el`. Returns a cleanup that stops watching it — React
 * Strict Mode mounts effects twice, and unobserving on the first teardown
 * keeps the observer's target list from doubling.
 */
export function observeReveal(el: Element | null): () => void {
    if (!el) return () => {};

    // The CSS is already driving this element off the scroll position.
    if (supportsScrollTimeline()) return () => {};

    // No observer support, or motion is unwanted: show it and leave it alone.
    if (
        typeof IntersectionObserver === "undefined" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        (el as HTMLElement).dataset.reveal = "in";
        return () => {};
    }

    const io = shared();
    io.observe(el);
    return () => io.unobserve(el);
}
