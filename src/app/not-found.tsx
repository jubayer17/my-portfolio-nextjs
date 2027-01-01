import Link from "next/link";

import Page from "@/components/Page";
import PageHead from "@/components/PageHead";

export default function NotFound() {
    return (
        <Page>
            <PageHead title="Nothing here">
                <p>There is no page at this address. It may have moved.</p>
                <div className="reach">
                    <Link className="btn" href="/">
                        Go to the first page
                    </Link>
                    <Link className="lnk" href="/projects">
                        See the projects
                    </Link>
                </div>
            </PageHead>
        </Page>
    );
}
