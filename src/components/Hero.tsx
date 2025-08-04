import React, { useEffect, useState } from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { useTypingAnimation } from '../hooks/useTypingAnimation';

const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const typingText = useTypingAnimation("I'M A STUDENT", 150);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * 30}px, ${mousePosition.y * 30}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        />
        <div 
          className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-extrabold text-white uppercase tracking-wider">
                SUBHA G
              </h1>
              <div className="text-2xl lg:text-3xl text-gray-300 font-semibold h-12 flex items-center">
                {typingText}
                <span className="ml-1 animate-pulse">|</span>
              </div>
            </div>
            
            <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
              Aspiring Web Developer eager to apply strong technical skills and a creative mindset to build impactful web solutions.
            </p>
            
            <button 
              onClick={scrollToProjects}
              className="group bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center space-x-2 transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/25"
            >
              <span>MY PROJECTS</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* Right Geometric Shape */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              <div 
                className="w-80 h-80 border-2 border-red-500/30 rounded-full animate-spin-slow"
                style={{
                  transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`,
                  transition: 'transform 0.5s ease-out',
                }}
              >
                <div className="absolute top-4 left-4 w-8 h-8 bg-red-500 rounded-full animate-pulse" />
                <div className="absolute bottom-8 right-8 w-6 h-6 bg-blue-400 rounded-full animate-bounce" />
                <Code2 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white/70" />
              </div>
              <div 
                className="absolute inset-0 w-80 h-80 border border-white/10 rounded-full animate-pulse"
                style={{
                  transform: `translate(${mousePosition.x * -5}px, ${mousePosition.y * -5}px)`,
                  transition: 'transform 0.7s ease-out',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;