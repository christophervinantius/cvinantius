import React from 'react';
import Navbar from './Components/Navbar.js';
import Hero from './Components/Hero.js';
import Experience from './Components/Experience/Experience.js';
import Project from './Components/Project/Project.js';
import Credentials from './Components/Credentials.js';
import Contact from './Components/Contact.js';
import Footer from './Components/Footer.js';

function App() {
    return (
        <div className="font-rubik min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
                <Hero />
                <Experience />
                <Project />
                <Credentials />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

export default App;
