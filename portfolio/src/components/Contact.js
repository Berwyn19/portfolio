import React from 'react';

export default function Contact() {
  return (
    <section 
      id="contact" 
      className="min-h-screen py-20 bg-slate-900 flex items-center"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mb-6">
          <span className="text-cyan-400 text-xl font-mono">04. What's Next?</span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
          Get In Touch
        </h2>
        
        <p className="text-slate-300 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
          I'm always interested in new opportunities and exciting projects. Whether you have 
          a question, want to collaborate, or just want to say hi, my inbox is always open. 
          You can reach me at{" "}
          <a 
            href="mailto:berwyn@stanford.edu" 
            className="text-cyan-400 hover:underline"
          >
            berwyn@stanford.edu
          </a>.
        </p>
        
        <a 
        href="https://drive.google.com/file/d/1YqsWd87L8HuHmUOmqwhq_M-ZIscJfy_2/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-cyan-400 text-slate-900 px-8 py-4 rounded-lg hover:bg-cyan-300 transition-all duration-300 text-lg font-semibold inline-block mb-16"
        >
        Download Resume
        </a>
        
        {/* Social Links */}
        <div className="flex justify-center space-x-6">
          <a 
            href="https://github.com/Berwyn19/" 
            className="text-slate-400 hover:text-cyan-400 transition-colors duration-300"
            aria-label="GitHub"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>
          <a 
            href="https://www.linkedin.com/in/berwynb/" 
            className="text-slate-400 hover:text-cyan-400 transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
