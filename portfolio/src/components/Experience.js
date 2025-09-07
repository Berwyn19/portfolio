import React, { useState } from 'react';

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const experiences = [
    {
      company: 'Telkomsel',
      role: 'Machine Learning Engineer',
      period: 'June 2025 - August 2025',
      responsibilities: [
        'Built and productionized a configurable CatBoost-based classification pipeline in Python, integrating YAML-driven hyperparameter tuning, automated training/evaluation split, and model persistence with Joblib',
        'Contributed to the migration of MyTelkomsel app’s search infrastructure from Gemini Vertex AI to a scalable in-house solution, targeting a 90% reduction in annual infrastructure costs (from $300K to $30K)',
        'Engineered and processed over 10 billion clickstream records using BigQuery using SQL, joining complex datasets from multiple sources to create high-quality training data for machine learning models',
        'Developed a dual-branch ResNet50 model for deepfake detection by combining RGB and frequency-domain (DCT) features, implemented custom PyTorch data pipeline with augmentations, and achieved robust classification performance through feature-level fusion.'
      ]
    },
    {
      company: 'Stanford Materials Science',
      role: 'Machine Learning Research Assistant',
      period: 'June 2024 - August 2025',
      responsibilities: [
        'Constructed a machine learning pipeline in PyTorch and C++ to demonstrate that lightweight, interpretable Moment Tensor Potentials (MTP, implemented in C++) can achieve 90% of the accuracy of state-of-the-art equivariant neural networks (trained in PyTorch) for interlayer interactions using a split-layer dataset approach',
        <>
          Co-authored a peer-reviewed paper introducing a novel split-model framework and holistic validation metrics, achieving 10x increase in energy and force prediction accuracy over conventional models.{' '}
          <a 
            href="https://arxiv.org/abs/2503.15432" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-cyan-400 hover:underline"
          >
            [Read Paper]
          </a>
        </>,
        'Developed a Python script to automate model training, evaluation, and deployment with Python subprocess'
      ]
    }
  ];

  return (
    <section 
      id="experience" 
      className="min-h-screen py-20 bg-slate-900 flex items-center overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 w-full overflow-x-hidden">
        {/* Heading */}
        <div className="flex items-center mb-16">
          <h2 className="text-3xl font-bold text-white">
            <span className="text-cyan-400 text-xl font-mono mr-2">02.</span>
            Where I've Worked
          </h2>
          <div className="ml-6 h-px bg-slate-600 flex-1"></div>
        </div>
        
        <div className="flex flex-col md:flex-row">
          {/* Tab Navigation */}
          <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible mb-8 md:mb-0 w-full md:w-auto no-scrollbar">
            {experiences.map((exp, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-3 text-left border-l-2 md:border-l-2 md:border-b-0 border-b-2 transition-all duration-300 flex-shrink-0 ${
                  activeTab === index
                    ? 'border-cyan-400 text-cyan-400 bg-cyan-400/10'
                    : 'border-slate-600 text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50'
                }`}
              >
                {exp.company}
              </button>
            ))}
          </div>
          
          {/* Content */}
          <div className="md:ml-8 flex-1">
            <div className="min-h-[400px]">
              <h3 className="text-xl font-semibold text-white mb-2">
                {experiences[activeTab].role}
                <span className="text-cyan-400"> @ {experiences[activeTab].company}</span>
              </h3>
              <p className="text-slate-400 font-mono text-sm mb-6">
                {experiences[activeTab].period}
              </p>
              <ul className="space-y-4">
                {experiences[activeTab].responsibilities.map((responsibility, index) => (
                  <li key={index} className="flex items-start text-slate-300">
                    <span className="text-cyan-400 mr-3 mt-1">▹</span>
                    <span className="leading-relaxed">{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
