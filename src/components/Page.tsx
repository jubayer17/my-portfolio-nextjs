import { ViewTransition } from "react";

/**
 * The content of a page. A new page opens from the right edge, the way the
 * screens on the first page do, while the header stays where it is.
 */
export default function Page({ children }: { children: React.ReactNode }) {
    return (
        <ViewTransition enter="page" exit="page" default="none">
            <main id="content">{children}</main>
        </ViewTransition>
    );
}
