import type { CSSProperties, ElementType } from "react";

type Props = {
    text: string;
    className?: string;
    style?: CSSProperties;
    as?: ElementType;
    /** Index of the first word, so a second paragraph can continue a stagger. */
    offset?: number;
};

/**
 * Splits a sentence into words so each can rise into place on scroll.
 *
 * Reserved for the handful of lines set large enough to read as a statement.
 * Applied to body copy it would be both unreadable and pointless — the effect
 * only registers at sizes where a single word is a visible object.
 *
 * Two details that matter more than the effect:
 *
 *  · The spaces between words are real text nodes, not margins. Screen readers
 *    announce the sentence normally and a reader can select and copy it, which
 *    is not true of the usual approach of emitting one span per word.
 *
 *  · Nothing here is client-side. The markup is generated on the server and
 *    the motion is CSS, so a split sentence costs no JavaScript at all.
 */
export default function SplitText({
    text,
    className = "",
    style,
    as: Tag = "p",
    offset = 0,
}: Props) {
    const words = text.split(" ");

    return (
        <Tag className={`split ${className}`} style={style}>
            {words.map((word, i) => (
                <span key={`${word}-${i}`}>
                    <span
                        className="word"
                        style={{ "--i": i + offset } as CSSProperties}
                    >
                        <span>{word}</span>
                    </span>
                    {i < words.length - 1 ? " " : null}
                </span>
            ))}
        </Tag>
    );
}
