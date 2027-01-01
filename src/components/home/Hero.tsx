import Screen from "@/components/Screen";
import { products, resume } from "@/data/resume";

/**
 * The first view: who I am, and the products, which take turns at the front.
 * They stand on the stage that later carries each screen to the text about it.
 */
export default function Hero() {
    const { person, hero } = resume;
    const [first, ...rest] = person.name.split(" ");

    return (
        <section className="hero" id="top">
            <div className="hero-text">
                <h1 className="name">
                    {first} <span>{rest.join(" ")}</span>
                </h1>
                <p className="lead">{hero.statement}</p>
                <p className="intro">
                    {hero.support} {hero.openTo}
                </p>
                <p className="reach">
                    <a className="btn" href={`mailto:${person.email}`}>
                        <span className="wide">{person.email}</span>
                        <span className="narrow">Email me</span>
                    </a>
                    <a className="lnk" href={person.whatsapp} target="_blank" rel="noopener">
                        WhatsApp
                    </a>
                    <a className="lnk" href={person.resumeUrl} target="_blank" rel="noopener">
                        Resume (PDF)
                    </a>
                </p>
            </div>
            <nav className="now" aria-label="Products">
                <ul className="now-names">
                    {products.map(({ slug, title }) => (
                        <li key={slug}>
                            <a href={`#${slug}`}>{title}</a>
                        </li>
                    ))}
                    <li className="now-mark" aria-hidden="true" />
                </ul>
                {/* One of these is seen at a time. Each is said again in the product's own section. */}
                <div className="now-says" aria-hidden="true">
                    {products.map(({ slug, tagline }) => (
                        <p key={slug}>{tagline}</p>
                    ))}
                </div>
            </nav>
            <div className="stage" aria-hidden="true">
                {products.flatMap((project, line) =>
                    project.images.map((image, i) => (
                        <div
                            key={image.src}
                            className={`panel l${line}${i > 0 ? " behind" : ""}`}
                            data-caption={image.caption}
                        >
                            <div className="panel-in">
                                <Screen image={image} alt="" first={line === 0 && i === 0} />
                            </div>
                        </div>
                    ))
                )}
                <p className="stage-cap" />
            </div>
        </section>
    );
}
