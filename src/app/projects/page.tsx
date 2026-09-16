import Reveal from "@/components/motion/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import Capture from "@/components/ui/Capture";
import { resume, visibleProjects } from "@/data/resume";

export const metadata = {
    title: "Projects",
    description:
        "Multi-tenant ERP, retail POS, e-learning platforms, a job marketplace and e-commerce storefronts built by Jubayer Ahmed with Django, NestJS, Next.js and PostgreSQL.",
};

/**
 * Every project, at length.
 *
 * One entry per screen-ish, not a grid: a grid of seven equal tiles says all
 * seven matter equally and gives none of them room to explain itself. The
 * identity column is sticky, so the name and stack of whatever is being read
 * stay on screen next to its detail.
 */
export default function ProjectsPage() {
    return (
        <main id="content" className="pb-24 sm:pb-32">
            <PageHeader
                kicker="Projects"
                meta={`${visibleProjects.length} entries`}
                title="Projects"
                lead="Platforms built at work and on my own — what each one had to do, and what I built to make it do it."
            />

            <div className="shell mt-16 sm:mt-24">
                {visibleProjects.map((project, i) => (
                    <article
                        key={project.slug}
                        id={project.slug}
                        className="grid scroll-mt-24 gap-x-8 gap-y-8 border-t border-rule py-12 last:border-b sm:py-16 lg:grid-cols-12"
                    >
                        {/* ── Identity ── */}
                        <Reveal className="lg:col-span-4">
                            <div className="lg:sticky lg:top-[calc(var(--rail)+2.5rem)]">
                                <div className="flex items-baseline gap-4">
                                    <span className="label tnum">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="label">{project.category}</span>
                                </div>

                                <h2 className="display mt-4 text-[2.25rem] sm:text-[3rem]">
                                    {project.title}
                                </h2>

                                <p className="mt-3 text-[0.9375rem] text-ink-2">
                                    {project.tagline}
                                </p>

                                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                                    {project.links.map((link) => (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="link nav-item text-signal-text"
                                        >
                                            {link.label} ↗
                                        </a>
                                    ))}
                                    {project.links.length === 0 && project.note && (
                                        <p className="meta">{project.note}</p>
                                    )}
                                </div>

                                <ul className="mt-8 flex flex-wrap gap-y-2">
                                    {project.stack.map((tech) => (
                                        <li
                                            key={tech}
                                            className="mr-4 border-l border-rule pl-3 text-sm leading-tight text-ink-2"
                                        >
                                            {tech}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>

                        {/* ── Substance ── */}
                        <div className="lg:col-span-7 lg:col-start-6">
                            {project.images && project.images.length > 0 && (
                                <Reveal className="mb-10 space-y-8">
                                    {project.images.map((image, index) => (
                                        <Capture
                                            key={image.src}
                                            image={image}
                                            priority={i === 0 && index === 0}
                                        />
                                    ))}
                                </Reveal>
                            )}

                            <Reveal>
                                <p className="prose-measure text-base text-ink sm:text-lg">
                                    {project.description}
                                </p>
                            </Reveal>

                            <ul className="mt-8">
                                {project.bullets.map((bullet, index) => (
                                    <Reveal
                                        key={bullet}
                                        as="li"
                                        delay={0.03 * index}
                                        className="prose-measure border-t border-rule py-4 text-[0.9375rem] last:border-b"
                                    >
                                        {bullet}
                                    </Reveal>
                                ))}
                            </ul>
                        </div>
                    </article>
                ))}
            </div>

            <section className="shell mt-16 sm:mt-24">
                <div className="flex flex-wrap items-center gap-6 border-t border-rule pt-8">
                    <p className="prose-measure max-w-[32ch] text-[0.9375rem]">
                        Roles, responsibilities, and the rest of the production work are
                        listed on the career page.
                    </p>
                    <a href={`mailto:${resume.person.email}`} className="btn btn-solid">
                        Get in touch
                    </a>
                </div>
            </section>
        </main>
    );
}
