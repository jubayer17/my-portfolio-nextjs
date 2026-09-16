import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import StackList from "@/components/ui/StackList";
import { resume } from "@/data/resume";

/**
 * Experience.
 *
 * A ledger, not a timeline: no connector line, no dots, no collapsed panels
 * that hide the dates behind a click. Every role shows its range, title,
 * employer, and stack at rest, because the person most likely to read this
 * section is scanning it for exactly those four things.
 */
export default function Career() {
    return (
        <section id="career" className="shell pt-20 sm:pt-28">
            <SectionHead
                index="02"
                title="Experience"
                action={{ label: "Full career", href: "/work" }}
            />

            <ol className="mt-10 sm:mt-12">
                {resume.experience.map((role, i) => {
                    const current = role.range.end === "Present";

                    return (
                        <Reveal
                            key={`${role.company}-${role.role}`}
                            as="li"
                            delay={0.04 * i}
                            className="draw-rule grid gap-4 py-7 last:border-b last:border-rule sm:py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8"
                        >
                            {/* Range */}
                            <p className="label tnum flex items-center gap-2 lg:col-span-2">
                                {current && (
                                    <span
                                        aria-hidden="true"
                                        className="h-[5px] w-[5px] shrink-0"
                                        style={{ background: "var(--signal)" }}
                                    />
                                )}
                                <span>
                                    {role.range.start} — {role.range.end}
                                </span>
                            </p>

                            {/* Role */}
                            <div className="lg:col-span-4">
                                <h3 className="heading text-lg sm:text-xl">{role.role}</h3>
                                <p className="mt-1.5 text-sm text-ink-2">
                                    {role.companyUrl ? (
                                        <a
                                            href={role.companyUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="link"
                                        >
                                            {role.company}
                                        </a>
                                    ) : (
                                        role.company
                                    )}
                                </p>

                            </div>

                            {/* Substance */}
                            <div className="lg:col-span-6">
                                <p className="prose-measure text-[0.9375rem]">{role.summary}</p>
                                <StackList items={role.stack} className="mt-4" />
                            </div>
                        </Reveal>
                    );
                })}
            </ol>
        </section>
    );
}
