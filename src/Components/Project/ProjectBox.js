import React from "react";

function ProjectBox({ title, image, logo, period, description, stats, highlights, tech, repo, demo }) {
    return (
        <article className="card card-hover overflow-hidden w-full flex flex-col">
            <div className="overflow-hidden border-b border-gray-200 dark:border-gray-800">
                <img
                    className="w-full aspect-video object-cover object-left-top"
                    src={image}
                    alt={`Screenshot of ${title}`}
                    width={960}
                    height={540}
                    loading="lazy"
                />
            </div>
            <div className="flex-1 flex flex-col gap-4 p-6">
                <div className="flex flex-col gap-1">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                        {logo ? (
                            <img className="h-12 md:h-14 w-auto invert dark:invert-0" src={logo} alt={title} width={390} height={143} />
                        ) : (
                            title
                        )}
                    </h3>
                    {/* {period && <p className="text-sm text-gray-500 dark:text-gray-400">{period}</p>} */}
                </div>
                <p className="text-sm md:text-base">{description}</p>
                {/* {stats && (
                    <dl className="flex flex-wrap gap-3">
                        {stats.map((stat) => (
                            <div key={stat.label} className="flex flex-col px-4 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/60">
                                <dt className="order-2 text-xs text-gray-600 dark:text-gray-400">{stat.label}</dt>
                                <dd className="order-1 text-2xl font-bold text-primary">{stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                {highlights && (
                    <ul className="list-disc pl-5 flex flex-col gap-1 text-sm md:text-base marker:text-primary">
                        {highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                        ))}
                    </ul>
                )} */}
                <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                    {tech.map((item) => (
                        <li key={item} className="tag">{item}</li>
                    ))}
                </ul>
                <div className="mt-auto pt-2 flex flex-wrap gap-3">
                    {demo && (
                        <a className="btn-primary px-4 py-2 text-sm" href={demo} target="_blank" rel="noreferrer">Live demo</a>
                    )}
                    <a className="btn-outline px-4 py-2 text-sm" href={repo} target="_blank" rel="noreferrer">Repository</a>
                </div>
            </div>
        </article>
    );
}

export default ProjectBox;
