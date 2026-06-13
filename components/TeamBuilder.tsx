
import React, { useEffect, useState } from 'react';
import { TeamMember } from '../types';
import { generateTeamSuggestions } from '../services/geminiService';
import Spinner from './common/Spinner';

interface Props {
  onComplete: (team: TeamMember[]) => void;
}

const TeamBuilder: React.FC<Props> = ({ onComplete }) => {
  const [suggestions, setSuggestions] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const team = await generateTeamSuggestions("The Dream"); // In a real app we'd pass the actual dream
        setSuggestions(team);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);

  if (loading) return (
    <div className="text-center py-20">
      <Spinner />
      <p className="text-indigo-300 mt-4 animate-pulse">Assembling your advisory board...</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">Your Dream Team</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {suggestions.map((member) => (
          <div key={member.id} className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700 backdrop-blur-sm hover:border-indigo-500 transition-colors group">
            <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="text-indigo-400 font-bold text-xl">{member.name[0]}</span>
            </div>
            <h3 className="text-xl font-semibold text-white">{member.name}</h3>
            <p className="text-indigo-400 text-sm mb-2">{member.role}</p>
          </div>
        ))}
      </div>
      <button
        onClick={() => onComplete(suggestions)}
        className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-xl transition-all"
      >
        Meet the Team & View Dashboard
      </button>
    </div>
  );
};

export default TeamBuilder;
