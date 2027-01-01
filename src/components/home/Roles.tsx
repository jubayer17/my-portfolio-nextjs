import { resume, titleOf } from "@/data/resume";

/** The jobs I am looking for, each with the work that speaks for it. */
export default function Roles() {
    return (
        <section className="looking" id="roles" data-after-products="">
            <h2 className="sec">Roles I am open to</h2>
            <ul>
                {resume.openTo.map(({ title, text, slug }) => (
                    <li key={title} className="w-row">
                        <h3>{title}</h3>
                        <div>
                            <p>{text}</p>
                            <a className="lnk" href={`#${slug}`}>
                                See {titleOf(slug)}
                            </a>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
