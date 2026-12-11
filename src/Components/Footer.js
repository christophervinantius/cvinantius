import React from "react";
import { profile } from "../data/profile.js";

function Footer() {
    return (
        <footer className="border-t border-gray-200 dark:border-gray-800 py-6 px-4 text-center text-sm text-gray-500 dark:text-gray-400">
            <p>&copy; {new Date().getFullYear()} {profile.name}</p>
        </footer>
    );
}

export default Footer;
