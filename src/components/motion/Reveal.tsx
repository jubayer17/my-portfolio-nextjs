"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

import { observeReveal } from "./observer";

type Props = {
    children: ReactNode;
    /** Seconds. Used to stagger siblings — keep the total under ~0.3s. */
    delay?: number;
    className?: string;
    style?: CSSProperties;
    /** Any block-level tag; defaults to a plain div. */
    as?: ElementType;
};

/**
 * Fades a block up as it enters the viewport.
 *
 * The animation is entirely in CSS ([data-reveal] in globals.css); this only
 * flips the attribute. Two consequences worth keeping:
 *
 *  - Nothing animates per-frame in JavaScript, so a long page of revealed
 *    rows costs one observer and no main-thread work during the scroll.
 *  - The hidden state is scoped to `html.js`, which the inline head script
 *    sets. With scripting off, the page renders fully visible instead of
 *    blank — the reveal is an enhancement, never a gate on the content.
 */
export default function Reveal({
    children,
    delay = 0,
    className,
    style,
    as: Tag = "div",
}: Props) {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => observeReveal(ref.current), []);

    return (
        <Tag
            ref={ref}
            data-reveal=""
            className={className}
            style={{ "--delay": `${delay}s`, ...style } as CSSProperties}
        >
            {children}
        </Tag>
    );
}
