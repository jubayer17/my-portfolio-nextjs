import { ImageResponse } from "next/og";

import { resume } from "@/data/resume";

/**
 * The share card, generated at build time.
 *
 * Carries the site's own language — bone paper, ink type, hairline rules, and
 * the vermilion registration mark — so a link preview looks like the page it
 * opens. Type is set in Satori's default face rather than fetching the site's
 * three webfonts at build time; the layout does the identifying.
 *
 * Satori supports flexbox only: every element with more than one child needs
 * an explicit `display: flex`.
 */
export const alt = `${resume.person.name} — ${resume.person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f1efe8";
const INK = "#17160f";
const INK_3 = "#6d6a5e";
const RULE = "rgba(23,22,15,0.18)";
const SIGNAL = "#c6462a";

const LABEL = {
    fontSize: 20,
    letterSpacing: 3,
    textTransform: "uppercase" as const,
    color: INK_3,
};

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: PAPER,
                    color: INK,
                    padding: "64px 72px",
                }}
            >
                {/* Dateline */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        borderBottom: `1px solid ${RULE}`,
                        paddingBottom: 20,
                    }}
                >
                    <div style={{ display: "flex", ...LABEL }}>Portfolio</div>
                    <div style={{ display: "flex", ...LABEL }}>
                        {resume.person.locationShort}
                    </div>
                </div>

                {/* Name */}
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                        style={{
                            display: "flex",
                            fontSize: 132,
                            fontWeight: 600,
                            letterSpacing: -5,
                            lineHeight: 1,
                        }}
                    >
                        {resume.person.name}
                    </div>

                    <div
                        style={{
                            display: "flex",
                            width: 96,
                            height: 3,
                            background: SIGNAL,
                            marginTop: 34,
                        }}
                    />

                    <div
                        style={{
                            display: "flex",
                            marginTop: 30,
                            fontSize: 34,
                            color: INK,
                            maxWidth: 820,
                            lineHeight: 1.25,
                        }}
                    >
                        I build the backend systems products actually run on.
                    </div>
                </div>

                {/* Spec line */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        borderTop: `1px solid ${RULE}`,
                        paddingTop: 20,
                    }}
                >
                    <div style={{ display: "flex", ...LABEL, color: INK }}>
                        {resume.person.role} — {resume.person.company}
                    </div>
                    <div style={{ display: "flex", ...LABEL }}>
                        Django · NestJS · PostgreSQL
                    </div>
                </div>
            </div>
        ),
        size
    );
}
