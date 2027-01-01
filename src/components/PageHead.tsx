/** The top of every page but the first: its name, as large as the window allows, and a sentence. */
export default function PageHead({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <section className="page-head">
            <h1>{title}</h1>
            {children}
        </section>
    );
}
