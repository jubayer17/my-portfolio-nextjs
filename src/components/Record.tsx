import { resume } from "@/data/resume";

/** Contests, problems solved and the degree, one fact to a row. */
export default function Record({ certificates = false }: { certificates?: boolean }) {
    const { achievements, problemSolving, education, certifications } = resume;
    return (
        <ul>
            {achievements.map(({ title, year, detail }) => (
                <li key={title} className="s-row">
                    <h3>
                        {title} {year}
                    </h3>
                    <p>{detail}</p>
                </li>
            ))}
            <li className="s-row">
                <h3>Problems solved</h3>
                <p>
                    {problemSolving.map(({ platform, count, href }, i) => (
                        <span key={platform}>
                            {i > 0 && (i < problemSolving.length - 1 ? ", " : " and ")}
                            {count} on{" "}
                            <a href={href} target="_blank" rel="noopener">
                                {platform}
                            </a>
                        </span>
                    ))}
                </p>
            </li>
            <li className="s-row">
                <h3>{education.degree}</h3>
                <p>
                    {education.school}, {education.range.start} to {education.range.end}.{" "}
                    {education.grade}
                </p>
            </li>
            {certificates && (
                <li className="s-row">
                    <h3>Certificates</h3>
                    <div>
                        {certifications.map(({ title, issuer }) => (
                            <p key={title}>
                                {title}, {issuer}
                            </p>
                        ))}
                    </div>
                </li>
            )}
        </ul>
    );
}
