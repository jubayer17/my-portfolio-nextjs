import Image from "next/image";

import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import SectionHead from "@/components/ui/SectionHead";
import { resume } from "@/data/resume";

/**
 * Profile.
 *
 * Asymmetric on purpose: the portrait holds a narrow left column and stays
 * put while the text scrolls past it, so the reader has a face to attach the
 * first-person voice to for the whole section. The lead sentence is set at
 * statement size and does the job a section heading would otherwise do.
 */
export default function Profile() {
    const { about, education } = resume;

    return (
        <section id="profile" className="shell pt-20 sm:pt-28">
            <SectionHead index="01" title="Profile" />

            <div className="mt-10 grid gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-8">
                <Reveal className="lg:col-span-4">
                    <div className="lg:sticky lg:top-[calc(var(--rail)+2.5rem)]">
                        <figure className="figure portrait parallax wipe">
                            <div className="relative aspect-[4/5]">
                                {/* Scaled up inside its frame: the source is a
                                    near-square full-length shot against a busy
                                    floral background, and cropping in tightens
                                    it to a portrait instead of a scene. */}
                                <Image
                                    src={about.portrait.src}
                                    alt={about.portrait.alt}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 420px"
                                    className="object-cover object-top"
                                />
                            </div>
                        </figure>

                    </div>
                </Reveal>

                <div className="lg:col-span-7 lg:col-start-6">
                    <SplitText
                        text={about.lead}
                        className="statement max-w-[26ch] text-[1.375rem] sm:text-[1.75rem] lg:text-[2rem]"
                    />

                    <div className="mt-8 space-y-5">
                        {about.paragraphs.map((paragraph, i) => (
                            <Reveal key={paragraph} delay={0.05 * i}>
                                <p className="prose-measure text-[0.9375rem] sm:text-base">
                                    {paragraph}
                                </p>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal delay={0.1}>
                        <dl className="mt-12 border-t border-rule pt-4">
                            <dt className="label">Education</dt>
                            <dd className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                                <span className="heading text-base sm:text-lg">
                                    {education.school}
                                </span>
                                <span className="label tnum shrink-0">
                                    {education.range.start} — {education.range.end}
                                </span>
                            </dd>
                            <dd className="mt-1 text-sm text-ink-3">
                                {education.degree} · {education.grade}
                            </dd>
                        </dl>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
