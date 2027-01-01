import { clamp, ease, mix, onStage, place, smooth } from "./pose";

/** Where a screen rests in the first view. `x` is its right edge, `y` its middle. */
export type Spot = { x: number; y: number; z: number; turn: number; size: number; seen: number };
const KEYS = ["x", "y", "z", "turn", "size", "seen"] as const;

/** How long a product stays at the front, and how long its door takes, in milliseconds. */
const STAY = 2600;
const DOOR = 950;
/** The first one waits a little longer, until the entrance is over. */
const FIRST_STAY = 3600;
/** How far an opening door steps back, as a part of its width, so that it stays inside the window. */
const STEP_BACK = 0.5;

/**
 * The products take turns at the front of the first view. They go round once
 * and come to rest on the first. Pointing at a name brings that product to the
 * front and ends the round; scrolling brings the first one back, because that
 * is the screen the page carries on with.
 */
export function tour(hero: HTMLElement, wake: () => void) {
    const nav = hero.querySelector<HTMLElement>(".now")!;
    const names = [...nav.querySelectorAll<HTMLElement>("a")];
    const says = [...nav.querySelectorAll<HTMLElement>(".now-says p")];
    const mark = nav.querySelector<HTMLElement>(".now-mark")!;
    const count = names.length;

    let marks: { x: number; y: number; width: number }[] = [];
    let rest: Spot[] = [];
    let width = 0;
    let windowWidth = 0;

    /** `turn` goes from one whole number to the next, and every `count` the round begins again. */
    let from = 0;
    let to = 0;
    let began = 0;
    let span = DOOR;
    let own = 0;
    let turn = 0;
    let told = NaN;
    let left = count;
    let timer = 0;

    function bring(j: number) {
        let target = Math.floor(own / count) * count + j;
        // The short way round: the queue has no end.
        if (target - own > count / 2) target -= count;
        if (own - target > count / 2) target += count;
        if (target === to) return;
        from = own;
        to = target;
        began = performance.now();
        span = Math.max(DOOR, 420 + 170 * Math.abs(to - from));
        wake();
    }
    function plan(wait: number) {
        timer = window.setTimeout(() => {
            if (window.scrollY > 0 || document.hidden) return plan(STAY);
            bring((((to + 1) % count) + count) % count);
            if (--left > 0) plan(DOOR + STAY);
        }, wait);
    }
    const picks = names.map((name, j) => {
        const pick = (e: Event) => {
            if (e instanceof PointerEvent && e.pointerType === "touch") return;
            window.clearTimeout(timer);
            if (window.scrollY < 8) bring(j);
        };
        name.addEventListener("pointerenter", pick);
        name.addEventListener("focus", pick);
        return pick;
    });
    plan(FIRST_STAY);

    return {
        /** `places` are the resting places in the order of the queue, `boxWidth` the width of a screen. */
        measure(places: Spot[], boxWidth: number, vw: number) {
            rest = places;
            width = boxWidth;
            windowWidth = vw;
            marks = names.map((a) => ({ x: a.offsetLeft, y: a.offsetTop, width: a.offsetWidth }));
            told = NaN;
        },
        /** Moves the queue on. True while it is still moving. */
        advance(lift: number) {
            const done = clamp((performance.now() - began) / span);
            own = mix(from, to, ease(done));
            // By half the lift the first product is at the front again.
            turn = mix(own, Math.round(to / count) * count, smooth(0, 0.5, lift));
            if (lift > 0.6) from = to = own = turn = 0;

            if (turn !== told) {
                told = turn;
                const at = ((turn % count) + count) % count;
                const i = Math.floor(at);
                const a = marks[i];
                const b = marks[(i + 1) % count];
                const t = ease(at - i);
                mark.style.transform = `translate(${mix(a.x, b.x, t).toFixed(1)}px, ${mix(a.y, b.y, t).toFixed(1)}px) scaleX(${(mix(a.width, b.width, t) / 100).toFixed(4)})`;
                says.forEach((text, j) => {
                    const away = Math.min(Math.abs(j - at), count - Math.abs(j - at));
                    text.style.opacity = clamp(1 - away * 2).toFixed(3);
                });
            }
            return done < 1;
        },
        /** Where the first screen of product `j` is now, and how many stand in front of it. */
        spot(j: number): Spot & { behind: number } {
            const d = place(j, turn, count);
            const behind = Math.max(0, Math.ceil(d));
            if (d > 0) {
                const i = Math.floor(d);
                const a = rest[i];
                const b = rest[Math.min(i + 1, count - 1)];
                const spot = { ...a, behind };
                for (const key of KEYS) spot[key] = mix(a[key], b[key], d - i);
                return spot;
            }
            const front = rest[0];
            const door = onStage(d, windowWidth);
            return {
                x: front.x + door.x,
                y: front.y,
                z: front.z + door.z - (door.turn / 100) * STEP_BACK * front.size * width,
                turn: front.turn + door.turn,
                size: front.size,
                seen: front.seen * door.seen,
                behind,
            };
        },
        stop() {
            window.clearTimeout(timer);
            names.forEach((name, j) => {
                name.removeEventListener("pointerenter", picks[j]);
                name.removeEventListener("focus", picks[j]);
            });
            for (const el of [mark, ...says]) el.removeAttribute("style");
        },
    };
}
