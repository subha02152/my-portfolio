import React from 'react';
import { Calendar, MapPin, Mail, GraduationCap, Globe, Phone, User } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About: React.FC = () => {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();

  const personalDetails = [
    { icon: Calendar, label: 'Birthday', value: 'November.02.2004' },
    { icon: MapPin, label: 'City', value: 'Salem,Tamil Nadu' },
    { icon: Mail, label: 'Email', value: 'subaa0004@gmail.com' },
    { icon: GraduationCap, label: 'Degree', value: 'Bachelor of Technology in Artificial Intelligence And Data Science' },
    { icon: Globe, label: 'Language', value: 'English, Tamil' },
    { icon: Phone, label: 'Phone', value: '+91 8807077152' },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          sectionVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-white uppercase tracking-wider">
            ABOUT ME
          </h2>
        </div>

        <div ref={contentRef} className={`grid lg:grid-cols-2 gap-12 items-start transform transition-all duration-1000 delay-300 ${
          contentVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          {/* Left - Profile Image/Icon */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-64 h-64 bg-gradient-to-br from-red-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                <User className="w-32 h-32 text-white/70" />
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-red-500 rounded-full animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-400 rounded-full animate-bounce" />
            </div>
          </div>

          {/* Right - Bio Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                I am a final year B.TECH AI&DS student with a strong passion for building innovative web applications. My interest in technology started with curiosity about how things work, which motivated me to deepen my knowledge in modern web development. I strive to write clean, efficient code and create user experiences that are both visually appealing and practical. Beyond academics, I enjoy exploring new technologies, contributing to open-source projects, and mentoring peers
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                When I'm not coding, 
                you'll find me exploring new technologies, contributing to open-source 
                projects, or involving myself to learn a new skills.
              </p>
            </div>

            {/* Personal Details Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {personalDetails.map((detail, index) => {
                const Icon = detail.icon;
                return (
                  <div 
                    key={detail.label}
                    className={`flex items-center space-x-4 transform transition-all duration-500 ${
                      contentVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                    }`}
                    style={{ transitionDelay: `${index * 100 + 600}ms` }}
                  >
                    <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">{detail.label}</p>
                      <p className="text-white font-medium">{detail.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;