import type { ReactElement } from "react";

/**
 * One drawing and one colour per profile, all built from INNER's own motif:
 * circles standing for people. Plain SVG with inline attributes so the same
 * art works on the page and inside the Stories card (next/og).
 */
const INK = "#3b1f2b";
const CORAL = "#d1434f";
const WHITE = "#ffffff";

interface Piece {
  bg: string;
  art: ReactElement;
}

const ART = {
  // Two circles close by, each with its own space, joined by one line.
  space: {
    bg: "#cfe0dc",
    art: (
      <g>
        <circle cx="66" cy="112" r="50" fill="none" stroke={INK} strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
        <circle cx="66" cy="112" r="27" fill={CORAL} />
        <circle cx="148" cy="78" r="27" fill={WHITE} />
        <path d="M84 92 Q104 58 124 68" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },
  // Two circles that share most of their surface.
  deep: {
    bg: "#f3b9b3",
    art: (
      <g>
        <circle cx="80" cy="100" r="50" fill={WHITE} />
        <circle cx="120" cy="100" r="50" fill={INK} />
        <path d="M100 54.2 A50 50 0 0 1 100 145.8 A50 50 0 0 1 100 54.2 Z" fill={CORAL} />
      </g>
    ),
  },
  // A doorway left slightly open, with the light on.
  door: {
    bg: "#e6d3ea",
    art: (
      <g>
        <path d="M52 164 V96 A48 48 0 0 1 148 96 V164 Z" fill={INK} />
        <path d="M66 164 V98 A34 34 0 0 1 134 98 V164 Z" fill="#f6d9a8" />
        <path d="M66 164 V98 A34 34 0 0 1 100 64 L100 172 Z" fill={CORAL} />
        <circle cx="91" cy="122" r="4" fill={WHITE} />
        <path d="M36 164 H164" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },
  // Open road, calm sun.
  road: {
    bg: "#f7d9b0",
    art: (
      <g>
        <circle cx="112" cy="78" r="34" fill={CORAL} />
        <path d="M0 122 Q52 88 104 116 T200 108 V200 H0 Z" fill="#8fb3a6" />
        <path d="M0 150 Q70 120 200 146 V200 H0 Z" fill={INK} />
        <path d="M92 200 Q78 172 104 156 Q122 146 112 133" fill="none" stroke={WHITE} strokeWidth="6" strokeLinecap="round" strokeDasharray="10 11" />
      </g>
    ),
  },
  // An attentive eye.
  eye: {
    bg: "#c9d8ea",
    art: (
      <g>
        <path d="M26 104 Q100 30 174 104 Q100 178 26 104 Z" fill={WHITE} />
        <circle cx="100" cy="104" r="33" fill={INK} />
        <circle cx="100" cy="104" r="15" fill={CORAL} />
        <circle cx="111" cy="92" r="6" fill={WHITE} />
        <path d="M44 62 Q100 18 156 62" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },
  // Sending a signal and waiting for the answer.
  signal: {
    bg: "#fbd0c0",
    art: (
      <g>
        <circle cx="58" cy="128" r="28" fill={CORAL} />
        <path d="M84 92 A42 42 0 0 1 96 122" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M94 72 A66 66 0 0 1 118 118" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <circle cx="146" cy="66" r="24" fill={WHITE} />
        <circle cx="146" cy="66" r="7" fill={INK} />
      </g>
    ),
  },
  // Layers around something soft.
  shell: {
    bg: "#d8d3ec",
    art: (
      <g>
        <path d="M28 150 A72 72 0 0 1 172 150 Z" fill={INK} />
        <path d="M46 150 A54 54 0 0 1 154 150 Z" fill="#8d7aa8" />
        <path d="M64 150 A36 36 0 0 1 136 150 Z" fill={WHITE} />
        <path d="M82 150 A18 18 0 0 1 118 150 Z" fill={CORAL} />
        <path d="M22 151 H178" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },
  // Two different weights, one steady line.
  balance: {
    bg: "#d5e2c9",
    art: (
      <g>
        <path d="M34 122 H166" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M100 124 L124 166 H76 Z" fill={INK} />
        <circle cx="62" cy="92" r="27" fill={CORAL} />
        <circle cx="138" cy="92" r="27" fill={WHITE} />
      </g>
    ),
  },
  // Saying things out loud.
  talk: {
    bg: "#cfe3ef",
    art: (
      <g>
        <path d="M34 60 a20 20 0 0 1 20 -20 h58 a20 20 0 0 1 20 20 v26 a20 20 0 0 1 -20 20 h-40 l-20 20 v-20 a20 20 0 0 1 -18 -20 Z" fill={CORAL} />
        <path d="M168 104 a18 18 0 0 0 -18 -18 h-48 a18 18 0 0 0 -18 18 v22 a18 18 0 0 0 18 18 h32 l18 18 v-18 a18 18 0 0 0 16 -18 Z" fill={WHITE} />
        <circle cx="108" cy="115" r="5" fill={INK} />
        <circle cx="126" cy="115" r="5" fill={INK} />
        <circle cx="144" cy="115" r="5" fill={INK} />
      </g>
    ),
  },
  // Trust placed stone by stone.
  stones: {
    bg: "#eadcc6",
    art: (
      <g>
        <ellipse cx="100" cy="150" rx="58" ry="17" fill={INK} />
        <ellipse cx="96" cy="119" rx="44" ry="15" fill="#8fb3a6" />
        <ellipse cx="104" cy="91" rx="32" ry="13" fill={WHITE} />
        <circle cx="100" cy="62" r="17" fill={CORAL} />
      </g>
    ),
  },
  // A flower opening at its own pace.
  bud: {
    bg: "#f6d3dc",
    art: (
      <g>
        <path d="M100 176 V108" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M100 150 Q132 146 140 122 Q110 120 100 150 Z" fill="#8fb3a6" />
        <path d="M100 116 Q52 104 62 54 Q92 66 100 116 Z" fill={WHITE} />
        <path d="M100 116 Q148 104 138 54 Q108 66 100 116 Z" fill={WHITE} />
        <path d="M100 118 Q70 78 100 34 Q130 78 100 118 Z" fill={CORAL} />
      </g>
    ),
  },
  // Moving water under one point.
  waves: {
    bg: "#bfd9e2",
    art: (
      <g>
        <circle cx="100" cy="70" r="28" fill={CORAL} />
        <path d="M18 122 q20 -18 41 0 t41 0 t41 0 t41 0" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M18 146 q20 -18 41 0 t41 0 t41 0 t41 0" fill="none" stroke={WHITE} strokeWidth="6" strokeLinecap="round" />
        <path d="M18 170 q20 -18 41 0 t41 0 t41 0 t41 0" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },
  // Everything, at full light.
  sun: {
    bg: "#f9c98f",
    art: (
      <g>
        <path d="M100 22 V44 M100 156 V178 M22 100 H44 M156 100 H178 M45 45 L60 60 M140 140 L155 155 M155 45 L140 60 M60 140 L45 155" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <circle cx="100" cy="100" r="42" fill={CORAL} />
        <path d="M100 58 A42 42 0 0 1 100 142 Z" fill={WHITE} />
      </g>
    ),
  },
} satisfies Record<string, Piece>;

type ArtKey = keyof typeof ART;

const BY_PROFILE: Record<string, ArtKey> = {
  independent_connector: "space",
  independent_partner: "space",
  independent_observer: "space",
  deep_connector: "deep",
  open_connector: "sun",
  intense_connector: "sun",
  selective_heart: "door",
  selective_connector: "door",
  private_heart: "door",
  internal_processor: "door",
  secure_explorer: "road",
  secure_connector: "road",
  trusted_connector: "road",
  careful_observer: "eye",
  observant_partner: "eye",
  quiet_observer: "eye",
  reassurance_seeker: "signal",
  security_seeker: "signal",
  self_protector: "shell",
  balanced_connector: "balance",
  balanced_partner: "balance",
  balanced_intimate: "balance",
  direct_communicator: "talk",
  trust_builder: "stones",
  careful_investor: "stones",
  slow_opener: "bud",
  uncertainty_sensitive: "waves",
};

const BY_QUIZ: Record<string, ArtKey> = {
  love: "deep",
  relationship: "balance",
  intimacy: "bud",
  jealousy: "eye",
  connection: "sun",
  social: "talk",
  vulnerability: "door",
  communication: "talk",
  "hidden-self": "shell",
  decision: "road",
};

export function profileArt(profileKey: string): Piece {
  return ART[BY_PROFILE[profileKey] ?? "deep"];
}

export function quizArt(slug: string): Piece {
  return ART[BY_QUIZ[slug] ?? "deep"];
}

/** Decorative: the name next to it says the same in words. */
export function ArtTile({ piece, className = "" }: { piece: Piece; className?: string }) {
  return (
    <div aria-hidden="true" className={`overflow-hidden ${className}`} style={{ backgroundColor: piece.bg }}>
      <svg viewBox="0 0 200 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" className="block">
        {piece.art}
      </svg>
    </div>
  );
}
