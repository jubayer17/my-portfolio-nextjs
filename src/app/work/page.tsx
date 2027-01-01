import type { Metadata } from "next";

import Page from "@/components/Page";
import PageHead from "@/components/PageHead";
import Record from "@/components/Record";
import Skills from "@/components/Skills";
import WriteToMe from "@/components/WriteToMe";
import { resume, years } from "@/data/resume";

export const metadata: Metadata = {
    title: "Work",
    description:
        "The jobs of Jubayer Ahmed, software engineer at GeekSSort in Dhaka, with what was built in each, and skills, contests, education and certificates.",
    alternates: { canonical: "/work" },
};

export default function WorkPage() {
    return (
        <Page>
            <PageHead title="Work">
                <p>Trainee to software engineer in eleven months, at two companies in Dhaka.</p>
            </PageHead>
            <section className="roles">
                {resume.experience.map((job) => (
                    <article key={job.role} className="role">
                        <div className="role-head">
                            <p className="c-when">{years(job.range)}</p>
                            <h2>{job.role}</h2>
                            <p className="c-where">
                                <a href={job.companyUrl} target="_blank" rel="noopener">
                                    {job.company}
                                </a>
                                , {job.location}. {job.mode}.
                            </p>
                        </div>
                        <div>
                            <p className="role-sum">{job.summary}</p>
                            <ul>
                                {job.highlights.map(({ title, text }) => (
                                    <li key={title} className="s-row">
                                        <h3>{title}</h3>
                                        <p>{text}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </article>
                ))}
            </section>
            <Skills />
            <section className="study">
                <h2 className="sec">Contests and study</h2>
                <Record certificates />
            </section>
            <WriteToMe />
        </Page>
    );
}
