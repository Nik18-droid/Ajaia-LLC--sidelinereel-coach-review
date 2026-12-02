export type PlayerId = 'jordan' | 'maya' | 'sam' | 'chloe';
export type FamilyPreviewPlayerId = 'maya' | 'jordan';
export type ScreenId = 'queue' | 'review' | 'family';

export type GoalClipDecision =
  | { status: 'held'; playerId: null }
  | { status: 'confirmed'; playerId: PlayerId }
  | { status: 'excluded'; playerId: null };

export interface RosterPlayer {
  id: PlayerId;
  jerseyNumber: number;
  name: string;
  position: string;
  isCandidateForHeldClip: boolean;
  familyLabel?: string;
}

export interface MatchClip {
  id: 'opening-pass' | 'goal-left-wing';
  title: string;
  timestamp: string;
  duration: string;
  summary: string;
  artwork: 'opening-pass' | 'goal-left-wing';
}

export type ReelCoverKind = 'team-crest' | 'opening-pass' | 'goal-left-wing';

export interface FamilyReelView {
  player: RosterPlayer;
  clips: MatchClip[];
  cover: ReelCoverKind;
  coverLabel: string;
}

export interface PersistedDemoState {
  decision: GoalClipDecision;
  activeScreen: ScreenId;
  activeFamilyId: FamilyPreviewPlayerId;
}

export const STORAGE_KEY = 'sidelinereel_coach_state_v1';

export const SATURDAY_MATCH = {
  teamName: 'Oakridge U12',
  opponent: 'Riverdale FC',
  dateLabel: 'Saturday, Nov 28',
  field: 'Field 3 · Northside Park',
  score: '2 – 1',
  weeklySendWindow: 'Weekly family send · Sunday 6:00 PM',
} as const;

export const MATCH_ROSTER: RosterPlayer[] = [
  {
    id: 'jordan',
    jerseyNumber: 4,
    name: 'Jordan Lee',
    position: 'Center Midfield',
    isCandidateForHeldClip: true,
    familyLabel: "Jordan's family",
  },
  {
    id: 'maya',
    jerseyNumber: 14,
    name: 'Maya Shah',
    position: 'Left Wing',
    isCandidateForHeldClip: true,
    familyLabel: "Maya's family",
  },
  {
    id: 'sam',
    jerseyNumber: 7,
    name: 'Sam Rivera',
    position: 'Right Wing',
    isCandidateForHeldClip: false,
  },
  {
    id: 'chloe',
    jerseyNumber: 11,
    name: 'Chloe Park',
    position: 'Forward',
    isCandidateForHeldClip: false,
  },
];

export const OPENING_PASS_CLIP: MatchClip = {
  id: 'opening-pass',
  title: 'Opening pass',
  timestamp: '03:15',
  duration: '0:14',
  summary: 'Diagonal through-ball from midfield to launch the first Oakridge attack.',
  artwork: 'opening-pass',
};

export const GOAL_LEFT_WING_CLIP: MatchClip = {
  id: 'goal-left-wing',
  title: 'Goal from the left wing, 18:42',
  timestamp: '18:42',
  duration: '0:18',
  summary: 'Cut inside from the left flank and finished low past the diving keeper.',
  artwork: 'goal-left-wing',
};

export const INITIAL_DECISION: GoalClipDecision = {
  status: 'held',
  playerId: null,
};

export const INITIAL_PERSISTED_STATE: PersistedDemoState = {
  decision: INITIAL_DECISION,
  activeScreen: 'queue',
  activeFamilyId: 'maya',
};

const VALID_PLAYER_IDS = new Set<PlayerId>(MATCH_ROSTER.map((p) => p.id));
const VALID_SCREENS = new Set<ScreenId>(['queue', 'review', 'family']);
const VALID_FAMILIES = new Set<FamilyPreviewPlayerId>(['maya', 'jordan']);

export function getPlayerById(id: PlayerId | null): RosterPlayer | undefined {
  if (!id) return undefined;
  return MATCH_ROSTER.find((player) => player.id === id);
}

export function getFamilyReel(
  familyPlayerId: FamilyPreviewPlayerId,
  decision: GoalClipDecision,
): FamilyReelView {
  const player = MATCH_ROSTER.find((p) => p.id === familyPlayerId)!;
  const clips: MatchClip[] = [];

  if (familyPlayerId === 'jordan') {
    clips.push(OPENING_PASS_CLIP);
  }

  if (decision.status === 'confirmed' && decision.playerId === familyPlayerId) {
    clips.push(GOAL_LEFT_WING_CLIP);
  }

  if (clips.length === 0) {
    return {
      player,
      clips,
      cover: 'team-crest',
      coverLabel: `${SATURDAY_MATCH.teamName} team crest`,
    };
  }

  const hasGoal = clips.some((c) => c.id === 'goal-left-wing');
  if (hasGoal) {
    return {
      player,
      clips,
      cover: 'goal-left-wing',
      coverLabel: 'Goal from the left wing, 18:42 (Illustrative frame)',
    };
  }

  return {
    player,
    clips,
    cover: 'opening-pass',
    coverLabel: 'Opening pass, 03:15 (Illustrative frame)',
  };
}

export function loadPersistedState(): PersistedDemoState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedDemoState>;

    let decision: GoalClipDecision = INITIAL_DECISION;
    if (parsed.decision && typeof parsed.decision === 'object') {
      if (parsed.decision.status === 'held') {
        decision = { status: 'held', playerId: null };
      } else if (parsed.decision.status === 'excluded') {
        decision = { status: 'excluded', playerId: null };
      } else if (
        parsed.decision.status === 'confirmed' &&
        parsed.decision.playerId &&
        VALID_PLAYER_IDS.has(parsed.decision.playerId)
      ) {
        decision = { status: 'confirmed', playerId: parsed.decision.playerId };
      }
    }

    const activeScreen: ScreenId =
      parsed.activeScreen && VALID_SCREENS.has(parsed.activeScreen)
        ? parsed.activeScreen
        : 'queue';

    const activeFamilyId: FamilyPreviewPlayerId =
      parsed.activeFamilyId && VALID_FAMILIES.has(parsed.activeFamilyId)
        ? parsed.activeFamilyId
        : 'maya';

    return { decision, activeScreen, activeFamilyId };
  } catch {
    return INITIAL_PERSISTED_STATE;
  }
}

export function savePersistedState(state: PersistedDemoState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function clearPersistedState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}
