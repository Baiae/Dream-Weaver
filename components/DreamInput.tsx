
import React, { useState } from 'react';

interface Props {
  onDreamSubmit: (dream: string) => void;
  isLoading: boolean;
  error: string | null;
}

const DreamInput: React.FC<Props> = ({ onDreamSubmit, isLoading, error }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onDreamSubmit(input);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-12 px-4">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What is your big dream? (e.g., 'I want to open a zero-waste bakery in Brooklyn')"
            className="relative w-full min-h-[160px] p-6 text-lg bg-slate-800 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
            disabled={isLoading}
          />
        </div>
        {error && <p className="text-red-400 text-sm text-center font-medium">{error}</p>}
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2"
        >
          {isLoading ? 'Weaving...' : 'Begin Weaving'}
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default DreamInput;
