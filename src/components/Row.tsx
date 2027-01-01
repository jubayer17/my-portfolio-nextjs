import Link from "next/link";

import Screen from "@/components/Screen";
import type { Project } from "@/data/resume";

/** One project in a list: what it is, what I did, what it is made of, and where to see it. */
export function Row({
    project,
    heading: Heading = "h3",
    about,
}: {
    project: Project;
    heading?: "h2" | "h3";
    /** The place on the site that tells more about it. */
    about?: string;
}) {
    const [image] = project.images;
    return (
        <li className="m-row" data-nopic={image ? undefined : ""}>
            <Heading>{project.title}</Heading>
            <p className="m-what">{project.tagline}</p>
            <p className="m-more">{project.description}</p>
            <p className="m-stack">{project.stack.join(", ")}</p>
            {(about || project.links.length > 0 || project.note) && (
                <p className="m-links">
                    {about && (
                        <Link href={about}>
                            Read about it<span className="sr-only">: {project.title}</span>
                        </Link>
                    )}
                    {project.links.map(({ label, href }) => (
                        <a key={href} href={href} target="_blank" rel="noopener">
                            {label}
                            <span className="sr-only">: {project.title}</span>
                        </a>
                    ))}
                    {project.note && <span>{project.note}</span>}
                </p>
            )}
            {image && <Screen image={image} alt="" sizes="96px" className="m-pic" />}
        </li>
    );
}

/** The pictures of a list, one on top of the other. */
export function Views({ projects }: { projects: readonly Project[] }) {
    return (
        <div className="more-view" aria-hidden="true">
            <div className="more-pin">
                {projects.map((project, i) => (
                    <div key={project.slug} className={i === 0 ? "pv on" : "pv"}>
                        {project.images[0] ? (
                            <Screen image={project.images[0]} alt="" />
                        ) : (
                            <p className="pv-none">{project.title}</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
