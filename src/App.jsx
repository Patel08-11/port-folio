import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceEducation from './components/ExperienceEducation';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ExperienceEducation />
        <Contact />
      </main>
      
      <footer className="py-8 text-center border-t border-slate-800">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Keshavpatel Enjapuri. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
