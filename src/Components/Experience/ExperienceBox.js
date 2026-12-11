import React from "react";

// One entry on the experience timeline. The dot sits on the parent <ol>'s left border.
function ExperienceBox({ organization, role, period, type, highlights, tech }) {
    const isCurrent = period.toLowerCase().includes("present");

    return (
        <li className="relative pl-6 md:pl-10">
            <span className="absolute -left-[9px] top-7 flex h-4 w-4" aria-hidden="true">
                {isCurrent && <span className="absolute inline-flex h-full w-full rounded-full bg-primary-solid opacity-60 animate-ping motion-reduce:animate-none" />}
                <span className="relative inline-flex h-4 w-4 rounded-full bg-primary-solid ring-4 ring-white dark:ring-gray-950" />
            </span>
            <article className="card card-hover p-6 md:p-8 flex flex-col gap-4">
                <header className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                    <div className="flex flex-col gap-1">
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">{role}</h3>
                        <p className="font-medium text-primary">{organization}</p>
                    </div>
                    <div className="flex flex-col md:items-end gap-1 text-sm text-gray-500 dark:text-gray-400 shrink-0">
                        <p>{period}</p>
                        {/* {type && <p>{type}</p>} */}
                        {/* {isCurrent && <span className="tag self-start md:self-end">Current</span>} */}
                    </div>
                </header>
                <ul className="list-disc pl-5 flex flex-col gap-2 text-sm md:text-base marker:text-primary">
                    {highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                    ))}
                </ul>
                {tech && (
                    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                        {tech.map((item) => (
                            <li key={item} className="tag">{item}</li>
                        ))}
                    </ul>
                )}
            </article>
        </li>
    );
}

export default ExperienceBox;
