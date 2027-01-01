import Link from "next/link";

import { Row, Views } from "@/components/Row";
import Rows from "@/components/Rows";
import { otherWork } from "@/data/resume";

export default function MoreWork() {
    return (
        <Rows id="more" className="more">
            <div className="more-list">
                <h2 className="sec">More work</h2>
                <ul>
                    {otherWork.map((project) => (
                        <Row key={project.slug} project={project} />
                    ))}
                </ul>
                <p className="more-all">
                    <Link className="lnk" href="/projects">
                        All projects on one page
                    </Link>
                </p>
            </div>
            <Views projects={otherWork} />
        </Rows>
    );
}
