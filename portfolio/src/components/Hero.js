
import React from 'react';
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-cyan-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-cyan-600 rounded-full animate-pulse delay-1000"></div>
      </div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>
      
      <div className="max-w-4xl mx-auto px-6 text-center z-10">
        {/* Greeting */}
        <div className="mb-6">
          <span className="text-cyan-400 text-lg font-mono">Hi, my name is</span>
        </div>
        
        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          Berwyn
          <span className="text-cyan-400">.</span>
        </h1>
        
        {/* Tagline */}
        <h2 className="text-3xl md:text-5xl font-bold text-slate-300 mb-8 leading-tight">
          I craft digital experiences
          <br />
          <span className="text-cyan-400">that inspire.</span>
        </h2>
        
        {/* Description */}
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          I'm a full-stack developer passionate about creating reliable and scalable
          applications that make impact. I am passionate about systems design, AI, and education
        </p>
        
        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to='/project' className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-lg hover:bg-cyan-400/10 transition-all duration-300 text-lg font-semibold group">
            View My Work
            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300 inline-block">→</span>
          </Link>
          <Link to='/contact' className="bg-cyan-400 text-slate-900 px-8 py-4 rounded-lg hover:bg-cyan-300 transition-all duration-300 text-lg font-semibold">
            Get In Touch
          </Link>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};