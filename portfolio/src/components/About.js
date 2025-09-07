import React from 'react';
import berwynImage from '../assets/berwyn.jpg'; // adjust path if needed

export default function About(){
  const technologies = [
    'JavaScript', 'Python', 'PyTorch', 
    'Go', 'Redis', 'Kubernetes', 'React.js',
    'Firebase', 'FastAPI', 'SQL', 'C++', 'Node.js',
    'AWS', 'Prometheus', 'Grafana'
  ];

  return (
    <section 
        id="about" 
        className="min-h-screen py-20 bg-slate-900 relative overflow-hidden flex items-center"
    >
      {/* Background glow */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-72 h-72 border border-cyan-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-52 h-52 border border-cyan-600 rounded-full animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="flex items-center mb-16">
          <h2 className="text-3xl font-bold text-white">
            <span className="text-cyan-400 text-xl font-mono mr-2">01.</span>
            About Me
          </h2>
          <div className="ml-6 h-px bg-slate-700 flex-1"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Text content */}
          <div className="md:col-span-2 space-y-6">
            <p className="text-slate-300 text-lg leading-relaxed">
              Hello! I’m Berwyn, a computer science student at Stanford and a silver medalist at the International Physics Olympiad 2022. I’m passionate about using computer science and machine learning to turn complex problems into impactful solutions, whether through research, engineering, or building products from scratch.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed">
              Fast-forward to today, I’ve worked across machine learning, full-stack development, and applied research, from industry projects to academic collaborations, while also co-founding initiatives that expand access to technical education. My focus is on creating scalable, accessible systems that make a real difference for users.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed">
              When I’m not coding, you can usually find me running, playing basketball, or picking up the guitar.
            </p>
            
            <div className="mt-8">
              <h3 className="text-white text-xl font-semibold mb-4">
                Here are some technologies I work with:
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {technologies.map((tech, index) => (
                  <div key={index} className="flex items-center text-slate-300">
                    <span className="text-cyan-400 mr-3">▹</span>
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative group">
            <div className="relative z-10 rounded-lg overflow-hidden">
              <img 
                src={berwynImage} 
                alt="Berwyn" 
                className="w-full h-80 object-cover rounded-lg" 
              />
              <div className="absolute inset-0 bg-cyan-400/20 group-hover:bg-transparent transition-all duration-300 rounded-lg"></div>
            </div>
            <div className="absolute inset-0 border-2 border-cyan-400 rounded-lg translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
