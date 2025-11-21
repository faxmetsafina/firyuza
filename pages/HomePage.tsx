import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center relative">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl -z-10 opacity-60 pointer-events-none"></div>

      <div className="max-w-4xl px-4 relative z-10">
        <div className="mb-6 inline-block px-4 py-1.5 bg-blue-50 text-brand-blue-dark rounded-full text-sm font-semibold tracking-wide">
          Mechanical Engineer & Innovator
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-brand-dark leading-tight mb-6 tracking-tight">
          Firyuza Akhmetsafina
        </h1>
        
        <p className="text-xl md:text-2xl text-brand-gray max-w-3xl mx-auto mb-10 leading-relaxed font-light">
          Merging <span className="text-brand-blue font-medium">mechanics</span>, <span className="text-brand-blue font-medium">AI</span>, and <span className="text-brand-blue font-medium">entrepreneurship</span> to build sustainable technologies that solve real-world healthcare challenges.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Link
            to="/resume"
            className="w-full sm:w-auto bg-brand-blue-dark text-white font-semibold py-3.5 px-8 rounded-lg shadow-lg hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
          >
            View My Resume
          </Link>
          <Link
            to="/projects"
            className="w-full sm:w-auto bg-white text-brand-dark border border-slate-200 font-semibold py-3.5 px-8 rounded-lg shadow-md hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300"
          >
            See My Projects
          </Link>
          <Link
            to="/contact"
            className="w-full sm:w-auto text-brand-blue-dark font-semibold py-3.5 px-8 rounded-lg hover:bg-blue-50 transition-all duration-300"
          >
            Contact Me &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;