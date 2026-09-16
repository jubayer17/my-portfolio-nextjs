import Link from "next/link";

import { resume } from "@/data/resume";

const PAGES = [
    { label: "Index", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
];

/**
 * The footer, set as three ruled columns: who, where to go next, where else to
 * find him. Deliberately the quietest thing on the page — by the time a reader
 * is here the argument has been made.
 *
 * The columns sit at 1–4, 6–7 and 9–12 of the page grid rather than filling it
 * edge to edge: the gaps are what keep four short lists from reading as a
 * sitemap.
 */
export default function Footer() {
    const { person } = resume;
    const year = new Date().getFullYear();

    return (
        <footer className="mt-auto border-t border-rule">
            <div className="shell grid gap-x-8 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-12 sm:py-16">
                {/* ── Identity ── */}
                <div className="lg:col-span-4">
                    <p className="heading text-lg">{person.name}</p>
                    <p className="meta mt-1">
                        {person.role} — {person.location}
                    </p>

                    <ul className="mt-6 space-y-2">
                        <li>
                            <a
                                href={`mailto:${person.email}`}
                                className="link break-anywhere text-sm text-ink-2"
                            >
                                {person.email}
                            </a>
                        </li>
                        <li>
                            <a href={person.phoneHref} className="link tnum text-sm text-ink-2">
                                {person.phone}
                            </a>
                        </li>
                    </ul>
                </div>

                {/* ── Pages ── */}
                <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
                    <p className="label border-t border-rule pt-3">Index</p>
                    <ul className="mt-4 space-y-2">
                        {PAGES.map((p) => (
                            <li key={p.href}>
                                <Link href={p.href} className="link text-sm text-ink-2">
                                    {p.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* ── Profiles ── */}
                <div className="lg:col-span-4 lg:col-start-9">
                    <p className="label border-t border-rule pt-3">Elsewhere</p>
                    <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
                        {person.links.map((l) => (
                            <li key={l.href}>
                                <a
                                    href={l.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link text-sm text-ink-2"
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a
                                href={person.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link text-sm text-ink-2"
                            >
                                Résumé
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* ── Sign-off ── */}
            <div className="shell flex flex-col gap-3 border-t border-rule py-6 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="meta">
                    © {year} {person.name}
                </p>

                <div className="flex items-baseline gap-6">
                    <p className="label">GMT+6</p>
                    <a href="#content" className="link label hover:text-ink">
                        Top ↑
                    </a>
                </div>
            </div>
        </footer>
    );
}
