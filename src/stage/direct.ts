import { clamp, ease, mix, onShelf, onStage, passed } from "./pose";
import { tour, type Spot } from "./tour";

/**
 * Moves the product screens through the first page as it is scrolled.
 *
 * At the top the products take turns at the front (tour.ts). From there wide
 * windows have the stage: one fixed layer that carries every screen to its
 * place next to the text about it. Narrow windows have a shelf per product,
 * pinned by the browser, where this only turns and fades the pictures.
 *
 * It writes transform and opacity and nothing else. Without it, or when the
 * visitor asked for less motion, the pictures simply stand in the page.
 */

const NARROW = "(max-width: 1023px)";
const STILL = "(prefers-reduced-motion: reduce)";

/** How far away the eye is, in pixels. Close enough to feel the swing, far enough that the
    near edge of an opening screen stays clear of the text beside it. */
const EYE = 2100;

type Direction = {
    /** Sizes that change only with the window. */
    measure: () => void;
    /** Where the page is now. */
    read: () => void;
    draw: () => void;
    stop: () => void;
};

/** The numbers that follow the page with a short lag, and how long that lag is in milliseconds. */
const LAG = { lift: 75, front: 75, mx: 200, my: 200 };
type Followed = keyof typeof LAG;
const FOLLOWED = Object.keys(LAG) as Followed[];

const all = <T extends HTMLElement>(from: ParentNode, selector: string) => [
    ...from.querySelectorAll<T>(selector),
];

/** Writes a style only when it is different from the last one. */
function painter(el: HTMLElement, turned: HTMLElement = el) {
    let last: string | undefined;
    return (transform: string, seen: number) => {
        const next = seen < 0.004 ? "" : `${transform}|${seen.toFixed(3)}`;
        if (next === last) return;
        last = next;
        el.style.visibility = next ? "visible" : "hidden";
        if (!next) return;
        turned.style.transform = transform;
        turned.style.opacity = seen.toFixed(3);
    };
}

function run(narrow: boolean) {
    const root = document.documentElement;
    const hero = document.querySelector<HTMLElement>(".hero")!;
    const stage = hero.querySelector<HTMLElement>(".stage")!;
    /** The first screen of every product stands in the first view; the others wait for the scroll. */
    const screens = all(stage, ".panel").map((el) => ({
        el,
        first: !el.classList.contains("behind"),
        paint: painter(el),
    }));
    const firsts = screens.filter((screen) => screen.first);
    const products = all(document, ".product");
    const steps = all(document, ".step");
    const after = document.querySelector<HTMLElement>("[data-after-products]")!;
    /** The product that a step opens, when it is the first step of it. */
    const opens = steps.map((step, i) => {
        const own = step.closest<HTMLElement>(".product")!;
        return i > 0 && own !== steps[i - 1].closest(".product") ? own : null;
    });

    const goal: Record<Followed, number> = { lift: 0, front: 0, mx: 0, my: 0 };
    const now: Record<Followed, number> = { lift: 0, front: 0, mx: 0, my: 0 };
    let vw = 0;
    let vh = 0;
    let frame = 0;
    let before = 0;

    /** Lengths as the stylesheet writes them: 40vw, 68vh, -200px, -18deg, min(40vw, 64vh). */
    const length = (text: string): number => {
        const s = text.trim();
        if (s.startsWith("min(")) return Math.min(...s.slice(4, -1).split(",").map(length));
        const n = parseFloat(s);
        if (s.endsWith("vw")) return (n * vw) / 100;
        if (s.endsWith("vh")) return (n * vh) / 100;
        return n;
    };
    /** The resting place that the stylesheet gives a screen, whose box is `width` wide. */
    function restOf(el: HTMLElement, width: number): Spot {
        const css = getComputedStyle(el);
        const of = (name: string) => length(css.getPropertyValue(name));
        return {
            x: of("--hX"),
            y: of("--hY"),
            z: of("--hZ"),
            turn: of("--hR"),
            size: of("--hW") / width,
            seen: of("--hO"),
        };
    }
    const eyeOf = () => length(getComputedStyle(stage).getPropertyValue("--p"));

    /** Which screen is at the front: each step adds one as it crosses a stretch of the window. */
    function front() {
        const top = (el: HTMLElement) => el.getBoundingClientRect().top;
        let sum = 0;
        for (let i = 1; i < steps.length; i++) {
            const opened = opens[i];
            if (!narrow) sum += passed(top(steps[i]), 0.86 * vh, 0.5 * vh);
            else if (opened) sum += passed(top(opened), 0.12 * vh, 0.3 * vh);
            else sum += passed(top(steps[i]), 0.8 * vh, 0.36 * vh);
        }
        return (
            sum +
            (narrow
                ? passed(top(after), 0.12 * vh, 0.3 * vh)
                : passed(top(after), 1.02 * vh, 0.42 * vh))
        );
    }

    function shelf(): Direction {
        let docked = 0;
        let width = 0;
        let eye = 0;
        const shots = all(document, ".product .shot").map((el, k) => {
            const caption = el.querySelector<HTMLElement>("figcaption")!;
            el.style.zIndex = String(100 - k);
            return { k, caption, el, paint: painter(el, el.querySelector("img")!) };
        });
        return {
            measure() {
                width = firsts[0].el.offsetWidth;
                eye = eyeOf();
                queue.measure(
                    firsts.map(({ el }) => restOf(el, width)),
                    width,
                    vw
                );
            },
            read() {
                goal.front = front();
                docked = ease(clamp(1 - products[0].getBoundingClientRect().top / (0.85 * vh)));
            },
            draw() {
                for (const [j, { el, paint }] of firsts.entries()) {
                    const { x, y, z, turn, seen, behind } = queue.spot(j);
                    el.style.zIndex = String(firsts.length - behind);
                    paint(
                        `translate3d(${(x - width).toFixed(2)}px,${y.toFixed(2)}px,0) perspective(${eye}px) translate3d(0,-50%,${z.toFixed(1)}px) rotateY(${turn.toFixed(2)}deg)`,
                        seen
                    );
                }
                for (const { k, caption, paint } of shots) {
                    const d = k - now.front;
                    const pose = onShelf(d);
                    // The first screen arrives turned the way it stood in the first view.
                    const turn = pose.turn - (k === 0 && d > -0.001 ? 4 * (1 - docked) : 0);
                    paint(
                        `perspective(1100px) translateZ(${pose.z.toFixed(1)}px) rotateY(${turn.toFixed(2)}deg)`,
                        pose.seen
                    );
                    caption.style.opacity = Math.abs(d) < 0.12 ? "1" : "0";
                }
            },
            stop() {
                for (const { el, caption } of shots) {
                    el.removeAttribute("style");
                    el.querySelector("img")!.removeAttribute("style");
                    caption.removeAttribute("style");
                }
            },
        };
    }

    function wide(): Direction {
        const caption = stage.querySelector<HTMLElement>(".stage-cap")!;
        const pin = document.querySelector<HTMLElement>(".slot-pin")!;
        /** In the first view a screen that is not the first of its product stands unseen with it. */
        let rests: Spot[] = [];
        /** The order on the page, for the products in the order of the queue. */
        const order = firsts.map((screen) => screens.indexOf(screen));
        let width = 0;
        let height = 0;
        let hingeX = 0;
        let hingeY = 0;
        let heroHeight = 1;
        let perspective = 1800;
        let told = -1;

        function wander(e: PointerEvent) {
            goal.mx = (e.clientX / vw) * 2 - 1;
            goal.my = (e.clientY / vh) * 2 - 1;
            if (now.lift < 1) wake();
        }
        const pointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (pointer) window.addEventListener("pointermove", wander, { passive: true });

        return {
            measure() {
                const box = pin.getBoundingClientRect();
                width = box.width;
                height = width * 0.625;
                hingeX = box.left + width;
                hingeY = parseFloat(getComputedStyle(pin).top) + height / 2;
                heroHeight = hero.offsetHeight;
                perspective = eyeOf();
                rests = screens.map(({ el }) => restOf(el, width));
                queue.measure(
                    order.map((k) => rests[k]),
                    width,
                    vw
                );
                caption.style.transform = `translate(${(hingeX - width).toFixed(1)}px, ${(hingeY + height / 2 + 12).toFixed(1)}px)`;
            },
            read() {
                goal.lift = clamp(window.scrollY / (heroHeight * 0.8));
                goal.front = front();
            },
            draw() {
                const lift = ease(now.lift);
                const loose = 1 - lift;
                for (const [k, { el, first, paint }] of screens.entries()) {
                    let line = rests[k];
                    let inFront = k;
                    if (first) {
                        const spot = queue.spot(order.indexOf(k));
                        line = spot;
                        inFront = order[spot.behind];
                    }
                    el.style.zIndex = String(100 - inFront);
                    const pose = onStage(k - now.front, vw);
                    const far = -line.z / 1000;
                    const x =
                        mix(line.x, hingeX + pose.x, lift) - width + now.mx * (5 + far * 16) * loose;
                    const y =
                        mix(line.y, hingeY + pose.y, lift) -
                        height / 2 +
                        now.my * (3 + far * 8) * loose;
                    const z = mix(line.z, pose.z, lift);
                    const turn = mix(line.turn, pose.turn, lift);
                    const size = mix(line.size, 1, lift);
                    // In the first view the eye is level with the foot of a screen, so that the
                    // foot stays level however the screen turns. Beside the text it is at the middle.
                    const foot = (size * height * loose) / 2;
                    paint(
                        `translate3d(${x.toFixed(2)}px,${(y + foot).toFixed(2)}px,0) perspective(${mix(perspective, EYE, lift).toFixed(0)}px) translate3d(0,${(-foot).toFixed(2)}px,${z.toFixed(1)}px) rotateY(${turn.toFixed(2)}deg) scale(${size.toFixed(4)})`,
                        mix(line.seen, pose.seen, lift)
                    );
                }

                const at = Math.round(now.front);
                const settled =
                    now.lift > 0.98 && Math.abs(now.front - at) < 0.12 && at < screens.length;
                if (settled && at !== told) {
                    told = at;
                    caption.textContent = screens[at].el.dataset.caption ?? "";
                    caption.style.color = getComputedStyle(
                        steps[at].closest(".product")!
                    ).getPropertyValue("--s");
                }
                caption.style.opacity = settled ? "1" : "0";
            },
            stop() {
                window.removeEventListener("pointermove", wander);
                caption.removeAttribute("style");
            },
        };
    }

    root.classList.toggle("shelf-on", narrow);
    root.classList.toggle("stage-on", !narrow);
    const queue = tour(hero, wake);
    const direction = narrow ? shelf() : wide();

    function tick(time: number) {
        frame = 0;
        const dt = before ? Math.min(50, time - before) : 16.7;
        before = time;
        let moving = false;
        for (const key of FOLLOWED) {
            now[key] += (goal[key] - now[key]) * (1 - Math.exp(-dt / LAG[key]));
            if (Math.abs(goal[key] - now[key]) < 0.0004) now[key] = goal[key];
            else moving = true;
        }
        if (queue.advance(narrow ? 0 : now.lift)) moving = true;
        direction.draw();
        if (moving) wake();
        else before = 0;
    }
    function wake() {
        if (!frame) frame = requestAnimationFrame(tick);
    }
    function follow() {
        direction.read();
        // A link that jumps across the page goes straight there, and not past every screen between.
        if (Math.abs(goal.front - now.front) > 1.5) land();
        wake();
    }
    /** Be where the page is, without travelling there. */
    function land() {
        Object.assign(now, goal);
        // The entrance belongs to the top of the page.
        if (window.scrollY > vh / 2) stage.classList.add("landed");
    }
    function settle() {
        vw = root.clientWidth;
        vh = window.innerHeight;
        direction.measure();
        direction.read();
        land();
        queue.advance(narrow ? 0 : now.lift);
        direction.draw();
    }

    settle();
    root.classList.add("live");
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", settle);
    window.addEventListener("load", settle);

    return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", follow);
        window.removeEventListener("resize", settle);
        window.removeEventListener("load", settle);
        queue.stop();
        direction.stop();
        for (const { el } of screens) el.removeAttribute("style");
        stage.classList.remove("landed");
        root.classList.remove("live");
    };
}

/** Starts the screens, and starts them again when the window changes its kind. */
export function direct() {
    const narrow = window.matchMedia(NARROW);
    const still = window.matchMedia(STILL);
    let stop: (() => void) | undefined;

    function start() {
        stop?.();
        stop = undefined;
        if (still.matches) {
            document.documentElement.classList.remove("stage-on", "shelf-on");
            return;
        }
        stop = run(narrow.matches);
    }

    start();
    narrow.addEventListener("change", start);
    still.addEventListener("change", start);
    return () => {
        narrow.removeEventListener("change", start);
        still.removeEventListener("change", start);
        stop?.();
    };
}

/** Runs before the first paint, so that the page has its final height from the start. */
export const BEFORE_PAINT = `(function(c,m){c.add("js");if(!m("${STILL}").matches)c.add(m("${NARROW}").matches?"shelf-on":"stage-on")})(document.documentElement.classList,function(q){return matchMedia(q)})`;
