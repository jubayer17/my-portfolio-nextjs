"use client";

import Link from "next/link";

import PageHead from "@/components/PageHead";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
    return (
        <main id="content">
            <PageHead title="This did not load">
                <p>Something went wrong on the way. Loading the page again usually helps.</p>
                <div className="reach">
                    <button type="button" className="btn" onClick={reset}>
                        Load it again
                    </button>
                    <Link className="lnk" href="/">
                        Go to the first page
                    </Link>
                </div>
            </PageHead>
        </main>
    );
}
