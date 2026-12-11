import React from "react";
import ProjectBox from "./ProjectBox.js";
import SectionHeading from "../SectionHeading.js";
import { projects } from "../../data/projects.js";

function Project() {
    return (
        <section id="project-section" className="section section-alt">
            <div className="container-narrow">
                <SectionHeading title="Project" />
                {/* Two per row; an odd last card stays centred. */}
                <div className="flex flex-wrap justify-center gap-6">
                    {projects.map((project) => (
                        <div key={project.title} className="w-full md:w-[calc(50%-0.75rem)] flex">
                            <ProjectBox {...project} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Project;
