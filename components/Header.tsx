
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="pt-12 pb-6 text-center">
      <div className="inline-flex items-center justify-center p-3 mb-4 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 shadow-xl">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
        </svg>
      </div>
      <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
        Dream <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Weaver</span>
      </h1>
      <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto px-4">
        Articulate your vision. Build your board. Execute your plan.
      </p>
    </header>
  );
};

export default Header;
