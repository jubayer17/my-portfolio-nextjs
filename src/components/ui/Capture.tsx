import Image from "next/image";
import type { CSSProperties } from "react";

import type { ProjectImage } from "@/data/resume";

/** The window every capture is framed to. */
const FRAME_ASPECT = 10 / 16;

type Props = {
    image: ProjectImage;
    priority?: boolean;
    sizes?: string;
};

/**
 * A screenshot in a fixed frame that scrolls its own contents on hover.
 *
 * These are full-page captures — one of them is 1920×5192 — so a static crop
 * shows a header and nothing else, and laying them out at true aspect gives a
 * single image several screens of column. Framing plus a pan is the honest
 * compromise: the shot stays whole, and the reader can see all of it.
 *
 * The distance to travel is worked out from the image's own dimensions rather
 * than guessed, so a short capture barely moves and a tall one runs a long way.
 */
export default function Capture({
    image,
    priority = false,
    sizes = "(max-width: 1024px) 100vw, 60vw",
}: Props) {
    const aspect = image.height / image.width;
    // How much of the image hangs below the frame, as a share of its height.
    const overflow = Math.max(0, 1 - FRAME_ASPECT / aspect);
    const pannable = overflow > 0.02;

    return (
        <figure>
            <div
                className={`figure ${pannable ? "figure-pan" : ""} aspect-[16/10]`}
                style={{ "--pan": `${(overflow * 100).toFixed(2)}%` } as CSSProperties}
            >
                <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes={sizes}
                    priority={priority}
                    className="absolute inset-x-0 top-0 h-auto w-full"
                />
            </div>

            {pannable && (
                <figcaption className="meta mt-3 text-ink-4" aria-hidden="true">
                    Hover to scroll ↓
                </figcaption>
            )}
        </figure>
    );
}
