/**
 * The sky behind the hero.
 *
 * Positions come from a seeded PRNG rather than Math.random, so the server and
 * the client render byte-identical markup — a random starfield would hydrate
 * into a mismatch. Same seed, same sky, every build.
 */

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VIEW_W = 1600;
const VIEW_H = 420;

type Star = {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  duration: number;
  delay: number;
};

function scatter(count: number, seed: number): Star[] {
  const rand = mulberry32(seed);
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      cx: Math.round(rand() * VIEW_W * 1000) / 1000,
      cy: Math.round(rand() * VIEW_H * 1000) / 1000,
      r: Math.round((0.5 + rand() * 1.3) * 100) / 100,
      opacity: Math.round((0.18 + rand() * 0.5) * 100) / 100,
      duration: Math.round((4 + rand() * 7) * 10) / 10,
      delay: Math.round(rand() * 6 * 10) / 10,
    });
  }
  return stars;
}

/** A deliberate asterism, sitting right of the headline. Hand-placed. */
const ASTERISM: Array<[number, number]> = [
  [968, 258],
  [1064, 219],
  [1163, 208],
  [1255, 234],
  [1309, 165],
  [1429, 151],
  [1504, 214],
];

const FIELD = scatter(104, 20261203);

export default function Starfield() {
  const path = ASTERISM.map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Sky brightens very slightly toward the upper right. */}
        <radialGradient id="sky" cx="72%" cy="12%" r="78%">
          <stop offset="0%" stopColor="#1a2250" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#0a0d1f" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#05060d" stopOpacity="0" />
        </radialGradient>
        {/* Fades the whole field out before it reaches the text and the edges. */}
        <linearGradient id="fadeDown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="fade">
          <rect width={VIEW_W} height={VIEW_H} fill="url(#fadeDown)" />
        </mask>
      </defs>

      <rect width={VIEW_W} height={VIEW_H} fill="url(#sky)" />

      <g mask="url(#fade)">
        {FIELD.map((s, i) => (
          <circle
            key={i}
            cx={s.cx}
            cy={s.cy}
            r={s.r}
            fill="#ffffff"
            className="star"
            style={
              {
                "--star-opacity": s.opacity,
                "--star-duration": `${s.duration}s`,
                "--star-delay": `${s.delay}s`,
                opacity: s.opacity,
              } as React.CSSProperties
            }
          />
        ))}

        {/* The asterism: faint lines first, brighter stars on top. */}
        <polyline
          points={path}
          fill="none"
          stroke="#a8b8ff"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {ASTERISM.map(([x, y], i) => (
          <g key={`a-${i}`}>
            <circle cx={x} cy={y} r="7" fill="#a8b8ff" opacity="0.1" />
            <circle
              cx={x}
              cy={y}
              r="2.1"
              fill="#ffffff"
              className="star"
              style={
                {
                  "--star-opacity": 0.95,
                  "--star-duration": `${6 + i * 0.7}s`,
                  "--star-delay": `${i * 0.5}s`,
                  opacity: 0.95,
                } as React.CSSProperties
              }
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
