import Link from "next/link";

import { resume, years } from "@/data/resume";

/** Three jobs in the order they happened. */
export default function Career() {
    return (
        <section className="career" id="career">
            <h2 className="sec">Trainee to software engineer in eleven months</h2>
            <ol>
                {[...resume.experience].reverse().map((job) => (
                    <li key={job.role} className="c-row">
                        <p className="c-when">{years(job.range)}</p>
                        <h3>{job.role}</h3>
                        <p className="c-where">
                            {job.company}, {job.mode === "Remote" ? "remote" : job.location}
                        </p>
                        <p className="c-what">{job.summary}</p>
                    </li>
                ))}
            </ol>
            <p className="career-all">
                <Link className="lnk" href="/work">
                    What I did in each of them
                </Link>
            </p>
        </section>
    );
}
