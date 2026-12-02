import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Ban,
  CheckCircle2,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  FamilyPreviewPlayerId,
  GoalClipDecision,
  SATURDAY_MATCH,
  getFamilyReel,
  getPlayerById,
} from '../data/matchData';
import {
  GoalPlayFrameSvg,
  OpeningPassSvg,
  TeamCrestCoverSvg,
} from './MatchIllustrations';

interface FamilyReelScreenProps {
  decision: GoalClipDecision;
  activeFamilyId: FamilyPreviewPlayerId;
  onSelectFamily: (familyId: FamilyPreviewPlayerId) => void;
  onChangeDecision: () => void;
  onResetDemo: () => void;
}

export const FamilyReelScreen: React.FC<FamilyReelScreenProps> = ({
  decision,
  activeFamilyId,
  onSelectFamily,
  onChangeDecision,
  onResetDemo,
}) => {
  const mayaReel = getFamilyReel('maya', decision);
  const jordanReel = getFamilyReel('jordan', decision);
  const activeReel = activeFamilyId === 'maya' ? mayaReel : jordanReel;

  const confirmedGoalPlayer =
    decision.status === 'confirmed' ? getPlayerById(decision.playerId) : undefined;

  return (
    <section aria-labelledby="family-heading" className="space-y-8">
      {/* Pitch-Green Utilitarian Hero Header */}
      <div className="rounded-lg bg-[#102A24] text-[#FFF5E6] px-6 py-7 sm:px-8 sm:py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#FFF5E6]/80 tabular-nums">
              {SATURDAY_MATCH.weeklySendWindow}
              <span aria-hidden="true" className="mx-2 text-[#FFF5E6]/45">
                ·
              </span>
              {SATURDAY_MATCH.teamName} vs. {SATURDAY_MATCH.opponent}
            </p>
            <h1
              id="family-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#FFF5E6]"
            >
              Family reel preview
            </h1>
            <p className="text-sm sm:text-base text-[#FFF5E6]/85">
              See exactly what each family receives before Sunday&apos;s send.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onChangeDecision}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#D9F75B] px-5 py-2.5 text-sm font-bold text-[#102A24] hover:bg-[#cde950] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF5E6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              {decision.status === 'held' ? 'Review held clip' : 'Change decision'}
            </button>

            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#FFF5E6]/35 bg-transparent px-4 py-2.5 text-sm font-semibold text-[#FFF5E6] hover:bg-[#FFF5E6]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9F75B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 text-[#FFF5E6]/85" aria-hidden="true" />
              Reset demo
            </button>
          </div>
        </div>
      </div>

      {/* Decision Summary Strip + Family Switcher */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Segmented Family View Switcher */}
        <div
          role="tablist"
          aria-label="Choose family reel preview"
          className="inline-flex items-center gap-1 rounded-md border border-[#102A24]/25 bg-[#102A24]/[0.06] p-1 self-start"
        >
          <button
            type="button"
            role="tab"
            id="tab-maya"
            aria-selected={activeFamilyId === 'maya'}
            aria-controls="panel-family-reel"
            onClick={() => onSelectFamily('maya')}
            className={`min-h-[44px] inline-flex items-center gap-2.5 rounded-sm px-5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] ${
              activeFamilyId === 'maya'
                ? 'bg-[#102A24] text-[#FFF5E6]'
                : 'text-[#102A24] hover:bg-[#102A24]/8'
            }`}
          >
            <span
              className={`text-xl font-extrabold tabular-nums leading-none ${
                activeFamilyId === 'maya' ? 'text-[#D9F75B]' : 'text-[#102A24]'
              }`}
            >
              #14
            </span>
            <span>Maya Shah</span>
            <span
              className={`text-xs font-medium tabular-nums ${
                activeFamilyId === 'maya' ? 'text-[#FFF5E6]/80' : 'text-[#102A24]/70'
              }`}
            >
              ({mayaReel.clips.length} {mayaReel.clips.length === 1 ? 'clip' : 'clips'})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            id="tab-jordan"
            aria-selected={activeFamilyId === 'jordan'}
            aria-controls="panel-family-reel"
            onClick={() => onSelectFamily('jordan')}
            className={`min-h-[44px] inline-flex items-center gap-2.5 rounded-sm px-5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] ${
              activeFamilyId === 'jordan'
                ? 'bg-[#102A24] text-[#FFF5E6]'
                : 'text-[#102A24] hover:bg-[#102A24]/8'
            }`}
          >
            <span
              className={`text-xl font-extrabold tabular-nums leading-none ${
                activeFamilyId === 'jordan' ? 'text-[#D9F75B]' : 'text-[#102A24]'
              }`}
            >
              #4
            </span>
            <span>Jordan Lee</span>
            <span
              className={`text-xs font-medium tabular-nums ${
                activeFamilyId === 'jordan' ? 'text-[#FFF5E6]/80' : 'text-[#102A24]/70'
              }`}
            >
              ({jordanReel.clips.length} {jordanReel.clips.length === 1 ? 'clip' : 'clips'})
            </span>
          </button>
        </div>

        {/* Plain-text current goal clip status on Warm Cream */}
        <div className="text-sm font-semibold">
          {decision.status === 'held' && (
            <span className="inline-flex items-center gap-2 text-[#B84324]">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              Goal clip (18:42): Held for coach review
            </span>
          )}
          {decision.status === 'confirmed' && confirmedGoalPlayer && (
            <span className="inline-flex items-center gap-2 text-[#102A24]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Goal clip (18:42): Confirmed for #{confirmedGoalPlayer.jerseyNumber}{' '}
              {confirmedGoalPlayer.name}
            </span>
          )}
          {decision.status === 'excluded' && (
            <span className="inline-flex items-center gap-2 text-[#B84324]">
              <Ban className="h-4 w-4 shrink-0" aria-hidden="true" />
              Goal clip (18:42): Left out of weekly send
            </span>
          )}
        </div>
      </div>

      {/* Family Reel Preview Panel */}
      <div
        id="panel-family-reel"
        role="tabpanel"
        aria-labelledby={activeFamilyId === 'maya' ? 'tab-maya' : 'tab-jordan'}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left Column: Family Reel Cover */}
        <div className="lg:col-span-7 rounded-lg border border-[#102A24]/20 bg-[#FFFDF8] overflow-hidden">
          {activeReel.cover === 'team-crest' && (
            <TeamCrestCoverSvg
              playerName={activeReel.player.name}
              jerseyNumber={activeReel.player.jerseyNumber}
            />
          )}
          {activeReel.cover === 'opening-pass' && <OpeningPassSvg />}
          {activeReel.cover === 'goal-left-wing' && <GoalPlayFrameSvg frame={2} />}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#102A24]/15 px-6 py-5">
            <div className="flex items-center gap-4">
              <span className="text-4xl font-extrabold text-[#102A24] tabular-nums leading-none">
                #{activeReel.player.jerseyNumber}
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#102A24]">
                  {activeReel.player.name}&apos;s Saturday reel
                </h2>
                <p className="text-xs font-semibold text-[#B84324] mt-0.5">
                  Cover: {activeReel.coverLabel}
                </p>
              </div>
            </div>

            <div className="text-sm font-bold text-[#102A24] tabular-nums whitespace-nowrap shrink-0">
              {activeReel.clips.length}{' '}
              {activeReel.clips.length === 1 ? 'confirmed clip' : 'confirmed clips'}
            </div>
          </div>
        </div>

        {/* Right Column: Clips in This Family's Reel */}
        <div className="lg:col-span-5 rounded-lg border border-[#102A24]/20 bg-[#FFFDF8] overflow-hidden">
          <div className="border-b border-[#102A24]/15 bg-[#102A24]/[0.04] px-6 py-4 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#102A24]">Included highlights</h3>
            <span className="text-xs font-semibold text-[#B84324] tabular-nums">
              {activeReel.clips.length} total
            </span>
          </div>

          {activeReel.clips.length === 0 ? (
            <div className="p-6 space-y-5">
              <div className="space-y-2">
                <p className="font-display text-lg font-semibold text-[#102A24]">
                  No confirmed clips for {activeReel.player.name} yet
                </p>
                <p className="text-sm text-[#102A24]/80 leading-relaxed">
                  {decision.status === 'held'
                    ? "One match clip is still held for coach review. Until a clip is confirmed for Maya, her family reel uses the Oakridge U12 team crest as its cover."
                    : decision.status === 'excluded'
                      ? "The held goal clip was left out of this week's send. Maya's family reel shows the Oakridge U12 team crest as its cover."
                      : `The 18:42 goal clip is currently confirmed for #${confirmedGoalPlayer?.jerseyNumber} ${confirmedGoalPlayer?.name}. Maya's family reel uses the Oakridge U12 team crest as its cover.`}
                </p>
              </div>

              <button
                type="button"
                onClick={onChangeDecision}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#102A24]/30 bg-[#FFF5E6] px-4 py-2 text-sm font-semibold text-[#102A24] hover:bg-[#102A24]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] transition-colors cursor-pointer"
              >
                <span>
                  {decision.status === 'held' ? 'Review held clip' : 'Revisit clip decision'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#102A24]/15">
              {activeReel.clips.map((clip) => (
                <li key={clip.id} className="p-5 flex gap-4 items-start">
                  <div className="w-32 shrink-0">
                    {clip.artwork === 'opening-pass' ? (
                      <OpeningPassSvg
                        compact
                        showOverlay={false}
                        className="rounded-sm border border-[#102A24]/20"
                      />
                    ) : (
                      <GoalPlayFrameSvg
                        frame={2}
                        compact
                        showFrameOverlay={false}
                        className="rounded-sm border border-[#102A24]/20"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-[#102A24]">
                        {clip.title}
                      </h4>
                      <span className="text-xs font-semibold text-[#102A24]/70 tabular-nums shrink-0">
                        {clip.timestamp}
                      </span>
                    </div>
                    <p className="text-sm text-[#102A24]/80 leading-snug">{clip.summary}</p>
                    <div className="pt-1 flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#102A24]" aria-hidden="true" />
                      <span className="text-[#102A24]">
                        Confirmed for #{activeReel.player.jerseyNumber}
                      </span>
                      <span aria-hidden="true" className="text-[#102A24]/40 font-normal">
                        ·
                      </span>
                      <span className="text-[#B84324]">Illustrative frame</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
