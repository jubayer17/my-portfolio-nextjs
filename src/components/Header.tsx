"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { resume } from "@/data/resume";
import { useTheme } from "@/components/providers/ThemeProvider";

const NAV = [
    { label: "Index", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
];

export default function Header() {
    const pathname = usePathname();
    const { darkMode, mounted, toggleDarkMode } = useTheme();

    /**
     * Panel state is the route it was opened on, not a boolean. Navigating
     * therefore closes it for free — no route-change effect calling setState,
     * and no cascading render on every navigation.
     */
    const [openedOn, setOpenedOn] = useState<string | null>(null);
    const open = openedOn === pathname;

    const railRef = useRef<HTMLElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    /**
     * The rail retracts when the reader is moving down the page and returns
     * the moment they move back up — navigation is there when it is being
     * looked for and out of the way when it is not.
     *
     * Both the retraction and the progress rule are written straight to the
     * DOM from inside a rAF. Routing them through state would re-render the
     * header on every scroll frame for two values React never needs to know.
     */
    useEffect(() => {
        const rail = railRef.current;
        if (!rail) return;

        let last = window.scrollY;
        let ticking = false;

        const update = () => {
            ticking = false;
            const y = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;

            if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${
                    max > 0 ? Math.min(y / max, 1) : 0
                })`;
            }

            // Past the masthead, and moving down by enough to be deliberate.
            const hide = y > 160 && y > last + 4;
            rail.dataset.hidden = hide ? "true" : "false";
            rail.dataset.scrolled = y > 12 ? "true" : "false";

            last = y;
        };

        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    const close = useCallback(() => setOpenedOn(null), []);

    /** While the panel is open it owns the page: no scroll behind it, Escape
     *  dismisses it, and Tab cannot walk out into the document underneath. */
    useEffect(() => {
        if (!open) return;

        const { body } = document;
        const previousOverflow = body.style.overflow;
        body.style.overflow = "hidden";

        const panel = panelRef.current;
        panel?.querySelector<HTMLElement>("a, button")?.focus();

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpenedOn(null);
                menuButtonRef.current?.focus();
                return;
            }
            if (e.key !== "Tab" || !panel) return;

            const focusables = panel.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled])'
            );
            if (focusables.length === 0) return;

            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            body.style.overflow = previousOverflow;
        };
    }, [open]);

    return (
        <>
            <a
                href="#content"
                className="nav-item sr-only bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80]"
            >
                Skip to content
            </a>

            <header
                ref={railRef}
                data-hidden="false"
                data-scrolled="false"
                className="group/rail fixed inset-x-0 top-0 z-50 h-[var(--rail)] bg-paper transition-[transform,border-color] duration-500 [transition-timing-function:var(--ease)] data-[hidden=true]:-translate-y-full data-[scrolled=true]:border-b data-[scrolled=true]:border-rule"
            >
                <div className="shell flex h-full items-center justify-between gap-4">
                    {/* ── Signature ── */}
                    <Link
                        href="/"
                        className="nav-item group/sig flex shrink-0 items-baseline gap-2.5 font-medium text-ink"
                    >
                        <span>{resume.person.name}</span>
                        <span
                            aria-hidden="true"
                            className="hidden text-ink-3 transition-colors duration-300 group-hover/sig:text-signal-text sm:inline"
                        >
                            / {resume.person.role}
                        </span>
                    </Link>

                    {/* ── Desktop index ── */}
                    <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
                        {NAV.map((item) => {
                            const active = isActive(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className="nav-item flex items-center gap-2 transition-colors duration-300 hover:text-ink"
                                    style={active ? { color: "var(--ink)" } : undefined}
                                >
                                    <span
                                        aria-hidden="true"
                                        className="h-[5px] w-[5px] transition-opacity duration-300"
                                        style={{
                                            background: "var(--signal)",
                                            opacity: active ? 1 : 0,
                                        }}
                                    />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="flex shrink-0 items-center gap-5">
                        <button
                            type="button"
                            onClick={toggleDarkMode}
                            className="nav-item transition-colors duration-300 hover:text-ink"
                            aria-label={
                                darkMode ? "Switch to light theme" : "Switch to dark theme"
                            }
                        >
                            {/* Reserve the width before mount so resolving the theme
                                does not shift the rail's contents sideways. */}
                            <span className="inline-block min-w-[3.25rem] text-right">
                                {mounted ? (darkMode ? "Light" : "Dark") : ""}
                            </span>
                        </button>

                        <button
                            ref={menuButtonRef}
                            type="button"
                            onClick={() => setOpenedOn(open ? null : pathname)}
                            aria-expanded={open}
                            aria-controls="nav-panel"
                            className="nav-item font-medium text-ink md:hidden"
                        >
                            {open ? "Close" : "Menu"}
                        </button>
                    </div>
                </div>

                {/* Reading position. A single hairline, and the only place in the
                    rail the signal colour appears. */}
                <div
                    ref={progressRef}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left"
                    style={{ background: "var(--signal)", transform: "scaleX(0)" }}
                />
            </header>

            {/* ── Mobile index ──
                A full sheet rather than a dropdown: at this size the index is
                the whole screen's job, and the larger targets are easier to hit. */}
            <div
                id="nav-panel"
                ref={panelRef}
                hidden={!open}
                className="fixed inset-0 z-40 flex flex-col bg-paper pt-[var(--rail)] md:hidden"
            >
                <nav
                    aria-label="Primary"
                    className="flex flex-1 flex-col justify-center gap-1 px-[var(--gutter)]"
                >
                    {NAV.map((item, i) => {
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={close}
                                aria-current={active ? "page" : undefined}
                                className="display flex items-baseline gap-4 border-b border-rule py-5 text-[2.5rem]"
                                style={{
                                    color: active ? "var(--signal-text)" : "var(--ink)",
                                    ...(open
                                        ? ({
                                              animation: `fade-up 0.5s var(--ease) both`,
                                              animationDelay: `${0.04 * i + 0.04}s`,
                                          } as const)
                                        : {}),
                                }}
                            >
                                <span className="label w-7 shrink-0 text-ink-4">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule px-[var(--gutter)] py-6">
                    <a href={`mailto:${resume.person.email}`} className="meta break-anywhere">
                        {resume.person.email}
                    </a>
                    <a
                        href={resume.person.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-item text-signal-text"
                    >
                        Résumé ↓
                    </a>
                </div>
            </div>
        </>
    );
}
