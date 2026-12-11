import React from "react";
import { profile } from "../data/profile.js";

function Hero() {
    const hasPhoto = Boolean(profile.photo);

    return (
        <section id="hero-section" className="scroll-mt-20">
            <div className="container-narrow min-h-[calc(100svh-4rem)] px-4 py-16 flex items-center">
                <div className={`w-full grid gap-12 items-center ${hasPhoto ? "md:grid-cols-[1.5fr_1fr]" : ""}`}>
                    <div className={`flex flex-col gap-6 ${hasPhoto ? "items-center text-center md:items-start md:text-left" : "items-center text-center"}`}>
                        <div className="flex flex-col gap-3">
                            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white">{profile.name}</h1>
                            <p className="text-xl md:text-2xl font-medium text-primary">{profile.role}</p>
                        </div>
                        <p className="max-w-2xl text-base md:text-lg leading-relaxed text-gray-600 dark:text-gray-400">{profile.summary}</p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <a className="btn-primary" href={profile.cvUrl} target="_blank" rel="noreferrer">View my CV</a>
                            <a className="btn-outline" href="#contact-section">Contact me</a>
                        </div>
                    </div>
                    {hasPhoto && (
                        <div className="relative mx-auto w-64 md:w-full max-w-sm">
                            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-primary-solid/15" aria-hidden="true" />
                            <img className="relative w-full aspect-square object-cover rounded-3xl shadow-xl" src={profile.photo} alt={profile.name} />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Hero;
