import React from 'react';
import { Users, BookOpen, Award, CalendarCheck } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useCountUp } from '../hooks/useCountUp';

const Statistics: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  const stats = [
  { icon: BookOpen, value: 130, label: 'Credits Earned' },
  { icon: Users, value: 5, label: 'Group Projects' },
  { icon: Award, value: 6, label: 'Certifications' },
  { icon: CalendarCheck, value: 12, label: 'Events Participated' },
];


  return (
    <section ref={ref} className="py-20 bg-gray-800 border-t border-gray-700">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const count = useCountUp(stat.value, 2000, isVisible);
            
            return (
              <div
                key={stat.label}
                className={`text-center space-y-4 transform transition-all duration-1000 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="text-4xl lg:text-5xl font-bold text-white">
                  {count.toLocaleString()}
                </div>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Statistics;