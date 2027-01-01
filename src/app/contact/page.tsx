import type { Metadata } from "next";

import Page from "@/components/Page";
import Portrait from "@/components/Portrait";
import ContactForm from "@/components/ui/ContactForm";
import { resume } from "@/data/resume";

const { person, hero } = resume;

/** Known when the site is built. A form that cannot send is worse than none. */
const canSend = Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);

export const metadata: Metadata = {
    title: "Contact",
    description: `Write to ${person.name}, software engineer in ${person.location}, about a role or a product.`,
    alternates: { canonical: "/contact" },
};

export default function ContactPage() {
    return (
        <Page>
            <section className="reach-page">
                <div className="reach-figure">
                    <Portrait />
                </div>
                <div className="reach-body">
                    <h1>Write to me</h1>
                    <p className="contact-line">
                        {hero.openTo} Tell me about the role or the product, and I will write back.
                    </p>
                    <a className="mail" href={`mailto:${person.email}`}>
                        {person.email}
                    </a>
                    <p className="reach">
                        <a className="btn" href={person.whatsapp} target="_blank" rel="noopener">
                            WhatsApp
                        </a>
                        <a className="lnk" href={person.phoneHref}>
                            {person.phone}
                        </a>
                        <a className="lnk" href={person.resumeUrl} target="_blank" rel="noopener">
                            Resume (PDF)
                        </a>
                    </p>
                    {canSend && <ContactForm email={person.email} />}
                </div>
            </section>
        </Page>
    );
}
