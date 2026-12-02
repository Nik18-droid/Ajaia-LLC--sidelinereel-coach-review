import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Ban,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  GOAL_LEFT_WING_CLIP,
  GoalClipDecision,
  MATCH_ROSTER,
  PlayerId,
  SATURDAY_MATCH,
  getPlayerById,
} from '../data/matchData';
import { GoalPlayFrameSvg } from './MatchIllustrations';

interface ReviewPlayScreenProps {
  decision: GoalClipDecision;
  resetCounter: number;
  onConfirmPlayer: (playerId: PlayerId) => void;
  onLeaveClipOut: () => void;
  onBackToQueue: () => void;
}

export const ReviewPlayScreen: React.FC<ReviewPlayScreenProps> = ({
  decision,
  resetCounter,
  onConfirmPlayer,
  onLeaveClipOut,
  onBackToQueue,
}) => {
  const [activeFrame, setActiveFrame] = useState<1 | 2>(1);
  const [selectedPlayerId, setSelectedPlayerId] = useState<PlayerId | null>(
    decision.status === 'confirmed' ? decision.playerId : null,
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (decision.status === 'held') {
      setSelectedPlayerId(null);
      setActiveFrame(1);
      setValidationError(null);
    } else if (decision.status === 'excluded') {
      setSelectedPlayerId(null);
      setValidationError(null);
    } else if (decision.status === 'confirmed') {
      setSelectedPlayerId(decision.playerId);
      setValidationError(null);
    }
  }, [decision, resetCounter]);

  const currentConfirmedPlayer =
    decision.status === 'confirmed' ? getPlayerById(decision.playerId) : undefined;

  const handleSelectPlayer = (playerId: PlayerId) => {
    setSelectedPlayerId(playerId);
    if (validationError) {
      setValidationError(null);
    }
  };

  const handleConfirmClick = () => {
    if (!selectedPlayerId) {
      setValidationError('Please select a player from the match roster before confirming.');
      return;
    }
    setValidationError(null);
    onConfirmPlayer(selectedPlayerId);
  };

  const handleLeaveOutClick = () => {
    setValidationError(null);
    onLeaveClipOut();
  };

  return (
    <section aria-labelledby="review-heading" className="space-y-6">
      {/* Pitch-Green Utilitarian Hero Header */}
      <div className="rounded-lg bg-[#102A24] text-[#FFF5E6] px-6 py-6 sm:px-8 sm:py-7 space-y-3">
        <button
          type="button"
          onClick={onBackToQueue}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFF5E6]/80 hover:text-[#FFF5E6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9F75B] rounded cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to match review queue
        </button>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#FFF5E6]/75 tabular-nums">
              {SATURDAY_MATCH.dateLabel}
              <span aria-hidden="true" className="mx-2 text-[#FFF5E6]/45">
                ·
              </span>
              {SATURDAY_MATCH.teamName} vs. {SATURDAY_MATCH.opponent}
              <span aria-hidden="true" className="mx-2 text-[#FFF5E6]/45">
                ·
              </span>
              Illustrative review frames
            </p>
            <h1
              id="review-heading"
              className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#FFF5E6]"
            >
              {GOAL_LEFT_WING_CLIP.title}
            </h1>
          </div>

          {decision.status === 'confirmed' && currentConfirmedPlayer && (
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9F75B] whitespace-nowrap shrink-0">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Currently confirmed: #{currentConfirmedPlayer.jerseyNumber}{' '}
              {currentConfirmedPlayer.name}
            </p>
          )}
          {decision.status === 'excluded' && (
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFF5E6]/85 whitespace-nowrap shrink-0">
              <Ban className="h-4 w-4" aria-hidden="true" />
              Currently left out of weekly send
            </p>
          )}
        </div>
      </div>

      {/* Main 2-column Utilitarian Review Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Two-Frame Illustrative Viewer */}
        <div className="lg:col-span-7 space-y-3">
          <div className="rounded-lg border border-[#102A24]/20 bg-[#FFFDF8] overflow-hidden">
            <GoalPlayFrameSvg frame={activeFrame} />

            {/* Frame Navigation & Explanation Bar */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-[#102A24]/15 px-5 py-4 bg-[#FFFDF8]">
              <div className="space-y-1">
                <div className="text-sm font-bold text-[#102A24] tabular-nums">
                  Frame {activeFrame} of 2
                  <span aria-hidden="true" className="mx-2 text-[#102A24]/40 font-normal">
                    ·
                  </span>
                  <span className="text-[#B84324]">
                    {activeFrame === 1 ? '18:42.1' : '18:42.8'}
                  </span>
                </div>
                <p className="text-sm text-[#102A24]/80">
                  {activeFrame === 1
                    ? 'Leading digit is obscured by the defender; only 4 is visible.'
                    : 'Defender moves clear; full jersey number 14 is visible.'}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveFrame(1)}
                  disabled={activeFrame === 1}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#102A24]/30 bg-[#FFF5E6] px-4 py-2 text-sm font-semibold text-[#102A24] hover:bg-[#102A24]/8 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous frame
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFrame(2)}
                  disabled={activeFrame === 2}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] cursor-pointer ${
                    activeFrame === 1
                      ? 'bg-[#D9F75B] text-[#102A24] border border-[#102A24]/25 hover:bg-[#cde950]'
                      : 'border border-[#102A24]/25 bg-[#FFF5E6] text-[#102A24] opacity-40 cursor-not-allowed'
                  }`}
                >
                  Next frame
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs font-medium text-[#B84324]">
            Illustrative footage only — rendered for prototype review rather than live match video
            playback.
          </p>
        </div>

        {/* Right Column: Match Roster Selection & Decision Controls */}
        <div className="lg:col-span-5 rounded-lg border border-[#102A24]/20 bg-[#FFFDF8] p-6 space-y-5">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#B84324]">Coach verification</p>
            <h2 className="font-display text-2xl font-semibold text-[#102A24]">
              Select player from match roster
            </h2>
            <p className="text-sm text-[#102A24]/80">
              Held because the jersey looked like <strong className="font-bold">#4</strong> or{' '}
              <strong className="font-bold">#14</strong>. Choose the player to include this goal in
              their family reel.
            </p>
          </div>

          {/* Accessible Radio Group for Match Roster */}
          <div role="radiogroup" aria-label="Match roster" className="space-y-2.5">
            {MATCH_ROSTER.map((player) => {
              const isSelected = selectedPlayerId === player.id;
              return (
                <button
                  key={player.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectPlayer(player.id)}
                  className={`w-full min-h-[64px] flex items-center justify-between gap-4 rounded-md border px-4 py-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] ${
                    isSelected
                      ? 'border-[#102A24] bg-[#D9F75B]/35 ring-1 ring-[#102A24]'
                      : 'border-[#102A24]/20 bg-[#FFF5E6]/55 hover:border-[#102A24]/45 hover:bg-[#FFF5E6]'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="text-3xl font-extrabold text-[#102A24] tabular-nums w-14 text-center leading-none shrink-0">
                      #{player.jerseyNumber}
                    </span>

                    <div className="min-w-0">
                      <div className="text-base font-bold text-[#102A24] truncate">
                        {player.name}
                      </div>
                      <div className="text-xs text-[#102A24]/75 truncate">
                        {player.position}
                        {player.isCandidateForHeldClip && (
                          <>
                            <span aria-hidden="true" className="mx-1.5 text-[#102A24]/40">
                              ·
                            </span>
                            <span className="font-semibold text-[#B84324]">Possible match</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-[#102A24] bg-[#102A24] text-[#D9F75B]'
                        : 'border-[#102A24]/35 bg-[#FFFDF8]'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Validation alert if Confirm is clicked without selection */}
          {validationError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-md border border-[#B84324]/40 bg-[#FFF5E6] px-4 py-3 text-sm font-semibold text-[#B84324]"
            >
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Decision Buttons */}
          <div className="space-y-3 pt-1">
            <button
              type="button"
              onClick={handleConfirmClick}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-md bg-[#D9F75B] border border-[#102A24]/25 px-5 py-3 text-base font-bold text-[#102A24] hover:bg-[#cde950] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] transition-colors cursor-pointer"
            >
              Confirm player
            </button>

            <button
              type="button"
              onClick={handleLeaveOutClick}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md border border-[#102A24]/30 bg-[#FFF5E6] px-5 py-2.5 text-sm font-semibold text-[#102A24] hover:bg-[#102A24]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] transition-colors cursor-pointer"
            >
              Leave clip out
            </button>

            <p className="text-xs text-[#102A24]/75 text-center">
              Leaving this clip out keeps Jordan&apos;s confirmed opening pass in the weekly send.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
