import React from "react";
import SectionHeading from "./SectionHeading.js";
import { contacts } from "../data/profile.js";

function Contact() {
    return (
        <section id="contact-section" className="section section-alt">
            <div className="container-narrow">
                <SectionHeading title="Contact Me" />
                <ul className="flex flex-wrap items-start justify-center gap-6 md:gap-10">
                    {contacts.map((contact) => (
                        <li key={contact.label}>
                            <a className="group flex flex-col items-center gap-2" href={contact.href} target="_blank" rel="noreferrer">
                                <span className="flex items-center justify-center w-16 h-16 rounded-2xl bg-white dark:bg-gray-100 border border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-300 group-hover:border-primary">
                                    <img className="w-8 h-8" src={contact.icon} alt="" width={48} height={48} />
                                </span>
                                <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-primary transition duration-300">{contact.label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Contact;
