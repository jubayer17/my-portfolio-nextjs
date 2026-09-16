import ContactForm from "@/components/ui/ContactForm";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/motion/Reveal";
import { resume } from "@/data/resume";

export const metadata = {
    title: "Contact",
    description: `Get in touch with ${resume.person.name} — ${resume.person.role} in ${resume.person.location}. Open to full-time roles and freelance work.`,
};

export default function ContactPage() {
    const { person } = resume;

    const channels = [
        { label: "Email", value: person.email, href: `mailto:${person.email}` },
        { label: "Phone", value: person.phone, href: person.phoneHref },
        { label: "WhatsApp", value: person.phone, href: person.whatsapp, external: true },
        { label: "Location", value: `${person.location} · GMT+6` },
    ];

    return (
        <main id="content" className="pb-24 sm:pb-32">
            <PageHeader
                kicker="Contact"
                meta="Open to work"
                title="Get in touch"
                lead="Full-time roles, freelance projects, or a question about the work."
            />

            <div className="shell mt-16 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-8">
                {/* ── Direct channels ── */}
                <Reveal className="lg:col-span-4">
                    <h2 className="label border-t border-rule pt-4">Direct</h2>

                    <dl className="mt-6">
                        {channels.map((channel) => (
                            <div
                                key={channel.label}
                                className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5"
                            >
                                <dt className="label shrink-0">{channel.label}</dt>
                                <dd className="break-anywhere text-right text-sm text-ink-2">
                                    {channel.href ? (
                                        <a
                                            href={channel.href}
                                            target={channel.external ? "_blank" : undefined}
                                            rel={
                                                channel.external
                                                    ? "noopener noreferrer"
                                                    : undefined
                                            }
                                            className="link"
                                        >
                                            {channel.value}
                                        </a>
                                    ) : (
                                        channel.value
                                    )}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <h2 className="label mt-12 border-t border-rule pt-4">Profiles</h2>
                    <ul className="mt-6">
                        {person.links.map((link) => (
                            <li key={link.href} className="border-b border-rule py-3.5">
                                <a
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link flex items-baseline justify-between gap-4 text-sm text-ink-2"
                                >
                                    <span>{link.label}</span>
                                    <span aria-hidden="true" className="text-ink-4">
                                        ↗
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                {/* ── Form ── */}
                <Reveal delay={0.06} className="lg:col-span-7 lg:col-start-6">
                    <h2 className="label border-t border-rule pt-4">Or write to me</h2>
                    <ContactForm />
                </Reveal>
            </div>
        </main>
    );
}
