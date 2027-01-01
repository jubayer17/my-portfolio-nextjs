"use client";

import { useEffect, useRef } from "react";

/**
 * A list with one picture beside it. The picture belongs to the row under the
 * pointer or the focus, and otherwise to the row nearest the middle of the window.
 */
export default function Rows({
    id,
    className,
    children,
}: {
    id?: string;
    className: string;
    children: React.ReactNode;
}) {
    const section = useRef<HTMLElement>(null);

    useEffect(() => {
        const rows = [...section.current!.querySelectorAll<HTMLElement>(".m-row")];
        const views = [...section.current!.querySelectorAll<HTMLElement>(".pv")];
        const stop = new AbortController();
        const { signal } = stop;
        let held = false;
        let shown = -1;

        function show(next: number) {
            if (next === shown) return;
            shown = next;
            rows.forEach((row, i) => row.classList.toggle("on", i === next));
            views.forEach((view, i) => {
                view.classList.toggle("on", i === next);
                view.classList.toggle("gone", i < next);
            });
        }
        function nearest() {
            if (held) return;
            const line = window.innerHeight * 0.45;
            const away = rows.map((row) => {
                const box = row.getBoundingClientRect();
                return Math.abs((box.top + box.bottom) / 2 - line);
            });
            show(away.indexOf(Math.min(...away)));
        }
        function hold(i: number) {
            held = true;
            show(i);
        }
        function release() {
            held = false;
        }

        rows.forEach((row, i) => {
            row.addEventListener("pointerenter", () => hold(i), { signal });
            row.addEventListener("pointerleave", release, { signal });
            row.addEventListener("focusin", () => hold(i), { signal });
            row.addEventListener("focusout", release, { signal });
        });
        window.addEventListener("scroll", nearest, { passive: true, signal });
        nearest();
        return () => stop.abort();
    }, []);

    return (
        <section ref={section} id={id} className={className}>
            {children}
        </section>
    );
}
