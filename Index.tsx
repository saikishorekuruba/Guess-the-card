import { useAuth } from '@/hooks/useAuth';
import { LoginScreen } from '@/components/game/LoginScreen';
import { GameBoard } from '@/components/game/GameBoard';
import { StatsPanel } from '@/components/game/StatsPanel';
import { UserHeader } from '@/components/game/UserHeader';

const Index = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-2 text-5xl animate-pulse">
            <span className="text-red-400">♥</span>
            <span className="text-amber-400">♠</span>
            <span className="text-red-400">♦</span>
            <span className="text-amber-400">♣</span>
          </div>
          <p className="text-white/70">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 flex flex-col">
      {/* Header */}
      <header className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 md:p-6">
        <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
          <span className="text-red-400">♥</span>
          Guess the Card
          <span className="text-amber-400">♠</span>
        </h1>
        <UserHeader />
      </header>

      {/* Stats */}
      <div className="flex justify-center px-4">
        <StatsPanel />
      </div>

      {/* Game Area */}
      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        <GameBoard />
      </main>

      {/* Decorative footer */}
      <footer className="text-center py-4 text-white/40 text-sm">
        Track the winning card through the shuffle!
      </footer>
    </div>
  );
};

export default Index;
