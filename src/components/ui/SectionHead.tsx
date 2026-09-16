import Link from "next/link";

import SplitText from "@/components/motion/SplitText";

type Props = {
    /** Two-digit index. The page reads as a numbered register. */
    index: string;
    title: string;
    /** One line of framing, set at statement size. Omit where the content
     *  below already explains itself — most sections do. */
    lead?: string;
    action?: { label: string; href: string };
};

/**
 * Every section opens the same way: a ruled line, a numbered mono label, and
 * an optional exit to the deeper page. The repetition is the point — it is
 * the spine the varied section layouts hang off.
 */
export default function SectionHead({ index, title, lead, action }: Props) {
    return (
        <header className="border-t border-rule pt-4">
            <div className="flex items-baseline justify-between gap-6">
                {/* A real h2, styled as a mono label. The register number and its
                    slash are decoration, so they are hidden from the accessible
                    name — the heading reads "Profile", not "01 / Profile". */}
                <h2 className="label">
                    <span aria-hidden="true" style={{ color: "var(--signal-text)" }}>
                        {index}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-ink-4">
                        /
                    </span>
                    <span className="text-ink">{title}</span>
                </h2>

                {action && (
                    <Link
                        href={action.href}
                        className="link nav-item shrink-0 hover:text-ink"
                    >
                        {action.label} →
                    </Link>
                )}
            </div>

            {lead && (
                <div className="mt-8 sm:mt-10">
                    <SplitText
                        text={lead}
                        className="statement max-w-[22ch] sm:max-w-[26ch]"
                    />
                </div>
            )}
        </header>
    );
}
