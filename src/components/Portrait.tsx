import Image from "next/image";

import { resume } from "@/data/resume";

/** The portrait, cut out of its background. Its lower edge always stands on the edge of a section. */
export default function Portrait() {
    const { src, width, height, alt } = resume.portrait;
    return (
        <Image
            className="him"
            src={src}
            width={width}
            height={height}
            alt={alt}
            sizes="(max-width: 1023px) 385px, 57vh"
            preload
            draggable={false}
        />
    );
}
