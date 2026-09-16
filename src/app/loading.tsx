/**
 * Route-change placeholder.
 *
 * Deliberately almost nothing: a rule and a word. Skeleton blocks pretending
 * to be the page that is about to arrive read worse than an honest label,
 * and they flash on fast connections where the real page lands first.
 */
export default function Loading() {
    return (
        <main id="content" className="shell py-20" aria-busy="true" aria-live="polite">
            <p className="label border-b border-rule pb-3">Loading</p>
            <span className="sr-only">Loading…</span>
        </main>
    );
}
