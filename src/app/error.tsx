"use client";

import Link from "next/link";

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <main id="content" className="shell flex min-h-[70vh] flex-col justify-center py-20">
            <p className="label border-b border-rule pb-3">Error</p>

            <h1 className="page-title mask enter-mask mt-8">
                <span>Something broke</span>
            </h1>

            <p className="prose-measure mt-6 text-base">
                Try again — and if it keeps happening, the index is still there.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
                <button type="button" onClick={reset} className="btn btn-solid">
                    Retry
                </button>
                <Link href="/" className="btn btn-outline">
                    Back to index
                </Link>
            </div>

            {error.digest && <p className="label mt-12">Digest — {error.digest}</p>}
        </main>
    );
}
