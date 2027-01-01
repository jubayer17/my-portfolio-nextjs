import Image from "next/image";

import type { ProjectImage } from "@/data/resume";

/**
 * A picture of a product, 1600 by 1000. The first page shows some of them twice,
 * once in the text and once on the stage, so the sizes are the same everywhere:
 * the browser then fetches each picture once.
 */
export const WIDE = "(max-width: 1023px) 92vw, 54vw";

export default function Screen({
    image,
    alt = image.alt,
    sizes = WIDE,
    first = false,
    className,
}: {
    image: ProjectImage;
    alt?: string;
    sizes?: string;
    /** In the first view, so it is fetched before anything else. */
    first?: boolean;
    className?: string;
}) {
    return (
        <Image
            src={image.src}
            alt={alt}
            width={1600}
            height={1000}
            sizes={sizes}
            className={className}
            draggable={false}
            {...(first ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        />
    );
}
