import Record from "@/components/Record";
import { resume } from "@/data/resume";

export default function About() {
    return (
        <section className="about" id="about">
            <div className="about-say">
                <h2 className="sec">About me</h2>
                {resume.about.map((text) => (
                    <p key={text}>{text}</p>
                ))}
            </div>
            <Record />
        </section>
    );
}
