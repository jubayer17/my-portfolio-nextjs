type Props = {
    items: readonly string[];
    /** Trim to the first n. The full stack lives on the deeper page. */
    limit?: number;
    className?: string;
};

/**
 * A stack, set as a ruled list rather than a joined string.
 *
 * Joining with "·" reads fine on one line and badly on two: the wrap leaves a
 * separator orphaned at the start of the second line. Giving each item its own
 * leading hairline wraps cleanly at any width, and matches how the capability
 * groups are already set — so a stack looks the same wherever it appears.
 */
export default function StackList({ items, limit, className = "" }: Props) {
    const shown = limit ? items.slice(0, limit) : items;

    return (
        <ul className={`flex flex-wrap gap-y-1.5 ${className}`}>
            {shown.map((item) => (
                <li
                    key={item}
                    // Set in the mono at its real casing. Upper-casing a stack
                    // turns "Next.js" into "NEXT.JS" and "PostgreSQL" into
                    // "POSTGRESQL" — names these tools are never written in,
                    // and the surest way to make a list of them look generated.
                    className="mr-3 border-l border-rule pl-2.5 font-mono text-[0.75rem] leading-none tracking-[0.01em] text-ink-3"
                >
                    {item}
                </li>
            ))}
        </ul>
    );
}
