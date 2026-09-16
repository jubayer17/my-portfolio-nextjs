import Link from "next/link";

import { resume } from "@/data/resume";

/**
 * The masthead.
 *
 * One idea: the name is the page's largest object, set edge to edge like the
 * title of a printed journal, and everything below it is annotation. There is
 * no portrait, no greeting, and no rotating job title — the name, the claim,
 * and four lines of fact are the whole introduction.
 *
 * All of the entrance motion here is CSS keyframes rather than the scroll
 * reveal used further down: this block is above the fold and must not wait on
 * hydration or an observer callback before it is legible.
 */
export default function Masthead() {
    const { person, hero } = resume;

    return (
        <section aria-labelledby="masthead-name" className="shell pt-8 sm:pt-12">
            {/* ── Dateline ── */}
            <div
                className="enter-fade flex justify-end border-b border-rule pb-3"
                style={{ "--delay": "0s" } as React.CSSProperties}
            >
                {person.available && (
                    <p className="label flex items-center gap-2.5 whitespace-nowrap">
                        <span
                            aria-hidden="true"
                            className="h-[5px] w-[5px] shrink-0"
                            style={{ background: "var(--signal)" }}
                        />
                        <span>Open to work</span>
                    </p>
                )}
            </div>

            {/* ── Name ── */}
            <h1 id="masthead-name" className="masthead mask enter-mask mt-6 sm:mt-8">
                <span>{person.name}</span>
            </h1>

            {/* The rule carries a registration mark at the leading edge — the one
                place the signal colour appears before the reader meets a control. */}
            <div className="relative mt-5 border-t border-rule sm:mt-7">
                <span
                    aria-hidden="true"
                    className="enter-fade absolute -top-0.5 left-0 h-[3px] w-20"
                    style={
                        { background: "var(--signal)", "--delay": "0.55s" } as React.CSSProperties
                    }
                />
            </div>

            {/* ── Claim and facts ── */}
            <div className="grid gap-10 pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-7">
                    <p className="statement">
                        {hero.statement.map((line, i) => (
                            <span
                                key={line}
                                className="mask enter-mask"
                                style={{ "--delay": `${0.25 + i * 0.08}s` } as React.CSSProperties}
                            >
                                <span>{line}</span>
                            </span>
                        ))}
                    </p>

                    <p
                        className="enter-fade prose-measure mt-7 text-[0.9375rem] sm:text-base"
                        style={{ "--delay": "0.5s" } as React.CSSProperties}
                    >
                        {hero.support}
                    </p>

                    <div
                        className="enter-fade mt-9 flex flex-wrap items-center gap-3"
                        style={{ "--delay": "0.6s" } as React.CSSProperties}
                    >
                        <Link href="#work" className="btn btn-solid">
                            Selected work
                        </Link>
                        <a
                            href={person.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                        >
                            Résumé ↓
                        </a>
                    </div>
                </div>

                {/* Four facts, ruled like a spec sheet. Deliberately not stat
                    tiles: no counters, no icons, nothing to read twice. */}
                <dl
                    className="enter-fade lg:col-span-4 lg:col-start-9"
                    style={{ "--delay": "0.55s" } as React.CSSProperties}
                >
                    {hero.spec.map((row) => (
                        <div
                            key={row.label}
                            className="flex items-baseline justify-between gap-6 border-t border-rule py-3 last:border-b"
                        >
                            <dt className="label shrink-0">{row.label}</dt>
                            <dd className="text-right text-sm text-ink-2">{row.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
