import { resume } from "@/data/resume";

export default function Skills() {
    return (
        <section className="skills" id="skills">
            <h2 className="sec">What I work with</h2>
            <ul>
                {resume.skills.map(({ key, label, items }) => (
                    <li key={key} className="k-row">
                        <h3>{label}</h3>
                        <p>{items.join(", ")}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}
