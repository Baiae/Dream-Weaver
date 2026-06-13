
import React from 'react';
import { DreamPlan, TeamMember, Milestone } from '../types';

interface Props {
  dream: string;
  plan: DreamPlan;
  team: TeamMember[];
  motivation: string;
}

const Dashboard: React.FC<Props> = ({ dream, plan, team, motivation }) => {
  return (
    <div className="max-w-6xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 px-4 pb-20">
      {/* Motivation Header */}
      <div className="lg:col-span-3 mb-4">
        <div className="p-8 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl backdrop-blur-md">
          <p className="text-2xl italic font-light text-indigo-100 text-center">"{motivation}"</p>
        </div>
      </div>

      {/* Main Roadmap */}
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          The Roadmap
        </h2>
        <div className="space-y-4">
          {plan.milestones.map((milestone, idx) => (
            <div key={idx} className="relative pl-10 group">
              {idx !== plan.milestones.length - 1 && (
                <div className="absolute left-4 top-8 bottom-[-16px] w-0.5 bg-slate-700 group-hover:bg-indigo-500/30 transition-colors"></div>
              )}
              <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-slate-800 border-2 border-indigo-500 flex items-center justify-center text-indigo-400 font-bold text-sm z-10">
                {idx + 1}
              </div>
              <div className="p-6 bg-slate-800/40 rounded-2xl border border-slate-700/50 hover:bg-slate-800/60 transition-all">
                <h3 className="text-lg font-semibold text-white mb-1">{milestone.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar: Dream & Team */}
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            The Vision
          </h2>
          <div className="p-5 bg-slate-800/60 rounded-2xl border border-slate-700 border-l-4 border-l-indigo-500">
            <p className="text-slate-300 italic">"{dream}"</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            The Team
          </h2>
          <div className="space-y-3">
            {team.map((member) => (
              <div key={member.id} className="flex items-center gap-4 p-4 bg-slate-800/40 rounded-xl border border-slate-700/50">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold shrink-0">
                  {member.name[0]}
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">{member.name}</h4>
                  <p className="text-slate-400 text-xs">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
