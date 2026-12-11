import React from "react";
import SectionHeading from "./SectionHeading.js";
import { certifications, education } from "../data/profile.js";

function Credentials() {
    return (
        <section id="credentials-section" className="section">
            <div className="container-narrow grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
                <div>
                    <SectionHeading title="Certifications" />
                    <ul className="flex flex-col gap-4">
                        {certifications.map((cert) => {
                            const content = (
                                <>
                                    {/* <span className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-red-50 dark:bg-red-950/40 text-primary" aria-hidden="true">
                                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="8" r="6" />
                                            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                                        </svg>
                                    </span> */}
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-900 dark:text-white">{cert.title}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{cert.issuer}</p>
                                    </div>
                                    <span className="tag">{cert.year}</span>
                                    {cert.url && (
                                        <svg className="w-4 h-4 shrink-0 text-gray-400 dark:text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M7 17 17 7M7 7h10v10" />
                                        </svg>
                                    )}
                                </>
                            );
                            const className = "card card-hover p-4 flex items-center gap-4";

                            return (
                                <li key={cert.title}>
                                    {cert.url ? (
                                        <a className={className} href={cert.url} target="_blank" rel="noreferrer">{content}</a>
                                    ) : (
                                        <div className={className}>{content}</div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <div>
                    <SectionHeading title="Education" />
                    {education.map((item) => (
                        <article key={item.degree} className="card card-hover p-6 flex flex-col gap-4">
                            <div className="flex flex-col gap-1">
                                <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">{item.degree}</h3>
                                <p className="font-medium text-primary">{item.institution}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Graduated {item.graduated}</p>
                            </div>
                            <dl className="self-start flex flex-col px-4 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/60">
                                <dt className="order-2 text-xs text-gray-600 dark:text-gray-400">GPA</dt>
                                <dd className="order-1 text-2xl font-bold text-primary">{item.gpa}</dd>
                            </dl>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Credentials;
