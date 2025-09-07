import React from 'react';
import buzzlyImage from '../assets/buzzly.png'
import olympiaImage from '../assets/olympia.png'
import turwinImage from '../assets/turwin.png'

const Projects = () => {
  const featuredProjects = [
    {
      title: 'Buzzly AI UGC Generator',
      description: 'A full-stack that transforms structured product details into a marketing video with realistic AI avatar and product-specific B-rolls',
      technologies: ['Cloud Function', 'Firebase Storage', 'Firestore', 'React', 'Tailwind', 'Docker', 'RunwayML', 'OpenAI API', 'ZapCap', 'FFmpeg', 'Heygen'],
      github: 'https://github.com/Berwyn19/buzzly-frontend',
      image: buzzlyImage
    },
    {
      title: 'Olympia Physics Learning Platform',
      description: 'A virtual learning platform for Indonesian students prepping for the Indonesian Physics Olympiad. The web includes problem collections, crash course videos, and real-time progress tracker dashboard',
      technologies: ['React', 'Firebase Auth', 'Firestore', 'Storage', 'Firebase Real-tiem DB', 'Tailwind'],
      github: 'https://github.com/Berwyn19/olympia',
      image: olympiaImage
    },
    {
      title: 'Turwin AI-Powered Vulnerability Detection Tool',
      description: 'Turwin is an LLM-powered hackbot that detects API access control vulnerabilities in seconds, combining automation with human-like reasoning.',
      technologies: ['Burpsuite', 'Kubernetes', 'Python', 'React', 'OpenAI API', 'Playwright'],
      github: 'https://github.com/Turwin1729/turwin',
      image: turwinImage
    }
  ];

  const otherProjects = [
    {
      title: 'Adaptive Bayesian Knowledge Trace for Personalized Learning',
      description: 'A BKT-based algorithm to select problems for adaptive problem set creation tailored to past student performance',
      technologies: ['Python', 'Probability and Statistics'],
      github: 'https://github.com/Berwyn19/AdaptiveBKT',
    },
    {
      title: 'Multi-Agent LLM for Flash Fiction Writing',
      description: 'Introduced 3 agentic LLM framework for creative writing task with iterative drafting and refinement',
      technologies: ['Python', 'OpenAI API', 'Gemini API'],
      github: 'https://github.com/Berwyn19/MultiAgentLLM',
    },
    {
      title: 'Virtual Bowling from The Ground Up',
      description: 'Built a Semi-Virtual Bowling Game on RISC-V that combines real ball throws with sensor integration and a custom C graphics engine to simulate realistic virtual pin reactions',
      technologies: ['C', 'DWEII VL53L1X Sensor', 'RISC-V'],
      github: 'https://github.com/Berwyn19/VirtBowling',
    }
  ];

  return (
    <section id="work" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center mb-16">
          <h2 className="text-3xl font-bold text-white">
            <span className="text-cyan-400 text-xl font-mono mr-2">03.</span>
            Some Things I've Built
          </h2>
          <div className="ml-6 h-px bg-slate-600 flex-1"></div>
        </div>

        {/* Featured Projects */}
        <div className="space-y-20 mb-20">
          {featuredProjects.map((project, index) => (
            <div 
              key={index} 
              className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Project Image Placeholder */}
        <div className="lg:w-1/2 relative group">
        <div className="relative overflow-hidden rounded-xl shadow-lg">
            {project.image ? (
            <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500" 
            />
            ) : (
            <div className="w-full h-64 bg-slate-800 flex items-center justify-center">
                <div className="text-slate-400 text-lg font-mono">{project.title}</div>
            </div>
            )}
            <div className="absolute inset-0 bg-cyan-400/10 group-hover:bg-transparent transition-all duration-300"></div>
        </div>
        </div>
              
              {/* Project Info */}
              <div className={`lg:w-1/2 ${index % 2 === 1 ? 'lg:text-right' : ''}`}>
                <p className="text-cyan-400 font-mono text-sm mb-2">Featured Project</p>
                <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                <div className="bg-slate-800/80 p-6 rounded-xl shadow-lg mb-4">
                  <p className="text-slate-300 leading-relaxed">{project.description}</p>
                </div>
                <div className={`flex flex-wrap gap-3 mb-6 font-mono text-sm ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                {project.technologies.map((tech, techIndex) => (
                    <span 
                    key={techIndex} 
                    className="bg-slate-800 text-cyan-300 px-3 py-1 rounded-full shadow-sm border border-slate-700 hover:bg-slate-700 transition"
                    >
                    {tech}
                    </span>
                ))}
                </div>
                <div className={`flex gap-4 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                  <a href={project.github} className="text-slate-400 hover:text-cyan-400 transition-colors">
                    {/* GitHub icon */}
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div>
        <h3 className="text-2xl font-bold text-white mb-12 text-center">
            Other Noteworthy Projects
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
            <div 
                key={index} 
                className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-all duration-300 group shadow-lg flex flex-col"
            >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                <div className="text-cyan-400">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                    </svg>
                </div>
                <div className="flex gap-3">
                    <a 
                    href={project.github} 
                    className="text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    </a>
                </div>
                </div>

                {/* Title */}
                <h4 className="text-white text-xl font-semibold mb-3 group-hover:text-cyan-400 transition-colors">
                {project.title}
                </h4>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 font-mono text-xs mt-auto">
                {project.technologies.map((tech, techIndex) => (
                    <span 
                    key={techIndex} 
                    className="bg-slate-800 text-cyan-300 px-3 py-1 rounded-full shadow-sm border border-slate-700 hover:bg-slate-700 transition"
                    >
                    {tech}
                    </span>
                ))}
                </div>
            </div>
            ))}
        </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
