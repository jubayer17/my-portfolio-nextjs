/**
 * Where a product screen stands, as plain arithmetic.
 *
 * Every screen hangs on its right edge like a door. `d` is its place in the
 * line: 0 is the one being looked at, above 0 it waits behind, and from 0 down
 * to -1 it swings open toward the reader and is gone.
 */

export type Pose = {
    /** Shift from the place of the front screen, in pixels. */
    x: number;
    y: number;
    /** Depth in pixels, turn in degrees, opacity from 0 to 1. */
    z: number;
    turn: number;
    seen: number;
};

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Slow at both ends. */
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** 0 below `a`, 1 above `b`, and a soft curve between. */
export const smooth = (a: number, b: number, v: number) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
};

/** The door opening. `u` runs from 0, shut, to 1, gone. */
function swing(u: number, reach: number): Pose {
    const open = smooth(0, 1, u);
    return {
        x: open * reach,
        y: 0,
        z: open * 30,
        turn: open * 100,
        seen: 1 - smooth(0.55, 0.86, u),
    };
}

/** On a wide window one screen waits above the front one, so the next is always in sight. */
export function onStage(d: number, windowWidth: number): Pose {
    if (d <= 0) return swing(clamp(-d), windowWidth * 0.03);
    const c = Math.min(d, 1.6);
    return {
        x: -10 * c,
        y: -80 * c,
        z: -170 * d,
        turn: -(6 * Math.min(d, 1) + 2.5 * Math.max(0, c - 1)),
        seen: 1 - smooth(1.05, 1.6, d),
    };
}

/** On a narrow window the next screen waits exactly behind the front one. */
export function onShelf(d: number): Pose {
    if (d <= 0) return swing(clamp(-d), 0);
    return {
        x: 0,
        y: 0,
        z: -110 * Math.min(d, 1.5),
        turn: -8 * Math.min(d, 1),
        seen: 1 - smooth(1.02, 1.35, d),
    };
}

/**
 * The place of product `j` in a queue of `count` that has no end, while `turn`
 * is at the front: from just above -1, its door open, to `count - 1`, the last.
 */
export function place(j: number, turn: number, count: number) {
    const d = (((j - turn) % count) + count) % count;
    return d > count - 1 ? d - count : d;
}

/** How far something has come, from 0 to 1, when it starts at `from` and is `over` long. */
export const passed = (position: number, from: number, over: number) =>
    ease(clamp((from - position) / over));
