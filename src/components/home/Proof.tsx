import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { resume } from "@/data/resume";

/**
 * Problem solving.
 *
 * The one inverted band on the page. It exists for two reasons: this is the
 * part of the CV that separates him from other backend engineers, and after
 * four ruled sections on paper the page needs a change of ground to keep
 * scrolling from flattening out.
 *
 * The numbers are set in the display serif at the size the claim deserves —
 * and they are transcribed from the CV, not counted up in JavaScript. A
 * ticking counter makes a real number look like a decoration.
 */
export default function Proof() {
    return (
        <section id="proof" className="inverse mt-24 py-20 sm:mt-32 sm:py-28">
            <div className="shell">
                <SectionHead
                    index="05"
                    title="Problem solving"
                    lead="Five years of contest practice, and what it left behind."
                />

                {/* ── Volume ── */}
                <div className="mt-12 grid sm:mt-16 sm:grid-cols-3">
                    {resume.problemSolving.map((platform, i) => (
                        <Reveal
                            key={platform.platform}
                            delay={0.06 * i}
                            className="draw-divider py-8 sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0"
                        >
                            <a
                                href={platform.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block"
                            >
                                <p className="rise display text-[4rem] leading-none tnum sm:text-[5rem] lg:text-[6rem]">
                                    {platform.count}
                                </p>
                                <h3 className="heading mt-3 text-base transition-colors duration-300 group-hover:text-signal-text">
                                    {platform.platform}
                                    <span className="ml-2 font-mono text-[0.75rem] tracking-[0.01em] text-ink-3">
                                        @{platform.handle}
                                    </span>
                                </h3>
                                <p className="prose-measure mt-2 max-w-[30ch] text-sm">
                                    {platform.detail}
                                </p>
                            </a>
                        </Reveal>
                    ))}
                </div>

                {/* ── Placements ── */}
                <div className="mt-16 sm:mt-24">
                    <p className="label border-t border-rule pt-4">Contest record</p>

                    <ol className="mt-8">
                        {resume.achievements.map((item, i) => (
                            <Reveal
                                key={item.title}
                                as="li"
                                delay={0.03 * i}
                                className="draw-rule grid gap-x-8 gap-y-2 py-5 last:border-b last:border-rule sm:grid-cols-12 sm:items-baseline"
                            >
                                <h3 className="heading text-base sm:col-span-5 sm:text-lg">
                                    {item.title}{" "}
                                    <span className="tnum font-normal text-ink-4">
                                        {item.year}
                                    </span>
                                </h3>
                                <p className="prose-measure text-sm sm:col-span-7">
                                    {item.detail}
                                </p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
