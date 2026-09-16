"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import StackList from "@/components/ui/StackList";
import { featuredProjects } from "@/data/resume";

/** Frame geometry, shared by the follow loop and the element it positions. */
const FRAME_WIDTH = 384;
const EDGE = 24;

/**
 * Selected work.
 *
 * The list is the design. Titles are set large in the serif and ruled apart,
 * so the section reads as an index of named things rather than a wall of
 * cards — a card grid would give five equal boxes and no hierarchy at all.
 *
 * On a fine pointer, hovering a row brings its screenshot up in a frame that
 * follows the cursor. That is the whole reason the row layout can stay this
 * sparse: the picture is available on demand instead of permanently occupying
 * space next to every title. On touch, where there is no hover to reveal it,
 * the same image is simply placed inline under the row.
 */
export default function Work() {
    const [active, setActive] = useState<number | null>(null);
    const listRef = useRef<HTMLOListElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);

    /** Pointer target, current position, and the last frame's x — all kept in
     *  refs. This loop runs at 60fps; none of it belongs in React state. */
    const pointer = useRef({ tx: 0, ty: 0, x: 0, y: 0, lastX: 0 });
    const rafRef = useRef(0);
    const [enabled, setEnabled] = useState(false);

    // The frame is for fine pointers only, and only when motion is welcome.
    useEffect(() => {
        const query = window.matchMedia(
            "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
        );
        const sync = () => setEnabled(query.matches);
        sync();
        query.addEventListener("change", sync);
        return () => query.removeEventListener("change", sync);
    }, []);

    useEffect(() => {
        if (!enabled) return;
        const list = listRef.current;
        if (!list) return;

        const onMove = (e: PointerEvent) => {
            pointer.current.tx = e.clientX;
            pointer.current.ty = e.clientY;
        };

        const tick = () => {
            const p = pointer.current;
            // Critically damped follow. The lag is the effect: the frame
            // arrives a beat after the cursor, which reads as weight.
            p.x += (p.tx - p.x) * 0.12;
            p.y += (p.ty - p.y) * 0.12;

            const velocity = p.x - p.lastX;
            p.lastX = p.x;
            const tilt = Math.max(-5, Math.min(5, velocity * 0.4));

            if (frameRef.current) {
                // Opened to the right of the cursor rather than centred on it,
                // so the frame never sits on top of the title being pointed at,
                // and clamped to the viewport so it cannot hang off the edge on
                // the rightmost column.
                const left = Math.min(
                    Math.max(p.x + 32, EDGE),
                    window.innerWidth - FRAME_WIDTH - EDGE
                );
                frameRef.current.style.transform = `translate3d(${left}px, ${p.y}px, 0) translateY(-50%) rotate(${tilt}deg)`;
            }
            rafRef.current = requestAnimationFrame(tick);
        };

        list.addEventListener("pointermove", onMove);
        rafRef.current = requestAnimationFrame(tick);

        return () => {
            list.removeEventListener("pointermove", onMove);
            cancelAnimationFrame(rafRef.current);
        };
    }, [enabled]);

    /**
     * Keyboard activation has no pointer behind it. Without this the frame
     * would open at its initialised position — translate(-50%,-50%) of (0,0),
     * i.e. tucked into the top-left corner over the header — the first time a
     * row was reached with Tab rather than the mouse. Park it on the row being
     * focused, and jump rather than glide there, since there is no cursor for
     * it to trail.
     */
    const activateByFocus = (index: number, el: HTMLElement) => {
        const rect = el.getBoundingClientRect();
        const p = pointer.current;
        // Left of the row's trailing edge, so the frame opens over the empty
        // middle of the row rather than off the side of the page.
        p.tx = p.x = p.lastX = rect.left + 200;
        p.ty = p.y = rect.top + rect.height / 2;
        setActive(index);
    };

    const activeProject = active === null ? null : featuredProjects[active];

    return (
        <section id="work" className="shell scroll-mt-24 pt-20 sm:pt-28">
            <SectionHead
                index="03"
                title="Selected work"
                lead="Platforms that run someone’s business every day."
                action={{ label: "All projects", href: "/projects" }}
            />

            <ol ref={listRef} className="mt-12 sm:mt-16" onPointerLeave={() => setActive(null)}>
                {featuredProjects.map((project, i) => {
                    const cover = project.images?.[0];

                    return (
                        <Reveal
                            key={project.slug}
                            as="li"
                            delay={0.03 * i}
                            className="draw-rule last:border-b last:border-rule"
                        >
                            <Link
                                href={`/projects#${project.slug}`}
                                className="row group block py-7 sm:py-9"
                                onPointerEnter={() => setActive(i)}
                                onFocus={(e) => activateByFocus(i, e.currentTarget)}
                                onBlur={() => setActive(null)}
                            >
                                <div className="row-move grid gap-x-8 gap-y-3 lg:grid-cols-12 lg:items-baseline">
                                    <span className="label row-marker lg:col-span-1">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>

                                    <h3 className="mask-scroll display text-[2.125rem] leading-[0.95] sm:text-[3rem] lg:col-span-5 lg:text-[3.5rem]">
                                        <span>{project.title}</span>
                                    </h3>

                                    <div className="lg:col-span-4">
                                        <p className="text-[0.9375rem] text-ink-2">
                                            {project.tagline}
                                        </p>
                                        <StackList
                                            items={project.stack}
                                            limit={3}
                                            className="mt-2.5"
                                        />
                                    </div>

                                    {/* Desktop only: with the category gone there is
                                        nothing to share a line with, and a lone arrow
                                        on its own row reads as a stray character. The
                                        whole row is the tap target on touch anyway. */}
                                    <div className="hidden lg:col-span-2 lg:flex lg:items-baseline lg:justify-end">
                                        <span
                                            aria-hidden="true"
                                            className="label text-ink-4 transition-transform duration-500 [transition-timing-function:var(--ease)] group-hover:translate-x-1"
                                        >
                                            →
                                        </span>
                                    </div>
                                </div>

                                {/* Touch and small screens: the capture goes inline,
                                    since there is no hover to summon it with. */}
                                {cover && (
                                    <div className="figure mt-6 lg:hidden">
                                        <div className="relative aspect-[16/10]">
                                            <Image
                                                src={cover.src}
                                                alt={cover.alt}
                                                fill
                                                sizes="(max-width: 1024px) 100vw, 0px"
                                                className="object-cover object-top"
                                            />
                                        </div>
                                    </div>
                                )}
                                {!cover && project.note && (
                                    <p className="meta mt-5 lg:hidden">
                                        {project.note}
                                    </p>
                                )}
                            </Link>
                        </Reveal>
                    );
                })}
            </ol>

            {/* ── Pointer frame ──
                Rendered once and reused: every capture is stacked inside it and
                cross-faded, so moving between rows never costs a decode. */}
            {enabled && (
                <div
                    ref={frameRef}
                    aria-hidden="true"
                    data-visible={activeProject ? "true" : "false"}
                    className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[24rem] opacity-0 transition-opacity duration-300 data-[visible=true]:opacity-100 lg:block"
                >
                    <div className="figure aspect-[16/11] w-full">
                        {featuredProjects.map((project, i) => {
                            const cover = project.images?.[0];
                            if (!cover) return null;
                            return (
                                <Image
                                    key={project.slug}
                                    src={cover.src}
                                    alt=""
                                    fill
                                    sizes="384px"
                                    className="object-cover object-top transition-opacity duration-300"
                                    style={{ opacity: active === i ? 1 : 0 }}
                                />
                            );
                        })}

                        {/* Honest fallback: two of these are shipped but have no
                            shareable capture yet. Saying so beats a placeholder. */}
                        {activeProject && !activeProject.images?.[0] && (
                            <div className="absolute inset-0 flex items-center justify-center bg-paper-2 px-6 text-center">
                                <p className="label text-ink-3">
                                    {activeProject.note ?? "Capture pending"}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}
