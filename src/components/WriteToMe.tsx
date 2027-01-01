import { resume } from "@/data/resume";

/** The end of every page: how to reach me. */
export default function WriteToMe() {
    const { person, hero } = resume;
    return (
        <footer className="contact" id="contact">
            <h2 className="sec">Write to me</h2>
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
                {person.links.map(({ label, href }) => (
                    <a key={href} className="lnk" href={href} target="_blank" rel="noopener">
                        {label}
                    </a>
                ))}
            </p>
        </footer>
    );
}
