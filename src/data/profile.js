// Site content lives in src/data so it can be moved to Astro (or any framework) unchanged.

export const profile = {
    name: "Christopher Vinantius",
    role: "Web Developer",
    summary: "Web developer with 2+ years of experience building client and enterprise web applications using React.js, Next.js, and Nuxt. Holder of 4 Google Cloud certifications, including Professional Cloud Developer. Experienced in translating business requirements into maintainable front-end solutions.",
    cvUrl: "https://drive.google.com/file/d/16RyQIhZPwUtx4rdMKCNE0BC_9JpTL3zw/view?usp=sharing",
    // Set to e.g. "/assets/photo.jpg" (square crop works best) to show a photo beside the hero text.
    photo: null,
    stats: [
        { value: "2+", label: "Years of experience" },
        { value: "4", label: "Google Cloud certifications" },
        { value: "2,000+", label: "Monthly users on my project" },
    ],
};

// url: link to the credential (e.g. Credly). Leave it empty and the card is shown without a link.
export const certifications = [
    { title: "Professional Cloud Developer", issuer: "Google Cloud", year: 2026, url: "https://www.credly.com/badges/e635b1df-7fe0-4b82-86a4-e7df11b18589/public_url" },
    { title: "Generative AI Leader", issuer: "Google Cloud", year: 2026, url: "https://www.credly.com/badges/4f77173b-38e5-45e7-bad7-081be4241d9c/public_url" },
    { title: "Associate Cloud Engineer", issuer: "Google Cloud", year: 2025, url: "https://www.credly.com/badges/6dfdc628-1281-4ce0-b2dd-d7c8d2bded9f/public_url" },
    { title: "Cloud Digital Leader", issuer: "Google Cloud", year: 2025, url: "https://www.credly.com/badges/848c0c20-434e-4c9c-be21-d9d1e5beb967/public_url" },
];

export const education = [
    {
        degree: "Bachelor of Computer Science",
        institution: "Bina Nusantara University",
        graduated: "October 2024",
        gpa: "3.87/4.00",
    },
];

export const contacts = [
    { href: "https://wa.me/6282231762291", icon: "/assets/whatsapp_red.png", label: "WhatsApp" },
    { href: "mailto:vinantius7@gmail.com", icon: "/assets/gmail_red.png", label: "Email" },
    { href: "https://www.linkedin.com/in/christophervinantius/", icon: "/assets/linkedin_red.png", label: "LinkedIn" },
    { href: "https://www.github.com/christophervinantius/", icon: "/assets/github_red.png", label: "GitHub" },
];
