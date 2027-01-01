import Screen from "@/components/Screen";
import { products, type Point, type Project } from "@/data/resume";
import { colours } from "@/data/tones";

/** A name with a long word in it is set a little smaller, so that it fits its column. */
const isLong = (title: string) => title.split(" ").some((word) => word.length > 8);

/** Every picture after the first brings some of the points with it. */
function share(points: readonly Point[], pictures: number) {
    const size = Math.ceil(points.length / (pictures - 1));
    return Array.from({ length: pictures - 1 }, (_, i) => points.slice(i * size, (i + 1) * size));
}

function Product({ project }: { project: Project }) {
    const parts = share(project.points, project.images.length);
    return (
        <article className="product" id={project.slug} style={colours(project.slug)}>
            <div className="slot">
                <div className="slot-pin">
                    {project.images.map((image) => (
                        <figure key={image.src} className="shot">
                            <Screen image={image} />
                            <figcaption>{image.caption}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
            <div className="copy">
                <div className="step">
                    <h2 className="p-name" data-long={isLong(project.title) ? "" : undefined}>
                        {project.title}
                    </h2>
                    <p className="p-head">{project.tagline}</p>
                    <p className="p-para">{project.description}</p>
                </div>
                {parts.map((points, i) => (
                    <div key={points[0].title} className="step">
                        <ul className="p-points">
                            {points.map(({ title, text }) => (
                                <li key={title}>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </li>
                            ))}
                        </ul>
                        {i === parts.length - 1 && (
                            <>
                                <p className="p-built">
                                    <b>Built with</b> {project.stack.slice(0, -1).join(", ")} and{" "}
                                    {project.stack.at(-1)}.
                                    {project.note && ` ${project.note}`}
                                </p>
                                {project.links.map(({ label, href }) => (
                                    <a
                                        key={href}
                                        className="btn"
                                        href={href}
                                        target="_blank"
                                        rel="noopener"
                                    >
                                        Visit {label}
                                    </a>
                                ))}
                            </>
                        )}
                    </div>
                ))}
            </div>
        </article>
    );
}

export default function Products() {
    return products.map((project) => <Product key={project.slug} project={project} />);
}
