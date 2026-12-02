import React from 'react';
import { AlertCircle, ArrowRight, Ban, CheckCircle2, Eye } from 'lucide-react';
import {
  GOAL_LEFT_WING_CLIP,
  GoalClipDecision,
  OPENING_PASS_CLIP,
  SATURDAY_MATCH,
  getPlayerById,
} from '../data/matchData';
import { GoalPlayFrameSvg, OpeningPassSvg } from './MatchIllustrations';

interface MatchQueueScreenProps {
  decision: GoalClipDecision;
  onReviewClip: () => void;
  onPreviewFamilyReels: () => void;
}

export const MatchQueueScreen: React.FC<MatchQueueScreenProps> = ({
  decision,
  onReviewClip,
  onPreviewFamilyReels,
}) => {
  const confirmedGoalPlayer =
    decision.status === 'confirmed' ? getPlayerById(decision.playerId) : undefined;

  const summaryText =
    decision.status === 'held'
      ? '1 clip confirmed · 1 clip held for jersey check'
      : decision.status === 'confirmed'
        ? '2 clips confirmed · Ready for weekly family send'
        : '1 clip confirmed · 1 clip left out · Ready for weekly family send';

  return (
    <section aria-labelledby="queue-heading" className="space-y-8">
      {/* Pitch-Green Utilitarian Matchday Hero */}
      <div className="rounded-lg bg-[#102A24] text-[#FFF5E6] px-6 py-7 sm:px-8 sm:py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#FFF5E6]/80 tabular-nums">
              {SATURDAY_MATCH.dateLabel}
              <span aria-hidden="true" className="mx-2 text-[#FFF5E6]/45">
                ·
              </span>
              {SATURDAY_MATCH.teamName} vs. {SATURDAY_MATCH.opponent}
              <span aria-hidden="true" className="mx-2 text-[#FFF5E6]/45">
                ·
              </span>
              Final {SATURDAY_MATCH.score}
            </p>
            <h1
              id="queue-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#FFF5E6]"
            >
              Match review queue
            </h1>
            <p className="text-sm sm:text-base text-[#FFF5E6]/85 tabular-nums">{summaryText}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onPreviewFamilyReels}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#FFF5E6]/35 bg-transparent px-4 py-2.5 text-sm font-semibold text-[#FFF5E6] hover:bg-[#FFF5E6]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9F75B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="h-4 w-4 text-[#FFF5E6]/85" aria-hidden="true" />
              Preview family reels
            </button>
          </div>
        </div>
      </div>

      {/* Utilitarian Match Clip List on Warm Cream */}
      <div className="rounded-lg border border-[#102A24]/20 bg-[#FFFDF8] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#102A24]/15 bg-[#102A24]/[0.04] px-6 py-3.5 text-xs font-semibold tracking-wide">
          <span className="text-[#B84324]">Saturday match highlights · 2 clips</span>
          <span className="text-[#102A24]/75 tabular-nums">{SATURDAY_MATCH.weeklySendWindow}</span>
        </div>

        <div className="divide-y divide-[#102A24]/15">
          {/* Clip 1: Confirmed Opening Pass */}
          <article className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 items-center">
            <div className="md:col-span-4 lg:col-span-3">
              <OpeningPassSvg compact className="rounded-md border border-[#102A24]/20" />
            </div>

            <div className="md:col-span-5 lg:col-span-6 space-y-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-display text-xl font-semibold text-[#102A24]">
                  {OPENING_PASS_CLIP.title}
                </h2>
                <span className="text-sm font-semibold text-[#102A24]/70 tabular-nums">
                  {OPENING_PASS_CLIP.timestamp}
                </span>
              </div>

              <p className="text-sm text-[#102A24]/80 leading-relaxed">
                {OPENING_PASS_CLIP.summary}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-sm font-semibold text-[#102A24]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#102A24]" aria-hidden="true" />
                <span>Confirmed for #4 Jordan Lee</span>
                <span aria-hidden="true" className="text-[#102A24]/40 font-normal">
                  ·
                </span>
                <span className="font-normal text-[#102A24]/75">
                  Included in Jordan&apos;s family reel
                </span>
              </div>
            </div>

            <div className="md:col-span-3 flex md:justify-end items-center">
              <div className="flex items-center gap-3 text-right">
                <span
                  aria-label="Jersey number 4"
                  className="text-4xl font-extrabold text-[#102A24] tabular-nums leading-none"
                >
                  #4
                </span>
                <div className="text-left">
                  <div className="text-sm font-semibold text-[#102A24]">Jordan Lee</div>
                  <div className="text-xs font-medium text-[#102A24]/70">Confirmed</div>
                </div>
              </div>
            </div>
          </article>

          {/* Clip 2: Held / Reviewed Goal from Left Wing */}
          <article className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 items-center bg-[#FFF5E6]/65">
            <div className="md:col-span-4 lg:col-span-3">
              <GoalPlayFrameSvg
                frame={decision.status === 'confirmed' ? 2 : 1}
                compact
                className="rounded-md border border-[#102A24]/20"
              />
            </div>

            <div className="md:col-span-5 lg:col-span-6 space-y-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-display text-xl font-semibold text-[#102A24]">
                  {GOAL_LEFT_WING_CLIP.title}
                </h2>
                <span className="text-sm font-semibold text-[#102A24]/70 tabular-nums">
                  {GOAL_LEFT_WING_CLIP.duration}
                </span>
              </div>

              <p className="text-sm text-[#102A24]/80 leading-relaxed">
                {GOAL_LEFT_WING_CLIP.summary}
              </p>

              {decision.status === 'held' && (
                <div className="flex items-start gap-2 pt-1 text-sm font-semibold text-[#B84324]">
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    Held for review
                    <span aria-hidden="true" className="mx-1.5 text-[#102A24]/40 font-normal">
                      ·
                    </span>
                    <span className="font-normal text-[#102A24]">
                      Jersey could be <strong className="font-bold">#4</strong> or{' '}
                      <strong className="font-bold">#14</strong>
                    </span>
                  </span>
                </div>
              )}

              {decision.status === 'confirmed' && confirmedGoalPlayer && (
                <div className="flex flex-wrap items-center gap-2 pt-1 text-sm font-semibold text-[#102A24]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#102A24]" aria-hidden="true" />
                  <span>
                    Confirmed for #{confirmedGoalPlayer.jerseyNumber} {confirmedGoalPlayer.name}
                  </span>
                  <span aria-hidden="true" className="text-[#102A24]/40 font-normal">
                    ·
                  </span>
                  <span className="font-normal text-[#102A24]/75">Added to weekly send</span>
                </div>
              )}

              {decision.status === 'excluded' && (
                <div className="flex flex-wrap items-center gap-2 pt-1 text-sm font-semibold text-[#B84324]">
                  <Ban className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Left out of weekly send</span>
                  <span aria-hidden="true" className="text-[#102A24]/40 font-normal">
                    ·
                  </span>
                  <span className="font-normal text-[#102A24]/80">
                    Jordan&apos;s opening pass remains included
                  </span>
                </div>
              )}
            </div>

            <div className="md:col-span-3 flex md:justify-end items-center">
              <button
                type="button"
                onClick={onReviewClip}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A24] ${
                  decision.status === 'held'
                    ? 'bg-[#D9F75B] text-[#102A24] border border-[#102A24]/25 hover:bg-[#cde950]'
                    : 'border border-[#102A24]/30 bg-[#FFF5E6] text-[#102A24] hover:bg-[#102A24]/8'
                }`}
              >
                <span>{decision.status === 'held' ? 'Review clip' : 'Change decision'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
