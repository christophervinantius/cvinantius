import React from "react";

function SectionHeading({ title }) {
    return (
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-10 md:mb-14">{title}</h2>
    );
}

export default SectionHeading;
