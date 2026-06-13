
import React, { useState, useCallback, useEffect } from 'react';
import { AppState, DreamPlan, TeamMember } from './types';
import { generateDreamPlan, generateMotivation } from './services/geminiService';
import Header from './components/Header';
import DreamInput from './components/DreamInput';
import TeamBuilder from './components/TeamBuilder';
import Dashboard from './components/Dashboard';
import Spinner from './components/common/Spinner';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.DREAM_INPUT);
  const [dream, setDream] = useState<string>('');
  const [plan, setPlan] = useState<DreamPlan | null>(null);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [motivation, setMotivation] = useState<string>('');

  const handleDreamSubmit = async (userDream: string) => {
    setIsLoading(true);
    setError(null);
    setDream(userDream);
    setAppState(AppState.PLAN_GENERATING);

    try {
      const generatedPlan = await generateDreamPlan(userDream);
      setPlan(generatedPlan);
      setAppState(AppState.TEAM_BUILDING);
    } catch (err) {
      setError('Failed to generate a plan. Please check your connection and try again.');
      setAppState(AppState.DREAM_INPUT);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTeamBuildingComplete = (finalTeam: TeamMember[]) => {
    setTeam(finalTeam);
    setAppState(AppState.DASHBOARD);
  };
  
  const fetchMotivation = useCallback(async () => {
    try {
      const quote = await generateMotivation();
      setMotivation(quote);
    } catch (err) {
      console.error("Failed to fetch motivation:", err);
      setMotivation("Every great dream begins with a dreamer.");
    }
  }, []);

  useEffect(() => {
    if (appState === AppState.DASHBOARD) {
      fetchMotivation();
    }
  }, [appState, fetchMotivation]);

  const renderContent = () => {
    switch (appState) {
      case AppState.DREAM_INPUT:
        return <DreamInput onDreamSubmit={handleDreamSubmit} isLoading={isLoading} error={error} />;
      case AppState.PLAN_GENERATING:
        return (
          <div className="text-center text-white py-20">
            <Spinner />
            <p className="mt-4 text-xl font-light text-indigo-300 animate-pulse italic">
              "Threads of vision weaving into strategy..."
            </p>
          </div>
        );
      case AppState.TEAM_BUILDING:
        return <TeamBuilder onComplete={handleTeamBuildingComplete} />;
      case AppState.DASHBOARD:
        return plan && <Dashboard dream={dream} plan={plan} team={team} motivation={motivation} />;
      default:
        return <DreamInput onDreamSubmit={handleDreamSubmit} isLoading={isLoading} error={error} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Background Orbs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full"></div>
      </div>

      <Header />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      
      {appState === AppState.DASHBOARD && (
        <footer className="text-center py-10 opacity-50 text-sm">
          Built with Gemini • Powered by Your Ambition
        </footer>
      )}
    </div>
  );
};

export default App;
