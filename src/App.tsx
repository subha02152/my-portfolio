import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Statistics from './components/Statistics';

function App() {
  return (
    <div className="font-['Poppins'] text-white">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Statistics />
    </div>
  );
}

export default App;