import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FamilyPreviewPlayerId,
  GoalClipDecision,
  INITIAL_DECISION,
  PlayerId,
  ScreenId,
  clearPersistedState,
  getPlayerById,
  loadPersistedState,
  savePersistedState,
} from './data/matchData';
import { MatchQueueScreen } from './components/MatchQueueScreen';
import { ReviewPlayScreen } from './components/ReviewPlayScreen';
import { FamilyReelScreen } from './components/FamilyReelScreen';

export default function App() {
  const [initialState] = useState(() => loadPersistedState());
  const [decision, setDecision] = useState<GoalClipDecision>(initialState.decision);
  const [activeScreen, setActiveScreen] = useState<ScreenId>(initialState.activeScreen);
  const [activeFamilyId, setActiveFamilyId] = useState<FamilyPreviewPlayerId>(
    initialState.activeFamilyId,
  );
  const [resetCounter, setResetCounter] = useState(0);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    savePersistedState({
      decision,
      activeScreen,
      activeFamilyId,
    });
  }, [decision, activeScreen, activeFamilyId]);

  const handleConfirmPlayer = (playerId: PlayerId) => {
    const player = getPlayerById(playerId);
    setDecision({ status: 'confirmed', playerId });
    if (playerId === 'maya' || playerId === 'jordan') {
      setActiveFamilyId(playerId);
    }
    setActiveScreen('family');
    setStatusNotice(
      player
        ? `Confirmed Goal from the left wing (18:42) for #${player.jerseyNumber} ${player.name}.`
        : 'Player confirmed for this clip.',
    );
  };

  const handleLeaveClipOut = () => {
    setDecision({ status: 'excluded', playerId: null });
    setActiveScreen('family');
    setStatusNotice(
      "Left Goal from the left wing (18:42) out of this week's send. Jordan's opening pass remains available.",
    );
  };

  const handleResetDemo = () => {
    clearPersistedState();
    setDecision(INITIAL_DECISION);
    setActiveFamilyId('maya');
    setResetCounter((c) => c + 1);
    setStatusNotice('Demo reset to initial state: Goal from the left wing (18:42) is held again.');
  };

  const navigateTo = (screen: ScreenId) => {
    setActiveScreen(screen);
    setStatusNotice(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF5E6] text-[#102A24]">
      {/* Utilitarian Top Bar Contract: 3 zones — Wordmark | Single-line Screen Nav | 1 Utility Action */}
      <header className="sticky top-0 z-30 border-b border-[#102A24]/20 bg-[#FFF5E6]/95 backdrop-blur-xs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('queue')}
            className="font-display text-2xl font-bold tracking-tight text-[#102A24] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] rounded"
          >
            SidelineReel
          </button>

          {/* Zone 2: Concise Single-Line Navigation */}
          <nav
            aria-label="Prototype screens"
            className="flex items-center gap-5 sm:gap-8 text-sm font-semibold overflow-x-auto"
          >
            <button
              type="button"
              onClick={() => navigateTo('queue')}
              aria-current={activeScreen === 'queue' ? 'page' : undefined}
              className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] ${
                activeScreen === 'queue'
                  ? 'border-[#102A24] text-[#102A24]'
                  : 'border-transparent text-[#102A24]/70 hover:text-[#102A24]'
              }`}
            >
              1. Match Queue
            </button>
            <button
              type="button"
              onClick={() => navigateTo('review')}
              aria-current={activeScreen === 'review' ? 'page' : undefined}
              className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] ${
                activeScreen === 'review'
                  ? 'border-[#102A24] text-[#102A24]'
                  : 'border-transparent text-[#102A24]/70 hover:text-[#102A24]'
              }`}
            >
              2. Review Play
            </button>
            <button
              type="button"
              onClick={() => navigateTo('family')}
              aria-current={activeScreen === 'family' ? 'page' : undefined}
              className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] ${
                activeScreen === 'family'
                  ? 'border-[#102A24] text-[#102A24]'
                  : 'border-transparent text-[#102A24]/70 hover:text-[#102A24]'
              }`}
            >
              3. Family Reels
            </button>
          </nav>

          {/* Zone 3: 1 Utility Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#102A24]/30 bg-[#FFF5E6] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#102A24] hover:bg-[#102A24]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset demo
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {statusNotice && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-center justify-between gap-4 rounded-md border border-[#102A24]/25 bg-[#FFFDF8] px-4 py-3 text-sm font-medium text-[#102A24]"
          >
            <span>{statusNotice}</span>
            <button
              type="button"
              onClick={() => setStatusNotice(null)}
              className="text-xs font-semibold text-[#B84324] underline underline-offset-2 hover:text-[#102A24] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {activeScreen === 'queue' && (
          <MatchQueueScreen
            decision={decision}
            onReviewClip={() => navigateTo('review')}
            onPreviewFamilyReels={() => navigateTo('family')}
          />
        )}

        {activeScreen === 'review' && (
          <ReviewPlayScreen
            decision={decision}
            resetCounter={resetCounter}
            onConfirmPlayer={handleConfirmPlayer}
            onLeaveClipOut={handleLeaveClipOut}
            onBackToQueue={() => navigateTo('queue')}
          />
        )}

        {activeScreen === 'family' && (
          <FamilyReelScreen
            decision={decision}
            activeFamilyId={activeFamilyId}
            onSelectFamily={setActiveFamilyId}
            onChangeDecision={() => navigateTo('review')}
            onResetDemo={handleResetDemo}
          />
        )}
      </main>
    </div>
  );
}
