import Link from "next/link";

import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import { resume } from "@/data/resume";

/**
 * The close.
 *
 * The address is the largest thing in the section because it is the only
 * thing being asked for. Everything else — form, phone, profiles — is one
 * line of mono underneath it.
 */
export default function Contact() {
    const { person } = resume;

    return (
        <section id="contact" className="shell scroll-mt-24 py-24 sm:py-32">
            <div className="flex items-baseline justify-between gap-6 border-t border-rule pt-4">
                <h2 className="label">
                    <span aria-hidden="true" style={{ color: "var(--signal-text)" }}>
                        06
                    </span>
                    <span aria-hidden="true" className="mx-2 text-ink-4">
                        /
                    </span>
                    <span className="text-ink">Contact</span>
                </h2>
                <p className="label">GMT+6</p>
            </div>

            <SplitText
                text="Open to full-time roles and freelance work."
                className="statement mt-10 max-w-[20ch] sm:mt-12"
            />

            <Reveal delay={0.06}>
                <a
                    href={`mailto:${person.email}`}
                    className="link display break-anywhere mt-8 block text-[clamp(1.75rem,6.4vw,5rem)] leading-[1.05] sm:mt-10"
                >
                    <span className="mask-scroll">
                        <span>{person.email}</span>
                    </span>
                </a>
            </Reveal>

            <Reveal delay={0.1}>
                <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-rule pt-6 sm:mt-16">
                    <Link href="/contact" className="btn btn-solid">
                        Send a message
                    </Link>

                    <a href={person.phoneHref} className="link nav-item hover:text-ink">
                        {person.phone}
                    </a>

                    {person.links.slice(0, 2).map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link label hover:text-ink"
                        >
                            {l.label} ↗
                        </a>
                    ))}
                </div>
            </Reveal>
        </section>
    );
}
