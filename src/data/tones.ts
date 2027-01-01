/**
 * The site itself is grey, white and black. Colour comes only from the work:
 * each product colours the section about it.
 */

export type Tone = {
    ground: string;
    ink: string;
    /** Longer text and captions. */
    soft: string;
    /** Thin lines between parts. */
    rule: string;
};

export const site = {
    studio: "#dcdfe4",
    paper: "#ffffff",
    ink: "#000000",
    soft: "#3b3f47",
} as const;

export const tones: Record<string, Tone> = {
    sortpi: {
        ground: "#1b46d8",
        ink: "#ffffff",
        soft: "#dfe7ff",
        rule: "rgba(255, 255, 255, 0.3)",
    },
    bhuiya: { ground: "#f2f4f7", ink: "#000000", soft: "#3b3f47", rule: "rgba(0, 0, 0, 0.2)" },
    geekremote: {
        ground: "#000000",
        ink: "#ffffff",
        soft: "#cfd3d8",
        rule: "rgba(255, 255, 255, 0.28)",
    },
    "sortpi-restro": {
        ground: "#f4622a",
        ink: "#000000",
        soft: "#2b0f03",
        rule: "rgba(0, 0, 0, 0.28)",
    },
    glaamora: {
        ground: "#6b1636",
        ink: "#fff0f3",
        soft: "#f6c9d4",
        rule: "rgba(255, 240, 243, 0.3)",
    },
    "compass-german": {
        ground: "#0d4a36",
        ink: "#ffffff",
        soft: "#d6ebe1",
        rule: "rgba(255, 255, 255, 0.3)",
    },
};

/** The colours of a product, for the stylesheet to use. */
export const colours = (slug: string) => {
    const tone = tones[slug];
    return {
        "--g": tone.ground,
        "--i": tone.ink,
        "--s": tone.soft,
        "--r": tone.rule,
    } as React.CSSProperties;
};
