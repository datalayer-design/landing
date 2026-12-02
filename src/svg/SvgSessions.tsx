/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Several sessions on one agent: the drawing of the post of 2 December 2026.
 *
 * The motif is a **spindle**: one agent at the centre, and the conversations
 * it holds leaving it as threads, each in a colour of its own, each ending on
 * the label that is its address, `<AGENT>:<SESSION>`. The agent half of every
 * address is the same ink as the agent; only the session half changes.
 *
 * - **Local and cloud** are the two places the agent is held, on the left: a
 *   terminal on a laptop, listing the sessions as `agent sessions ls` does, and
 *   a Datalayer runtime holding the same ones. `/transfer` moves a session
 *   between them.
 * - **A fork** is a thread that splits: the first conversation branches at a
 *   diamond, and the branch carries on with an address of its own.
 * - **Pause and resume** is the band every thread crosses: each one is marked
 *   where it is kept, and none is cut. The conversations come out of the
 *   pause whole.
 *
 * Turns travel along the threads for as long as the page is open, and the
 * ring round the agent turns: an always-on agent. Both stop under
 * `prefers-reduced-motion`.
 *
 * Text is set in a monospace and a system stack, so the drawing rasterises the
 * same wherever it is exported.
 */

import { useId } from 'react';
import { type ColorPalette, useColorPalette, LightBoostFilter } from '@datalayer/primer-addons';

const WIDTH = 800;
const HEIGHT = 400;

const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

type Point = [number, number];
type Segment = [Point, Point, Point, Point];

const AGENT = { x: 330, y: 200, r: 42, uid: '01M8TC4K' };

/* The pause band, crossed by every thread. */
const BAND = { x: 538, y: 52, width: 30, height: 290 };
const BAND_X = BAND.x + BAND.width / 2;

/* The address labels, where the threads end. */
const CHIP = { x: 604, width: 160, height: 38 };

/* The places the agent is held. */
const TERMINAL = { x: 40, y: 58, width: 196, height: 118 };
const CLOUD = { x: 40, y: 226, width: 196, height: 116 };

/* Where the first thread forks. */
const FORK: Point = [500, 104];

const THREAD_FIRST: Segment[] = [
  [[370, 188], [420, 180], [450, FORK[1]], FORK],
  [FORK, [540, FORK[1]], [556, 70], [CHIP.x, 70]],
];
const THREAD_FORK: Segment[] = [
  THREAD_FIRST[0],
  [FORK, [540, FORK[1]], [556, 150], [CHIP.x, 150]],
];
const THREAD_SECOND: Segment[] = [[[372, 204], [440, 204], [520, 240], [CHIP.x, 240]]];
const THREAD_THIRD: Segment[] = [[[366, 220], [420, 240], [480, 320], [CHIP.x, 320]]];

const cubic = ([a, b, c, d]: Segment, t: number): Point => {
  const u = 1 - t;
  return [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ];
};

/** The point of a segment at `x`, its x growing with t. */
const atX = (segment: Segment, x: number): Point => {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i += 1) {
    const mid = (lo + hi) / 2;
    if (cubic(segment, mid)[0] < x) lo = mid;
    else hi = mid;
  }
  return cubic(segment, (lo + hi) / 2);
};

const pathOf = (segments: Segment[]) =>
  segments
    .map(([a, b, c, d], i) => `${i === 0 ? `M${a[0]},${a[1]} ` : ''}C${b[0]},${b[1]} ${c[0]},${c[1]} ${d[0]},${d[1]}`)
    .join(' ');

const round = (n: number) => Math.round(n * 10) / 10;

export function SvgSessions({ palette: paletteProp }: { palette?: ColorPalette } = {}) {
  const auto = useColorPalette();
  const p = paletteProp ?? auto;
  const id = useId().replace(/:/g, '');
  const ref = (name: string) => `sessions-${id}-${name}`;

  const agentInk = p.glow;
  const pauseInk = p.isLight ? p.blaze : p.gold;

  const threads = [
    {
      key: 'first',
      title: 'Q4 figures',
      session: '01M8TD2V',
      short: 'TD2V',
      ink: p.surge,
      segments: THREAD_FIRST,
      drawn: [THREAD_FIRST[1]],
      turns: [[0, 0.3], [0, 0.72]] as [number, number][],
      end: 70,
    },
    {
      key: 'fork',
      title: 'Q4, by region',
      session: '01M8TE7Q',
      short: 'TE7Q',
      ink: p.spark,
      segments: THREAD_FORK,
      drawn: [THREAD_FORK[1]],
      turns: [[1, 0.78]] as [number, number][],
      end: 150,
      fork: true,
    },
    {
      key: 'second',
      title: 'Customer complaint',
      session: '01M8TF3N',
      short: 'TF3N',
      ink: p.pop,
      segments: THREAD_SECOND,
      drawn: THREAD_SECOND,
      turns: [[0, 0.2], [0, 0.44], [0, 0.68]] as [number, number][],
      end: 240,
    },
    {
      key: 'third',
      title: 'Onboarding notes',
      session: '01M8TG9X',
      short: 'TG9X',
      ink: p.isLight ? p.blaze : p.flame,
      segments: THREAD_THIRD,
      drawn: THREAD_THIRD,
      turns: [[0, 0.28], [0, 0.5], [0, 0.7]] as [number, number][],
      end: 320,
    },
  ];

  const lineOpacity = p.isLight ? 0.85 : 0.7;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-labelledby={`${ref('title')} ${ref('desc')}`}
    >
      <title id={ref('title')}>Several sessions on one agent</title>
      <desc id={ref('desc')}>
        One agent holding four conversations, each with its own address made of the agent&apos;s identifier and the
        session&apos;s. The agent is held on a laptop&apos;s terminal and on Datalayer, and a session moves between them.
        One conversation forks into a second. Every conversation crosses a pause and comes out of the resume whole.
      </desc>
      <defs>
        <LightBoostFilter />
        <style>{`
          @keyframes ${ref('turn')} {
            0% { offset-distance: 0%; opacity: 0; }
            8% { opacity: 1; }
            88% { opacity: 1; }
            100% { offset-distance: 100%; opacity: 0; }
          }
          @keyframes ${ref('spin')} { to { transform: rotate(360deg); } }
          @keyframes ${ref('march')} { to { stroke-dashoffset: -18; } }
          @keyframes ${ref('breathe')} { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
          .${ref('dot')} { opacity: 0; animation: ${ref('turn')} 6.4s linear infinite; }
          .${ref('ring')} { transform-origin: ${AGENT.x}px ${AGENT.y}px; animation: ${ref('spin')} 48s linear infinite; }
          .${ref('link')} { animation: ${ref('march')} 1.8s linear infinite; }
          .${ref('pause')} { animation: ${ref('breathe')} 3.2s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) {
            .${ref('dot')}, .${ref('ring')}, .${ref('link')}, .${ref('pause')} { animation: none; }
          }
        `}</style>
        <radialGradient id={ref('halo')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={agentInk} stopOpacity="0.38" />
          <stop offset="55%" stopColor={agentInk} stopOpacity="0.08" />
          <stop offset="100%" stopColor={agentInk} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ref('wash-left')} cx="18%" cy="50%" r="40%">
          <stop offset="0%" stopColor={p.pop} stopOpacity="0.16" />
          <stop offset="100%" stopColor={p.pop} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ref('wash-right')} cx="84%" cy="40%" r="42%">
          <stop offset="0%" stopColor={p.surge} stopOpacity="0.16" />
          <stop offset="100%" stopColor={p.surge} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ref('band')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pauseInk} stopOpacity="0" />
          <stop offset="20%" stopColor={pauseInk} stopOpacity={p.isLight ? '0.045' : '0.12'} />
          <stop offset="80%" stopColor={pauseInk} stopOpacity={p.isLight ? '0.045' : '0.12'} />
          <stop offset="100%" stopColor={pauseInk} stopOpacity="0" />
        </linearGradient>
        <pattern id={ref('dots')} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="0.9" fill={p.textMuted} opacity={p.isLight ? '0.22' : '0.16'} />
        </pattern>
      </defs>

      {/* Ground */}
      <rect width={WIDTH} height={HEIGHT} fill={p.bg} />
      <rect width={WIDTH} height={HEIGHT} fill={`url(#${ref('dots')})`} />
      <rect width={WIDTH} height={HEIGHT} fill={`url(#${ref('wash-left')})`} />
      <rect width={WIDTH} height={HEIGHT} fill={`url(#${ref('wash-right')})`} />

      <g filter={p.isLight ? 'url(#svgLightBoost)' : undefined}>
        {/* ── Local: the terminal on a laptop ── */}
        <g>
          <rect
            x={TERMINAL.x} y={TERMINAL.y} width={TERMINAL.width} height={TERMINAL.height} rx="8"
            fill={p.bgPanel} stroke={agentInk} strokeOpacity="0.45" strokeWidth="1.2"
          />
          <path
            d={`M${TERMINAL.x} ${TERMINAL.y + 8} a8 8 0 0 1 8 -8 h${TERMINAL.width - 16} a8 8 0 0 1 8 8 v10 h-${TERMINAL.width} Z`}
            fill={p.bgAlt}
          />
          {[p.flame, p.gold, p.glow].map((c, i) => (
            <circle key={i} cx={TERMINAL.x + 12 + i * 10} cy={TERMINAL.y + 9} r="2.6" fill={c} opacity="0.75" />
          ))}
          <text x={TERMINAL.x + TERMINAL.width - 10} y={TERMINAL.y + 12} fontFamily={MONO} fontSize="8" fill={p.textMuted} textAnchor="end" letterSpacing="1">
            LOCAL
          </text>
          <text x={TERMINAL.x + 12} y={TERMINAL.y + 38} fontFamily={MONO} fontSize="9.5" fill={p.textLight}>
            <tspan fill={agentInk}>$</tspan> agent sessions ls
          </text>
          {threads.slice(0, 3).map((t, i) => (
            <g key={t.key} fontFamily={MONO} fontSize="9">
              <text x={TERMINAL.x + 14} y={TERMINAL.y + 60 + i * 17} fill={t.ink}>{i === 0 ? '●' : '○'}</text>
              <text x={TERMINAL.x + 28} y={TERMINAL.y + 60 + i * 17} fill={p.textLight} opacity="0.85">{t.title}</text>
              <text x={TERMINAL.x + TERMINAL.width - 12} y={TERMINAL.y + 60 + i * 17} fill={p.textMuted} textAnchor="end">{t.short}</text>
            </g>
          ))}
        </g>

        {/* ── /transfer, between the two places ── */}
        <g stroke={agentInk} strokeWidth="1.3" fill="none" opacity="0.8">
          <line x1="138" y1="184" x2="138" y2="218" strokeDasharray="3 3" />
          <path d="M134 189 L138 183 L142 189" />
          <path d="M134 213 L138 219 L142 213" />
        </g>
        <text x="150" y="204" fontFamily={MONO} fontSize="9.5" fill={agentInk}>/transfer</text>

        {/* ── Cloud: a runtime on Datalayer ── */}
        <g>
          <rect
            x={CLOUD.x} y={CLOUD.y} width={CLOUD.width} height={CLOUD.height} rx="8"
            fill={p.bgPanel} stroke={agentInk} strokeOpacity="0.45" strokeWidth="1.2"
          />
          <path
            d="M62 300 h52 a14 14 0 0 0 0 -28 a20 20 0 0 0 -38 -6 a13 13 0 0 0 -14 34 Z"
            fill={agentInk} fillOpacity="0.12" stroke={agentInk} strokeOpacity="0.7" strokeWidth="1.4" strokeLinejoin="round"
          />
          <text x={CLOUD.x + CLOUD.width - 10} y={CLOUD.y + 16} fontFamily={MONO} fontSize="8" fill={p.textMuted} textAnchor="end" letterSpacing="1">
            CLOUD
          </text>
          <text x="140" y="262" fontFamily={SANS} fontSize="12.5" fontWeight="600" fill={p.textLight}>Datalayer</text>
          <text x="140" y="277" fontFamily={MONO} fontSize="8.5" fill={p.textMuted}>runtime</text>
          {/* The conversations it holds, one bar each. */}
          {threads.map((t, i) => (
            <rect key={t.key} x="140" y={286 + i * 9} width={72 - i * 12} height="4" rx="2" fill={t.ink} opacity="0.75" />
          ))}
          <text x="62" y="326" fontFamily={MONO} fontSize="8.5" fill={p.textMuted}>same sessions</text>
        </g>

        {/* ── The places, wired to the agent ── */}
        <g fill="none" stroke={agentInk} strokeWidth="1.3" strokeOpacity="0.55" strokeDasharray="5 4">
          <path className={ref('link')} d={`M${TERMINAL.x + TERMINAL.width} 117 C268 117 266 186 290 194`} />
          <path className={ref('link')} d={`M${CLOUD.x + CLOUD.width} 284 C268 284 266 214 290 206`} />
        </g>

        {/* ── The pause band ── */}
        <rect x={BAND.x} y={BAND.y} width={BAND.width} height={BAND.height} rx={BAND.width / 2} fill={`url(#${ref('band')})`} />
        <line x1={BAND_X} y1={BAND.y + 4} x2={BAND_X} y2={BAND.y + BAND.height - 4} stroke={pauseInk} strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 4" />
        <g className={ref('pause')}>
          <circle cx={BAND_X} cy="36" r="10" fill={p.bgPanel} stroke={pauseInk} strokeWidth="1.4" />
          <rect x={BAND_X - 4} y="31" width="2.6" height="10" rx="1" fill={pauseInk} />
          <rect x={BAND_X + 1.4} y="31" width="2.6" height="10" rx="1" fill={pauseInk} />
        </g>
        <text x={BAND_X + 16} y="39" fontFamily={MONO} fontSize="9" fill={pauseInk}>pause · resume</text>
        <text x={BAND_X} y="358" fontFamily={MONO} fontSize="8.5" fill={p.textMuted} textAnchor="middle">kept whole</text>

        {/* ── The threads: the conversations ── */}
        {/* The trunk of the first and its fork, drawn once. */}
        <path d={pathOf([THREAD_FIRST[0]])} fill="none" stroke={threads[0].ink} strokeOpacity={lineOpacity} strokeWidth="2.2" strokeLinecap="round" />
        {threads.map((t) => (
          <path
            key={t.key}
            d={pathOf(t.drawn)}
            fill="none"
            stroke={t.ink}
            strokeOpacity={lineOpacity}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ))}

        {/* The turns along each thread: the agent's filled, the person's open. */}
        {threads.map((t) =>
          t.turns.map(([s, at], i) => {
            const [x, y] = cubic(t.segments[s], at);
            return (
              <circle
                key={`${t.key}-${i}`}
                cx={round(x)} cy={round(y)} r="3"
                fill={i % 2 === 0 ? t.ink : p.bg}
                stroke={t.ink} strokeWidth="1.3"
              />
            );
          }),
        )}

        {/* Where each crosses the pause: kept. */}
        {threads.map((t) => {
          const crossing = t.segments[t.segments.length - 1];
          const [, y] = atX(crossing, BAND_X);
          return (
            <g key={`kept-${t.key}`}>
              <circle cx={BAND_X} cy={round(y)} r="5.5" fill={p.bgPanel} stroke={t.ink} strokeWidth="1.5" />
              <circle cx={BAND_X} cy={round(y)} r="2" fill={t.ink} />
            </g>
          );
        })}

        {/* The fork */}
        <rect x={FORK[0] - 5} y={FORK[1] - 5} width="10" height="10" fill={p.bgPanel} stroke={threads[1].ink} strokeWidth="1.6" transform={`rotate(45 ${FORK[0]} ${FORK[1]})`} />
        <text x={FORK[0] - 2} y={FORK[1] - 13} fontFamily={MONO} fontSize="9" fill={threads[1].ink} textAnchor="middle">fork</text>

        {/* Turns on their way, for as long as the page is open. */}
        {threads.map((t, i) => (
          <circle
            key={`travel-${t.key}`}
            className={ref('dot')}
            r="3.4"
            fill={t.ink}
            style={{ offsetPath: `path('${pathOf(t.segments)}')`, animationDelay: `${i * -1.6}s` }}
          />
        ))}

        {/* ── The agent ── */}
        <circle cx={AGENT.x} cy={AGENT.y} r="88" fill={`url(#${ref('halo')})`} />
        <circle
          className={ref('ring')}
          cx={AGENT.x} cy={AGENT.y} r="55"
          fill="none" stroke={agentInk} strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="2 6"
        />
        <circle cx={AGENT.x} cy={AGENT.y} r={AGENT.r} fill={p.bgPanel} stroke={agentInk} strokeWidth="2" />
        <text x={AGENT.x} y={AGENT.y - 3} fontFamily={SANS} fontSize="11.5" fontWeight="700" fill={agentInk} textAnchor="middle" letterSpacing="1.6">
          AGENT
        </text>
        <text x={AGENT.x} y={AGENT.y + 12} fontFamily={MONO} fontSize="9" fill={p.textMuted} textAnchor="middle">
          {AGENT.uid}
        </text>

        {/* ── The addresses ── */}
        {threads.map((t) => {
          const top = t.end - CHIP.height / 2;
          return (
            <g key={`chip-${t.key}`}>
              <rect
                x={CHIP.x} y={top} width={CHIP.width} height={CHIP.height} rx="9"
                fill={p.bgPanel} stroke={t.ink} strokeOpacity="0.6" strokeWidth="1.2"
              />
              <circle cx={CHIP.x + 12} cy={top + 13} r="3.5" fill={t.ink} />
              <text x={CHIP.x + 21} y={top + 16.5} fontFamily={SANS} fontSize="10.5" fontWeight="600" fill={p.textLight}>
                {t.title}
              </text>
              {t.fork ? (
                <g>
                  <rect x={CHIP.x + CHIP.width - 34} y={top + 6} width="26" height="13" rx="6.5" fill={t.ink} fillOpacity="0.18" />
                  <text x={CHIP.x + CHIP.width - 21} y={top + 15.5} fontFamily={MONO} fontSize="8" fill={t.ink} textAnchor="middle">fork</text>
                </g>
              ) : null}
              <text x={CHIP.x + 10} y={top + 30} fontFamily={MONO} fontSize="9.5">
                <tspan fill={agentInk}>{AGENT.uid}</tspan>
                <tspan fill={p.textMuted}>:</tspan>
                <tspan fill={t.ink}>{t.session}</tspan>
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export default SvgSessions;
