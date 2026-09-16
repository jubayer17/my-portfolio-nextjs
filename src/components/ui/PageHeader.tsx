import type { CSSProperties } from "react";

type Props = {
    /** Left side of the dateline — what this page is. */
    kicker: string;
    /** Right side — a count, a status, a place. Keep it factual. */
    meta?: string;
    title: string;
    lead?: string;
};

/**
 * The interior-page equivalent of the home masthead: same dateline rule, same
 * serif title, same entrance. Repeating it is what makes /work and /projects
 * feel like sections of one publication rather than three separate templates.
 */
export default function PageHeader({ kicker, meta, title, lead }: Props) {
    return (
        <header className="shell pt-10 sm:pt-14">
            <div
                className="enter-fade flex items-baseline justify-between gap-6 border-b border-rule pb-3"
                style={{ "--delay": "0s" } as CSSProperties}
            >
                <p className="label label-ink">{kicker}</p>
                {meta && <p className="label">{meta}</p>}
            </div>

            <h1 className="page-title mask enter-mask mt-6 sm:mt-8">
                <span>{title}</span>
            </h1>

            {lead && (
                <p
                    className="enter-fade prose-measure mt-6 text-[0.9375rem] sm:mt-8 sm:text-base"
                    style={{ "--delay": "0.3s" } as CSSProperties}
                >
                    {lead}
                </p>
            )}
        </header>
    );
}
