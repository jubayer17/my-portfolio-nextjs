import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { resume } from "@/data/resume";

/**
 * Capabilities.
 *
 * Grouped by what the technology is *for* — backend, data, frontend, AI,
 * infrastructure — with a sentence explaining what the group means in
 * practice. The point is to show that the stack is organised in someone's
 * head, not to count logos: no badges, no brand colours, no proficiency bars
 * (there is no honest way to put a number on "80% Redis").
 *
 * Hovering one row recedes the rest, so a reader can take the list one
 * domain at a time instead of meeting forty words at once.
 */
export default function Capabilities() {
    return (
        <section id="capabilities" className="shell pt-20 sm:pt-28">
            <SectionHead index="04" title="Capabilities" />

            <div className="caps mt-10 sm:mt-12">
                {resume.skills.map((group, i) => (
                    <Reveal
                        key={group.key}
                        delay={0.03 * i}
                        className="cap stagger draw-rule grid gap-x-8 gap-y-4 py-7 last:border-b last:border-rule sm:py-8 lg:grid-cols-12"
                    >
                        <div className="lg:col-span-3">
                            <h3 className="heading text-lg sm:text-xl">{group.label}</h3>
                        </div>

                        <p className="prose-measure text-sm lg:col-span-4">{group.blurb}</p>

                        <ul className="flex flex-wrap gap-y-2 lg:col-span-5">
                            {group.items.map((item, index) => (
                                <li
                                    key={item}
                                    className="stagger-item mr-4 border-l border-rule pl-3 text-[0.9375rem] leading-tight text-ink"
                                    style={{ "--i": index } as React.CSSProperties}
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
