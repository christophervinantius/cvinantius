import React from "react";
import ThemeToggle from "./ThemeToggle.js";

const navLinks = [
    { href: "#experience-section", label: "Experience" },
    { href: "#project-section", label: "Project" },
    { href: "#contact-section", label: "Contact" },
];

function Navbar() {
    return (
        <header className="sticky top-0 z-20 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200/70 dark:border-gray-800/70">
            <nav className="container-narrow flex items-center justify-between gap-3 px-4 h-16">
                <a className="shrink-0" href="#hero-section" aria-label="Back to top">
                    <img className="h-8 md:h-9 w-auto dark:hidden" src="/assets/CVLogo.png" alt="" width={310} height={150} />
                    <img className="h-8 md:h-9 w-auto hidden dark:block" src="/assets/CVLogoWhite.png" alt="" width={310} height={150} />
                </a>
                <div className="flex items-center gap-3 md:gap-6">
                    <ul className="flex gap-4 md:gap-8 text-sm md:text-base font-medium text-gray-700 dark:text-gray-300">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a className="hover:text-primary transition duration-300" href={link.href}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                    <ThemeToggle />
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
