import React from 'react';

interface GoalPlayFrameProps {
  frame: 1 | 2;
  showFrameOverlay?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Illustrated two-frame soccer play ("Goal from the left wing, 18:42").
 * Frame 1: Foreground defender's shoulder/arm obscures the leading "1", leaving only "4" visible.
 * Frame 2: Defender clears to the left, revealing the full "14" clearly as the ball heads to goal.
 */
export const GoalPlayFrameSvg: React.FC<GoalPlayFrameProps> = ({
  frame,
  showFrameOverlay = true,
  compact = false,
  className = '',
}) => {
  const isFrameTwo = frame === 2;
  const timestamp = isFrameTwo ? '18:42.8' : '18:42.1';

  return (
    <div className={`relative w-full aspect-video overflow-hidden bg-emerald-950 select-none ${className}`}>
      <svg
        viewBox="0 0 960 540"
        className="w-full h-full block"
        role="img"
        aria-label={
          isFrameTwo
            ? 'Illustrative match frame 2 of 2 at 18:42.8 showing Oakridge striker jersey number 14 clearly visible as she strikes the ball toward the right corner of the goal.'
            : 'Illustrative match frame 1 of 2 at 18:42.1 showing an opposing defender obscuring the left side of the Oakridge striker jersey so only the digit 4 is visible.'
        }
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCE8F2" />
            <stop offset="100%" stopColor="#F2F6F9" />
          </linearGradient>
          <linearGradient id="turfBase" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A8550" />
            <stop offset="100%" stopColor="#3D7544" />
          </linearGradient>
          <linearGradient id="oakridgeJersey" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#173D34" />
            <stop offset="55%" stopColor="#102A24" />
            <stop offset="100%" stopColor="#091A16" />
          </linearGradient>
          <linearGradient id="defenderJersey" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DCE4EE" />
          </linearGradient>
          <pattern id="goalNet" width="14" height="14" patternUnits="userSpaceOnUse">
            <path
              d="M 14 0 L 0 0 0 14"
              fill="none"
              stroke="rgba(255,255,255,0.42)"
              strokeWidth="1.2"
            />
          </pattern>
        </defs>

        {/* Daylight sky & distant park treeline */}
        <rect x="0" y="0" width="960" height="165" fill="url(#skyGrad)" />
        <path
          d="M0 165 L0 112 Q65 82 135 108 Q210 74 290 105 Q375 78 455 104 Q540 72 630 102 Q725 76 815 106 Q890 88 960 112 L960 165 Z"
          fill="#6C8A74"
        />
        <path
          d="M0 165 L0 132 Q95 110 190 130 Q300 108 420 130 Q540 112 670 128 Q800 108 960 128 L960 165 Z"
          fill="#55755E"
        />

        {/* Sideline low fence & subtle spectator benches */}
        <rect x="0" y="152" width="960" height="14" fill="#CBD5E1" opacity="0.65" />
        <line x1="0" y1="156" x2="960" y2="156" stroke="#94A3B8" strokeWidth="2" />

        {/* Grass field with crisp mowed stripes */}
        <rect x="0" y="165" width="960" height="375" fill="url(#turfBase)" />
        <polygon points="0,165 180,165 90,540 0,540" fill="#528E57" opacity="0.55" />
        <polygon points="340,165 520,165 480,540 270,540" fill="#528E57" opacity="0.55" />
        <polygon points="690,165 870,165 920,540 695,540" fill="#528E57" opacity="0.55" />

        {/* Crisp white pitch markings (penalty box & touchlines) */}
        <g stroke="rgba(255,255,255,0.78)" strokeWidth="4" fill="none">
          <line x1="0" y1="176" x2="960" y2="176" />
          <polyline points="540,176 588,362 960,362" />
          <polyline points="695,176 720,278 960,278" />
          <path d="M 558 242 Q 510 274 574 310" />
        </g>

        {/* Goal structure on right side */}
        <g>
          {/* Net fill */}
          <polygon points="736,112 918,124 944,274 756,262" fill="url(#goalNet)" />
          <polygon points="736,112 756,262 722,272 710,130" fill="url(#goalNet)" opacity="0.7" />
          {/* Back stanchions */}
          <line x1="710" y1="130" x2="722" y2="272" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="918" y1="124" x2="944" y2="274" stroke="#CBD5E1" strokeWidth="3" />
          {/* Crossbar & posts */}
          <polyline
            points="756,262 736,112 918,124 934,274"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Opposing Goalkeeper (Amber kit) */}
        <g
          transform={
            isFrameTwo ? 'translate(768, 198) rotate(28)' : 'translate(778, 178) rotate(0)'
          }
        >
          {/* Shadow */}
          <ellipse cx="18" cy="86" rx="34" ry="8" fill="rgba(15,23,42,0.28)" />
          {/* Legs */}
          <rect x="6" y="46" width="11" height="34" rx="5" fill="#1E293B" />
          <rect x="22" y="46" width="11" height="34" rx="5" fill="#1E293B" />
          {/* Jersey */}
          <rect x="2" y="12" width="34" height="38" rx="8" fill="#D97706" />
          {/* Stretched arms & white keeper gloves */}
          <line
            x1="4"
            y1="20"
            x2={isFrameTwo ? '-22' : '-14'}
            y2={isFrameTwo ? '4' : '30'}
            stroke="#D97706"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx={isFrameTwo ? -24 : -16} cy={isFrameTwo ? 3 : 32} r="6.5" fill="#F8FAFC" />
          <line
            x1="34"
            y1="20"
            x2={isFrameTwo ? '58' : '50'}
            y2={isFrameTwo ? '36' : '30'}
            stroke="#D97706"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx={isFrameTwo ? 60 : 52} cy={isFrameTwo ? 38 : 32} r="6.5" fill="#F8FAFC" />
          {/* Head */}
          <circle cx="19" cy="-2" r="11" fill="#E6B89C" />
          <path d="M 9 -6 Q 19 -16 29 -6 Z" fill="#334155" />
        </g>

        {/* Soccer Ball + Motion Path */}
        {isFrameTwo ? (
          <g>
            {/* Clean trajectory arc */}
            <path
              d="M 526 392 Q 665 292 848 192"
              fill="none"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="4"
              strokeDasharray="10 10"
              strokeLinecap="round"
            />
            <g transform="translate(852, 188)">
              <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
              <polygon points="0,-7 6,-2 4,5 -4,5 -6,-2" fill="#0F172A" />
            </g>
          </g>
        ) : (
          <g transform="translate(534, 412)">
            <ellipse cx="2" cy="18" rx="18" ry="6" fill="rgba(15,23,42,0.3)" />
            <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            <polygon points="0,-8 7,-2 4,6 -4,6 -7,-2" fill="#0F172A" />
          </g>
        )}

        {/* ============================================================
            OAKRIDGE STRIKER (#14 MAYA SHAH) — Foreground focal subject
            Positioned so her jersey back is LARGE and crystal-clear.
            ============================================================ */}
        <g transform={isFrameTwo ? 'translate(22, -6)' : 'translate(0, 0)'}>
          {/* Ground shadow */}
          <ellipse cx="385" cy="516" rx="88" ry="18" fill="rgba(15,23,42,0.32)" />

          {/* Planted left leg & striking right leg */}
          <path
            d="M 334 398 L 314 504 L 344 508 L 366 402 Z"
            fill="#C68663"
          />
          {/* Left sock & cleat */}
          <path d="M 317 458 L 311 504 L 342 508 L 348 462 Z" fill="#14532D" />
          <ellipse cx="326" cy="508" rx="22" ry="9" fill="#0F172A" />

          {/* Right leg (cocked in Frame 1, follow-through in Frame 2) */}
          {isFrameTwo ? (
            <g>
              <path d="M 412 396 L 474 472 L 498 456 L 440 388 Z" fill="#C68663" />
              <path d="M 448 440 L 474 472 L 498 456 L 472 424 Z" fill="#14532D" />
              <ellipse
                cx="492"
                cy="466"
                rx="22"
                ry="9"
                transform="rotate(-22 492 466)"
                fill="#0F172A"
              />
            </g>
          ) : (
            <g>
              <path d="M 406 398 L 444 494 L 472 484 L 436 392 Z" fill="#C68663" />
              <path d="M 426 448 L 444 494 L 472 484 L 454 438 Z" fill="#14532D" />
              <ellipse cx="462" cy="492" rx="22" ry="9" fill="#0F172A" />
            </g>
          )}

          {/* Dark athletic shorts */}
          <path
            d="M 304 352 L 454 352 L 462 424 L 392 426 L 382 392 L 370 426 L 298 422 Z"
            fill="#0F172A"
          />

          {/* Left & Right Arms (balance during strike) */}
          <path
            d="M 294 218 L 246 296 L 272 310 L 312 246 Z"
            fill="#C68663"
          />
          <path
            d="M 464 216 L 516 276 L 496 296 L 446 244 Z"
            fill="#C68663"
          />

          {/* Oakridge Pitch Green Jersey Torso — Large, flat, legible back */}
          <path
            d="M 302 184 Q 378 168 456 184 L 490 230 L 458 260 L 452 242 L 456 364 L 302 364 L 306 242 L 296 258 L 266 226 Z"
            fill="url(#oakridgeJersey)"
            stroke="#081713"
            strokeWidth="2.5"
          />
          {/* Warm cream & lime shoulder trim & collar */}
          <path
            d="M 340 176 Q 378 192 418 176"
            fill="none"
            stroke="#D9F75B"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line x1="276" y1="234" x2="298" y2="254" stroke="#FFF5E6" strokeWidth="4" />
          <line x1="482" y1="234" x2="460" y2="254" stroke="#FFF5E6" strokeWidth="4" />

          {/* Head & athletic ponytail */}
          <circle cx="380" cy="136" r="32" fill="#C68663" />
          <path
            d="M 348 134 Q 350 96 382 98 Q 414 98 412 138 Q 402 152 380 152 Q 358 152 348 134 Z"
            fill="#1E1B18"
          />
          {/* Ponytail swept slightly left */}
          <path
            d="M 352 130 Q 322 142 326 172 Q 344 166 356 146 Z"
            fill="#1E1B18"
          />

          {/* ==========================================================
              JERSEY NUMBER "14" — HUGE, RAZOR-SHARP ATHLETIC BLOCK TYPE
              Digit "1" sits at x=344; Digit "4" sits at x=404.
              In Frame 1, the defender overlaps x <= 368, cleanly hiding
              the "1" while leaving the "4" 100% clear!
              ========================================================== */}
          <g aria-hidden="true">
            {/* Subtle dark drop backing for video-compression legibility */}
            <text
              x="340"
              y="322"
              textAnchor="middle"
              fill="#06120F"
              fontFamily="'Inter', sans-serif"
              fontWeight="800"
              fontSize="112"
              dx="2"
              dy="3"
            >
              1
            </text>
            <text
              x="408"
              y="322"
              textAnchor="middle"
              fill="#06120F"
              fontFamily="'Inter', sans-serif"
              fontWeight="800"
              fontSize="112"
              dx="2"
              dy="3"
            >
              4
            </text>

            {/* Pure high-contrast warm cream numerals */}
            <text
              x="340"
              y="322"
              textAnchor="middle"
              fill="#FFF5E6"
              fontFamily="'Inter', sans-serif"
              fontWeight="800"
              fontSize="112"
            >
              1
            </text>
            <text
              x="408"
              y="322"
              textAnchor="middle"
              fill="#FFF5E6"
              fontFamily="'Inter', sans-serif"
              fontWeight="800"
              fontSize="112"
            >
              4
            </text>
          </g>
        </g>

        {/* ============================================================
            FOREGROUND RIVERDALE DEFENDER (White/Navy Kit)
            Frame 1: Sweeping right across x=145..368, blocking the "1"
                     on the striker's jersey so ONLY "4" is visible.
            Frame 2: Shifted cleanly out to the left (x=10..215) so the
                     entire "14" is unmistakably visible!
            ============================================================ */}
        <g transform={isFrameTwo ? 'translate(-158, 22)' : 'translate(0, 0)'}>
          {/* Ground shadow */}
          <ellipse cx="222" cy="524" rx="84" ry="18" fill="rgba(15,23,42,0.34)" />

          {/* Legs */}
          <path d="M 164 416 L 132 522 L 166 526 L 198 420 Z" fill="#DFB093" />
          <path d="M 238 416 L 268 520 L 298 514 L 268 412 Z" fill="#DFB093" />
          {/* Navy socks */}
          <path d="M 142 478 L 132 522 L 166 526 L 176 482 Z" fill="#1E293B" />
          <path d="M 254 472 L 268 520 L 298 514 L 284 468 Z" fill="#1E293B" />

          {/* Navy shorts */}
          <path
            d="M 142 356 L 292 356 L 298 432 L 228 434 L 218 400 L 204 434 L 136 430 Z"
            fill="#1E293B"
          />

          {/* Defender's outstretched right arm & shoulder — specifically overlaps the "1" (x=321..363, y=225..326) in Frame 1 while leaving "4" (x=376..432) fully clear */}
          <path
            d="M 284 196 L 368 214 L 366 342 L 320 342 L 314 268 L 274 252 Z"
            fill="url(#defenderJersey)"
            stroke="#94A3B8"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Defender's forearm & hand reaching across */}
          <path
            d="M 324 330 L 364 330 L 358 384 L 322 380 Z"
            fill="#DFB093"
          />

          {/* Defender white jersey torso */}
          <path
            d="M 140 184 Q 214 166 292 186 L 318 228 L 296 266 L 292 368 L 140 368 L 142 254 L 114 234 Z"
            fill="url(#defenderJersey)"
            stroke="#94A3B8"
            strokeWidth="2.5"
          />
          {/* Navy shoulder stripe */}
          <path d="M 146 188 L 288 188 L 296 206 L 138 206 Z" fill="#1E293B" />

          {/* Defender head (side-back profile) */}
          <circle cx="222" cy="134" r="33" fill="#DFB093" />
          <path
            d="M 189 132 Q 190 94 224 96 Q 254 96 254 130 Q 238 142 216 142 Q 198 142 189 132 Z"
            fill="#5C4033"
          />
        </g>

        {/* Bottom measured contrast scrim for illustrative caption when full-size */}
        {showFrameOverlay && !compact && (
          <>
            <defs>
              <linearGradient id="topScrim" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(15,23,42,0.72)" />
                <stop offset="100%" stopColor="rgba(15,23,42,0)" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="960" height="68" fill="url(#topScrim)" />
          </>
        )}
      </svg>

      {showFrameOverlay && (
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between ${
            compact ? 'px-3 py-2 text-xs' : 'px-4 py-3 text-sm'
          } text-white`}
        >
          <span className="font-medium tracking-normal drop-shadow-sm">
            {compact
              ? 'Illustrative frame'
              : `Illustrative footage · Frame ${frame} of 2`}
          </span>
          <span className="font-mono tabular-nums font-medium drop-shadow-sm">
            {timestamp}
          </span>
        </div>
      )}
    </div>
  );
};

interface OpeningPassSvgProps {
  compact?: boolean;
  showOverlay?: boolean;
  className?: string;
}

/**
 * Illustrated frame for Jordan Lee's confirmed "Opening pass" (03:15) highlight.
 * Clearly shows #4 unobstructed on the Oakridge jersey.
 */
export const OpeningPassSvg: React.FC<OpeningPassSvgProps> = ({
  compact = false,
  showOverlay = true,
  className = '',
}) => {
  return (
    <div className={`relative w-full aspect-video overflow-hidden bg-emerald-950 select-none ${className}`}>
      <svg
        viewBox="0 0 960 540"
        className="w-full h-full block"
        role="img"
        aria-label="Illustrative match frame at 03:15 showing Oakridge midfielder number 4 Jordan Lee striking a diagonal opening pass across midfield."
      >
        <defs>
          <linearGradient id="opSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCE8F2" />
            <stop offset="100%" stopColor="#F2F6F9" />
          </linearGradient>
          <linearGradient id="opJersey" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#173D34" />
            <stop offset="100%" stopColor="#102A24" />
          </linearGradient>
          <linearGradient id="opTopScrim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(15,23,42,0.72)" />
            <stop offset="100%" stopColor="rgba(15,23,42,0)" />
          </linearGradient>
        </defs>

        {/* Sky & park treeline */}
        <rect x="0" y="0" width="960" height="150" fill="url(#opSky)" />
        <path
          d="M0 150 L0 108 Q80 76 170 104 Q260 72 360 100 Q460 74 560 102 Q665 76 775 104 Q870 84 960 106 L960 150 Z"
          fill="#6C8A74"
        />

        {/* Midfield grass & mowed bands */}
        <rect x="0" y="150" width="960" height="390" fill="#46804B" />
        <polygon points="100,150 280,150 210,540 0,540" fill="#528E57" opacity="0.55" />
        <polygon points="460,150 640,150 640,540 430,540" fill="#528E57" opacity="0.55" />
        <polygon points="800,150 960,150 960,540 830,540" fill="#528E57" opacity="0.55" />

        {/* Center circle & halfway line */}
        <g stroke="rgba(255,255,255,0.78)" strokeWidth="4" fill="none">
          <line x1="0" y1="278" x2="960" y2="278" />
          <ellipse cx="480" cy="278" rx="180" ry="52" />
          <circle cx="480" cy="278" r="5" fill="#FFFFFF" />
        </g>

        {/* Distant teammate making a run up the right channel */}
        <g transform="translate(752, 178)">
          <ellipse cx="16" cy="84" rx="22" ry="6" fill="rgba(15,23,42,0.28)" />
          <rect x="6" y="48" width="8" height="34" rx="4" fill="#0F172A" />
          <rect x="19" y="48" width="8" height="34" rx="4" fill="#0F172A" />
          <rect x="3" y="14" width="26" height="36" rx="6" fill="#14532D" />
          <circle cx="16" cy="2" r="9" fill="#E6B89C" />
        </g>

        {/* Crisp diagonal pass trajectory + soccer ball */}
        <path
          d="M 480 412 L 694 256"
          stroke="rgba(255,255,255,0.72)"
          strokeWidth="4"
          strokeDasharray="10 10"
          strokeLinecap="round"
        />
        <g transform="translate(700, 250)">
          <ellipse cx="2" cy="14" rx="14" ry="5" fill="rgba(15,23,42,0.28)" />
          <circle cx="0" cy="0" r="13" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <polygon points="0,-6 6,-2 4,5 -4,5 -6,-2" fill="#0F172A" />
        </g>

        {/* #4 Jordan Lee — Center-left foreground, unobstructed #4 */}
        <g>
          <ellipse cx="366" cy="508" rx="84" ry="18" fill="rgba(15,23,42,0.32)" />

          {/* Legs */}
          <path d="M 318 390 L 298 502 L 328 506 L 350 396 Z" fill="#DDA988" />
          <path d="M 301 456 L 296 502 L 328 506 L 332 460 Z" fill="#14532D" />
          <ellipse cx="312" cy="506" rx="20" ry="8" fill="#0F172A" />

          <path d="M 388 392 L 434 484 L 460 472 L 418 386 Z" fill="#DDA988" />
          <path d="M 412 440 L 434 484 L 460 472 L 438 428 Z" fill="#14532D" />
          <ellipse cx="450" cy="482" rx="20" ry="8" fill="#0F172A" />

          {/* Shorts */}
          <path
            d="M 294 344 L 438 344 L 446 416 L 378 418 L 368 384 L 356 418 L 288 414 Z"
            fill="#0F172A"
          />

          {/* Arms */}
          <path d="M 288 214 L 238 282 L 262 298 L 304 242 Z" fill="#DDA988" />
          <path d="M 446 214 L 494 274 L 474 294 L 428 240 Z" fill="#DDA988" />

          {/* Forest Green Jersey */}
          <path
            d="M 292 178 Q 366 164 440 178 L 474 224 L 444 252 L 438 236 L 440 356 L 292 356 L 294 236 L 286 250 L 258 220 Z"
            fill="url(#opJersey)"
            stroke="#0A2E1A"
            strokeWidth="2.5"
          />
          <path
            d="M 330 172 Q 366 188 402 172"
            fill="none"
            stroke="#D9F75B"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Head */}
          <circle cx="366" cy="132" r="30" fill="#DDA988" />
          <path
            d="M 336 128 Q 338 94 368 96 Q 398 96 396 130 Q 382 142 366 142 Q 348 142 336 128 Z"
            fill="#3B2F2F"
          />

          {/* Large unobstructed jersey number "4" */}
          <text
            x="366"
            y="314"
            textAnchor="middle"
            fill="#06120F"
            fontFamily="'Inter', sans-serif"
            fontWeight="800"
            fontSize="112"
            dx="2"
            dy="3"
          >
            4
          </text>
          <text
            x="366"
            y="314"
            textAnchor="middle"
            fill="#FFF5E6"
            fontFamily="'Inter', sans-serif"
            fontWeight="800"
            fontSize="112"
          >
            4
          </text>
        </g>

        {showOverlay && !compact && (
          <rect x="0" y="0" width="960" height="68" fill="url(#opTopScrim)" />
        )}
      </svg>

      {showOverlay && (
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between ${
            compact ? 'px-3 py-2 text-xs' : 'px-4 py-3 text-sm'
          } text-white`}
        >
          <span className="font-medium drop-shadow-sm">Illustrative frame</span>
          <span className="font-mono tabular-nums font-medium drop-shadow-sm">03:15</span>
        </div>
      )}
    </div>
  );
};

interface TeamCrestCoverProps {
  playerName: string;
  jerseyNumber: number;
  className?: string;
}

/**
 * Clean Oakridge U12 Team Crest Cover shown when a player has no confirmed clips yet.
 */
export const TeamCrestCoverSvg: React.FC<TeamCrestCoverProps> = ({
  playerName,
  jerseyNumber,
  className = '',
}) => {
  return (
    <div className={`relative w-full aspect-video overflow-hidden bg-emerald-950 select-none ${className}`}>
      <svg
        viewBox="0 0 960 540"
        className="w-full h-full block"
        role="img"
        aria-label={`Oakridge U12 team crest cover for ${playerName} number ${jerseyNumber}`}
      >
        <defs>
          <linearGradient id="crestBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#14362E" />
            <stop offset="55%" stopColor="#102A24" />
            <stop offset="100%" stopColor="#0A1B17" />
          </linearGradient>
        </defs>

        {/* Architectural pitch-line subtle backdrop */}
        <rect x="0" y="0" width="960" height="540" fill="url(#crestBg)" />
        <g stroke="rgba(255,245,230,0.09)" strokeWidth="2" fill="none">
          <rect x="44" y="44" width="872" height="452" />
          <line x1="480" y1="44" x2="480" y2="496" />
          <circle cx="480" cy="270" r="142" />
          <rect x="44" y="148" width="110" height="244" />
          <rect x="806" y="148" width="110" height="244" />
        </g>

        {/* Central Team Crest Shield */}
        <g transform="translate(480, 244)">
          {/* Outer shield border */}
          <path
            d="M -98 -126 L 98 -126 L 98 -16 C 98 68 42 118 0 144 C -42 118 -98 68 -98 -16 Z"
            fill="#0B1E1A"
            stroke="#FFF5E6"
            strokeWidth="5"
          />
          {/* Inner shield field */}
          <path
            d="M -82 -110 L 82 -110 L 82 -18 C 82 54 34 98 0 122 C -34 98 -82 54 -82 -18 Z"
            fill="#173D34"
          />
          <clipPath id="innerShieldClip">
            <path d="M -82 -110 L 82 -110 L 82 -18 C 82 54 34 98 0 122 C -34 98 -82 54 -82 -18 Z" />
          </clipPath>
          <g clipPath="url(#innerShieldClip)">
            <rect x="-120" y="-110" width="240" height="44" fill="#102A24" />
            <line x1="-90" y1="-66" x2="90" y2="-66" stroke="#D9F75B" strokeWidth="3" />
          </g>

          {/* Club monogram header inside shield */}
          <text
            x="0"
            y="-80"
            textAnchor="middle"
            fill="#FFF5E6"
            fontFamily="'Inter', sans-serif"
            fontWeight="700"
            fontSize="20"
            letterSpacing="2.5"
          >
            OAKRIDGE FC
          </text>

          {/* Minimalist soccer emblem inside shield */}
          <circle cx="0" cy="14" r="42" fill="#FFF5E6" stroke="#102A24" strokeWidth="4" />
          <polygon
            points="0,-10 22,5 14,30 -14,30 -22,5"
            fill="#102A24"
          />
          <line x1="0" y1="-10" x2="0" y2="-42" stroke="#102A24" strokeWidth="3" />
          <line x1="22" y1="5" x2="40" y2="-6" stroke="#102A24" strokeWidth="3" />
          <line x1="-22" y1="5" x2="-40" y2="-6" stroke="#102A24" strokeWidth="3" />
          <line x1="14" y1="30" x2="26" y2="48" stroke="#102A24" strokeWidth="3" />
          <line x1="-14" y1="30" x2="-26" y2="48" stroke="#102A24" strokeWidth="3" />

          {/* Division footer inside shield */}
          <text
            x="0"
            y="88"
            textAnchor="middle"
            fill="#D9F75B"
            fontFamily="'Inter', sans-serif"
            fontWeight="700"
            fontSize="17"
            letterSpacing="2"
          >
            U12 YOUTH
          </text>
        </g>

        {/* Quiet caption below shield */}
        <text
          x="480"
          y="444"
          textAnchor="middle"
          fill="#FFF5E6"
          fontFamily="'Lora', serif"
          fontWeight="600"
          fontSize="28"
        >
          Oakridge U12 · Team Crest Cover
        </text>
        <text
          x="480"
          y="478"
          textAnchor="middle"
          fill="#FFF5E6"
          opacity="0.82"
          fontFamily="'Inter', sans-serif"
          fontWeight="500"
          fontSize="16"
        >
          #{jerseyNumber} {playerName} · Waiting for confirmed highlights
        </text>
      </svg>
    </div>
  );
};
