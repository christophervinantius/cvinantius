import React from "react";
import ExperienceBox from "./ExperienceBox.js";
import SectionHeading from "../SectionHeading.js";
import { experience } from "../../data/experience.js";

function Experience() {
    return (
        <section id="experience-section" className="section">
            <div className="container-narrow">
                <SectionHeading title="Experience" />
                <ol className="relative ml-2 md:ml-3 border-l-2 border-gray-200 dark:border-gray-800 flex flex-col gap-8">
                    {experience.map((item) => (
                        <ExperienceBox key={`${item.organization}-${item.period}`} {...item} />
                    ))}
                </ol>
            </div>
        </section>
    );
}

export default Experience;
