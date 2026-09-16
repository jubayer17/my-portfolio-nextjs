import Link from "next/link";

import Reveal from "@/components/motion/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import StackList from "@/components/ui/StackList";
import { resume } from "@/data/resume";

export const metadata = {
    title: "Work",
    description:
        "Engineering roles, production responsibilities, education, and certifications for Jubayer Ahmed — software engineer at GeekSSort, Dhaka.",
};

/**
 * The full career record.
 *
 * Home shows one line per role; this page shows every responsibility, because
 * the person who clicks through to it has already decided they want the
 * detail. The left column holds the employer and stays put while its
 * responsibilities scroll, so context never leaves the screen mid-role.
 */
export default function WorkPage() {
    const { experience, education, certifications } = resume;

    return (
        <main id="content" className="pb-24 sm:pb-32">
            <PageHeader
                kicker="Career"
                meta={`${experience.length} roles · since ${resume.person.since}`}
                title="Work"
                lead="Three roles across two companies, from a remote trainee programme to backend architecture on production ERP, retail, and e-learning platforms."
            />

            {/* ── Roles ── */}
            <section aria-labelledby="roles" className="shell mt-16 sm:mt-24">
                <h2 id="roles" className="label border-t border-rule pt-4">
                    Professional experience
                </h2>

                <ol className="mt-10">
                    {experience.map((role, i) => {
                        const current = role.range.end === "Present";

                        return (
                            <Reveal
                                key={`${role.company}-${role.role}`}
                                as="li"
                                delay={0.04 * i}
                                className="grid gap-x-8 gap-y-6 border-t border-rule py-10 last:border-b sm:py-14 lg:grid-cols-12"
                            >
                                <div className="lg:col-span-4">
                                    <div className="lg:sticky lg:top-[calc(var(--rail)+2.5rem)]">
                                        <p className="label tnum flex items-center gap-2">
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

                                        <h3 className="display mt-4 text-[2rem] sm:text-[2.5rem]">
                                            {role.company}
                                        </h3>

                                        <p className="heading mt-3 text-base text-ink-2">
                                            {role.role}
                                        </p>
                                        <p className="meta mt-2">
                                            {role.location} · {role.mode}
                                        </p>

                                        {role.companyUrl && (
                                            <a
                                                href={role.companyUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="link nav-item mt-4 inline-block hover:text-ink"
                                            >
                                                Company ↗
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="lg:col-span-8">
                                    <p className="prose-measure text-base text-ink sm:text-lg">
                                        {role.summary}
                                    </p>

                                    <ul className="mt-8">
                                        {role.highlights.map((highlight) => (
                                            <li
                                                key={highlight}
                                                className="prose-measure border-t border-rule py-4 text-[0.9375rem] last:border-b"
                                            >
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>

                                    <StackList items={role.stack} className="mt-6" />
                                </div>
                            </Reveal>
                        );
                    })}
                </ol>
            </section>

            {/* ── Education & certifications ── */}
            <section aria-labelledby="education" className="shell mt-20 sm:mt-28">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-6">
                        <h2 id="education" className="label border-t border-rule pt-4">
                            Education
                        </h2>

                        <Reveal className="mt-8">
                            <p className="label tnum">
                                {education.range.start} — {education.range.end}
                            </p>
                            <h3 className="display mt-3 text-[1.875rem] sm:text-[2.25rem]">
                                {education.school}
                            </h3>
                            <p className="mt-3 text-base text-ink-2">{education.degree}</p>
                            <p className="meta mt-2">{education.grade}</p>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-5 lg:col-start-8">
                        <h2 className="label border-t border-rule pt-4">Certifications</h2>

                        <ul className="mt-8">
                            {certifications.map((cert, i) => (
                                <Reveal
                                    key={cert.title}
                                    as="li"
                                    delay={0.03 * i}
                                    className="border-t border-rule py-4 first:border-t-0 first:pt-0"
                                >
                                    <p className="text-[0.9375rem] text-ink">{cert.title}</p>
                                    <p className="meta mt-1.5">{cert.issuer}</p>
                                </Reveal>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── Exit ── */}
            <section className="shell mt-20 sm:mt-28">
                <div className="flex flex-wrap items-center gap-4 border-t border-rule pt-8">
                    <Link href="/projects" className="btn btn-solid">
                        See the projects
                    </Link>
                    <a
                        href={resume.person.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                    >
                        Résumé ↓
                    </a>
                </div>
            </section>
        </main>
    );
}
