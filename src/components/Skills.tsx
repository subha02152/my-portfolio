import React, { useEffect, useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Skills: React.FC = () => {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation();
  const { ref: barsRef, isVisible: barsVisible } = useScrollAnimation();
  const [startAnimation, setStartAnimation] = useState(false);

  const skillTags = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Leadership', 'Management'];
  
  const progressBars = [
    { skill: 'HTML', percentage: 90 },
    { skill: 'CSS', percentage: 90 },
    { skill: 'React', percentage: 80 },
    { skill: 'Node.js', percentage: 70 },
    { skill: 'Python', percentage: 80 },
    { skill: 'Java', percentage: 80 },
    { skill: 'docker', percentage: 70 },
    { skill: 'supabase',percentage:80},
  ];

  useEffect(() => {
    if (barsVisible) {
      const timer = setTimeout(() => setStartAnimation(true), 500);
      return () => clearTimeout(timer);
    }
  }, [barsVisible]);

  return (
    <section ref={sectionRef} className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          sectionVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-white uppercase tracking-wider">
            SKILL AREA
          </h2>
        </div>

        {/* Skill Tags */}
        <div className={`flex flex-wrap justify-center gap-4 mb-16 transform transition-all duration-1000 delay-300 ${
          sectionVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          {skillTags.map((skill, index) => (
            <span
              key={skill}
              className={`px-6 py-3 border-2 border-red-500 text-red-400 rounded-full font-semibold hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-105 ${
                sectionVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100 + 600}ms` }}
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Progress Bars */}
        <div ref={barsRef} className="max-w-4xl mx-auto space-y-8">
          {progressBars.map((item, index) => (
            <div
              key={item.skill}
              className={`transform transition-all duration-1000 ${
                barsVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-white font-semibold text-lg">{item.skill}</span>
                <span className="text-red-400 font-bold text-lg">{item.percentage}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full transition-all duration-2000 ease-out"
                  style={{
                    width: startAnimation ? `${item.percentage}%` : '0%',
                    transitionDelay: `${index * 200 + 500}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;