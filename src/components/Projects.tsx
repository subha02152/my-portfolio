import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Projects: React.FC = () => {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation();

  const projects = [
    {
      title: 'Engineering Store Component System',
      description: 'An Engineering Store Component Withdrawal System is software that manages the check-in and check-out of components, tracking inventory and ensuring parts are available as needed. It streamlines component flow and maintains accurate stock levels.',
      image: 'https://images.squarespace-cdn.com/content/v1/5e8b413e216b4d02baafb321/1588158871250-ZHTFSKXXS5SR7S3OS4ZF/Spares+Management.jpg',
      github: 'https://github.com/Saran-ex/component-form.git',
    },
    {
      title: 'NEESH Interiors and Exteriors',
      description: 'A comprehensive solution for managing interior and exterior design projects, featuring client collaboration tools, project timelines, and resource management.',
      image: 'https://cdn.decorilla.com/images/927/4b4f85f2-6f31-4f0a-8c5e-028e5fef1a4a/Combined-LivingDining-online-interior-design-help-18.jpg?cv=1',
      github: 'https://github.com/subha02152/neesh.git',
    },
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          sectionVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-white uppercase tracking-wider">
            MY PROJECTS
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-red-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/10 ${
                sectionVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 300 + 300}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
              </div>
              
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                <p className="text-gray-300 leading-relaxed">{project.description}</p>
                
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center space-x-2 text-red-400 hover:text-red-300 font-semibold transition-colors duration-300"
                >
                  <span>View Details</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
