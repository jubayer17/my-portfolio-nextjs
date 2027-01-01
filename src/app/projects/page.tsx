import type { Metadata } from "next";

import Page from "@/components/Page";
import PageHead from "@/components/PageHead";
import { Row, Views } from "@/components/Row";
import Rows from "@/components/Rows";
import WriteToMe from "@/components/WriteToMe";
import { otherWork, products } from "@/data/resume";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Products and projects by Jubayer Ahmed: point of sale for shops and restaurants, a retail system for supermarkets, a remote desktop in Rust, salon and learning platforms, and personal work.",
    alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
    return (
        <Page>
            <PageHead title="Projects">
                <p>
                    Products for shops, supermarkets, restaurants, salons and a language institute,
                    and the work around them.
                </p>
            </PageHead>
            <Rows className="more all">
                <div className="more-list">
                    <h2 className="m-group">Products</h2>
                    <ul>
                        {products.map((project) => (
                            <Row
                                key={project.slug}
                                project={project}
                                about={`/#${project.slug}`}
                            />
                        ))}
                    </ul>
                    <h2 className="m-group">More work</h2>
                    <ul>
                        {otherWork.map((project) => (
                            <Row key={project.slug} project={project} />
                        ))}
                    </ul>
                </div>
                <Views projects={[...products, ...otherWork]} />
            </Rows>
            <WriteToMe />
        </Page>
    );
}
