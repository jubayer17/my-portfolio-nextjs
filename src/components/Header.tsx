"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const PAGES = [
    { href: "/projects", label: "Projects" },
    { href: "/work", label: "Work" },
    { href: "/contact", label: "Contact" },
];

/** How far the page has to move before the bar answers, in pixels. */
const NOTICE = 6;

/**
 * The header stands at the top of the page and scrolls away with it. When the
 * reader scrolls back up, a small bar comes down, so that writing to me is never
 * far away.
 */
export default function Header({ name, resumeUrl }: { name: string; resumeUrl: string }) {
    const path = usePathname();
    /** The page on which the reader last turned back, if any. */
    const [turned, setTurned] = useState<string>();

    useEffect(() => {
        let last = window.scrollY;
        const look = () => {
            const y = window.scrollY;
            if (Math.abs(y - last) < NOTICE) return;
            // A link or the back button jumps further than a window; that is not turning back.
            const up = y < last && last - y < window.innerHeight;
            setTurned(up && y > window.innerHeight * 0.9 ? path : undefined);
            last = y;
        };
        window.addEventListener("scroll", look, { passive: true });
        return () => window.removeEventListener("scroll", look);
    }, [path]);

    return (
        <>
            <header className="top">
                {/* On the first page the name is already the largest thing in view. */}
                {path === "/" ? <span /> : <Link href="/">{name}</Link>}
                <nav aria-label="Pages">
                    {PAGES.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            aria-current={path === href ? "page" : undefined}
                        >
                            {label}
                        </Link>
                    ))}
                    <a className="top-cv" href={resumeUrl} target="_blank" rel="noopener">
                        Resume
                    </a>
                </nav>
            </header>
            <div className={turned === path ? "bar on" : "bar"}>
                <Link href="/">{name}</Link>
                <nav aria-label="Shortcuts">
                    <Link href="/contact">Contact</Link>
                    <a href={resumeUrl} target="_blank" rel="noopener">
                        Resume
                    </a>
                </nav>
            </div>
        </>
    );
}
