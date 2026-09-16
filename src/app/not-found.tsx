import Link from "next/link";

export default function NotFound() {
    return (
        <main id="content" className="shell flex min-h-[70vh] flex-col justify-center py-20">
            <p className="label border-b border-rule pb-3">Error — 404</p>

            <h1 className="page-title mask enter-mask mt-8">
                <span>Not found</span>
            </h1>

            <p className="prose-measure mt-6 text-base">
                That page doesn&rsquo;t exist, or it has moved.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/" className="btn btn-solid">
                    Back to index
                </Link>
                <Link href="/projects" className="btn btn-outline">
                    See the work
                </Link>
            </div>
        </main>
    );
}
