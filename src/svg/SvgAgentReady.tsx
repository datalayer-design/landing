/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Agent Ready: the open-source audit that measures how well an AI agent can
 * find, read, use and pay a website (`pip install datalayer_agent_ready`,
 * `agent-ready audit https://example.com`).
 *
 * The motif is an **audit read from left to right**:
 *
 * - **The site**, on the left: a browser window on `example.com`, and under
 *   it the command that audits it.
 * - **The four questions**, in the middle: an agent probes the site along
 *   four lanes, Find, Read, Use and Pay (Discovery, Accessibility, Usability,
 *   Payments), each with its question and its weight. Each lane is a meter
 *   that fills to the layer's share. Payments is not measured on this site:
 *   its lane stays an empty, dashed track.
 * - **The score**, on the right: a dial out of 100 with its letter grade, and
 *   under it the report's "Fix these first" list. The fixes an agent server
 *   closes (MCP server, OpenAPI description, llms.txt) tick off one by one;
 *   the one only the site's owner can change stays open. As they land, the
 *   Read and Use meters grow by a lighter segment, the dial's arc runs on
 *   from 38 to 55, and the grade moves from D to C.
 *
 * The figures follow a real audit (38/100, grade D; Discovery 86%,
 * Accessibility 43%, Usability 7%, Payments not measured; 55 with an agent
 * server), drawn on a neutral site.
 *
 * The probes travel and the fixes land for as long as the page is open.
 * Under `prefers-reduced-motion` the drawing is still: the score as audited,
 * 38 and D, the fixes an agent server closes ticked, and the arc marked at 55.
 *
 * Uses the shared ColorPalette theming system. ViewBox: 800×400. Text is set
 * in a monospace and a system stack, so the drawing rasterises the same
 * wherever it is exported.
 */

import { useId } from 'react';
import { type ColorPalette, useColorPalette, LightBoostFilter } from '@datalayer/primer-addons';

const WIDTH = 800;
const HEIGHT = 400;

const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

/* The site's browser window. */
const SITE = { x: 34, y: 66, width: 214, height: 214 };

/* The lanes: a title line, a question, then the meter. */
const LANE = { x: 304, top: 82, step: 64, meterWidth: 188, right: 548 };

/* The score dial. */
const DIAL = { cx: 676, cy: 128, r: 50 };

/* The fix list. */
const FIXES = { x: 592, y: 222, step: 24 };

/* One cycle of the loop: audit, fixes land, hold, start again. */
const CYCLE = 12;

const SCORE = { audited: 38, withAgentServer: 55 };

export function SvgAgentReady({ palette: paletteProp }: { palette?: ColorPalette } = {}) {
  const auto = useColorPalette();
  const p = paletteProp ?? auto;
  const id = useId().replace(/:/g, '');
  const ref = (name: string) => `agentready-${id}-${name}`;

  const agentInk = p.glow;
  const serverInk = p.isLight ? p.primary : p.glow;
  const openInk = p.isLight ? p.blaze : p.flame;

  const lanes = [
    { key: 'find', verb: 'Find', layer: 'Discovery', question: 'Can an agent find you?', weight: 20, ink: p.surge, audited: 86, raised: 86 },
    { key: 'read', verb: 'Read', layer: 'Accessibility', question: 'Can an agent read you?', weight: 30, ink: p.pop, audited: 43, raised: 55 },
    { key: 'use', verb: 'Use', layer: 'Usability', question: 'Can an agent use you?', weight: 35, ink: p.spark, audited: 7, raised: 38 },
    { key: 'pay', verb: 'Pay', layer: 'Payments', question: 'Can an agent pay you?', weight: 15, ink: p.isLight ? p.blaze : p.gold, audited: null, raised: null },
  ];

  const fixes = [
    { key: 'mcp', name: 'MCP server', byServer: true },
    { key: 'openapi', name: 'OpenAPI description', byServer: true },
    { key: 'llms', name: 'llms.txt', byServer: true },
    { key: 'html', name: 'Content in the first HTML', byServer: false },
  ];

  /* Where the probes leave the site and where they reach each meter. */
  const laneMeterY = (i: number) => LANE.top + i * LANE.step + 38;
  const probePath = (i: number) => {
    const fromY = SITE.y + 70 + i * 34;
    const toY = laneMeterY(i);
    return `M${SITE.x + SITE.width} ${fromY} C${SITE.x + SITE.width + 28} ${fromY} ${LANE.x - 30} ${toY} ${LANE.x - 4} ${toY}`;
  };

  const circumference = 2 * Math.PI * DIAL.r;
  const arcLength = (score: number) => (circumference * score) / 100;
  /* The point of the dial at a score, from 12 o'clock, clockwise. */
  const dialPoint = (score: number, radius: number) => {
    const angle = (score / 100) * 2 * Math.PI - Math.PI / 2;
    return [DIAL.cx + radius * Math.cos(angle), DIAL.cy + radius * Math.sin(angle)];
  };
  const markIn = dialPoint(SCORE.withAgentServer, DIAL.r - 8);
  const markOut = dialPoint(SCORE.withAgentServer, DIAL.r + 8);

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-labelledby={`${ref('title')} ${ref('desc')}`}
    >
      <title id={ref('title')}>Agent Ready</title>
      <desc id={ref('desc')}>
        An audit of example.com: an agent probes the site along four lanes, find, read, use and pay, each a meter of
        its share. The site scores 38 out of 100, grade D. The fixes an agent server closes tick off, the read and use
        meters grow, and the score rises to 55, grade C.
      </desc>
      <defs>
        <LightBoostFilter />
        <style>{`
          @keyframes ${ref('probe')} {
            0% { offset-distance: 0%; opacity: 0; }
            12% { opacity: 1; }
            85% { opacity: 1; }
            100% { offset-distance: 100%; opacity: 0; }
          }
          @keyframes ${ref('fill')} {
            0%, 4% { transform: scaleX(0); }
            16%, 100% { transform: scaleX(1); }
          }
          @keyframes ${ref('raise')} {
            0%, 56% { transform: scaleX(0); }
            68%, 94% { transform: scaleX(1); }
            100% { transform: scaleX(0); }
          }
          @keyframes ${ref('tick')} {
            0%, 30% { opacity: 0; transform: scale(0.4); }
            36%, 94% { opacity: 1; transform: scale(1); }
            100% { opacity: 0; transform: scale(0.4); }
          }
          @keyframes ${ref('done')} {
            0%, 30% { opacity: 1; }
            36%, 94% { opacity: 0.55; }
            100% { opacity: 1; }
          }
          @keyframes ${ref('arc')} {
            0%, 56% { stroke-dasharray: 0 ${circumference}; }
            68%, 94% { stroke-dasharray: ${arcLength(SCORE.withAgentServer - SCORE.audited)} ${circumference}; }
            100% { stroke-dasharray: 0 ${circumference}; }
          }
          @keyframes ${ref('before')} {
            0%, 62% { opacity: 1; }
            68%, 94% { opacity: 0; }
            100% { opacity: 1; }
          }
          @keyframes ${ref('after')} {
            0%, 62% { opacity: 0; }
            68%, 94% { opacity: 1; }
            100% { opacity: 0; }
          }
          .${ref('dot')} { opacity: 0; animation: ${ref('probe')} 2.6s linear infinite; }
          .${ref('fill')} { transform-box: fill-box; transform-origin: left center; animation: ${ref('fill')} ${CYCLE}s ease-out infinite both; }
          .${ref('raise')} { transform-box: fill-box; transform-origin: left center; animation: ${ref('raise')} ${CYCLE}s ease-out infinite both; }
          .${ref('tick')} { transform-box: fill-box; transform-origin: center; animation: ${ref('tick')} ${CYCLE}s ease-out infinite both; }
          .${ref('done')} { animation: ${ref('done')} ${CYCLE}s ease-out infinite both; }
          .${ref('arc')} { animation: ${ref('arc')} ${CYCLE}s ease-in-out infinite both; }
          .${ref('before')} { animation: ${ref('before')} ${CYCLE}s linear infinite both; }
          .${ref('after')} { opacity: 0; animation: ${ref('after')} ${CYCLE}s linear infinite both; }
          @media (prefers-reduced-motion: reduce) {
            .${ref('dot')}, .${ref('fill')}, .${ref('raise')}, .${ref('tick')}, .${ref('done')},
            .${ref('arc')}, .${ref('before')}, .${ref('after')} { animation: none; }
          }
        `}</style>
        <radialGradient id={ref('wash-left')} cx="16%" cy="45%" r="38%">
          <stop offset="0%" stopColor={agentInk} stopOpacity="0.14" />
          <stop offset="100%" stopColor={agentInk} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ref('wash-right')} cx="85%" cy="32%" r="34%">
          <stop offset="0%" stopColor={p.surge} stopOpacity="0.14" />
          <stop offset="100%" stopColor={p.surge} stopOpacity="0" />
        </radialGradient>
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
        {/* ── The site ── */}
        <text x={SITE.x} y="52" fontFamily={MONO} fontSize="9" fill={p.textMuted} letterSpacing="1.2">THE SITE</text>
        <g>
          <rect
            x={SITE.x} y={SITE.y} width={SITE.width} height={SITE.height} rx="8"
            fill={p.bgPanel} stroke={p.textMuted} strokeOpacity="0.45" strokeWidth="1.2"
          />
          <path
            d={`M${SITE.x} ${SITE.y + 8} a8 8 0 0 1 8 -8 h${SITE.width - 16} a8 8 0 0 1 8 8 v14 h-${SITE.width} Z`}
            fill={p.bgAlt}
          />
          {[p.flame, p.gold, p.glow].map((c, i) => (
            <circle key={i} cx={SITE.x + 12 + i * 10} cy={SITE.y + 11} r="2.6" fill={c} opacity="0.75" />
          ))}
          <rect x={SITE.x + 50} y={SITE.y + 4} width={SITE.width - 60} height="14" rx="7" fill={p.bgPanel} stroke={p.textMuted} strokeOpacity="0.25" />
          <text x={SITE.x + 60} y={SITE.y + 14.5} fontFamily={MONO} fontSize="9" fill={p.textLight}>example.com</text>

          {/* The page: a heading, some text, a button, a picture. */}
          <rect x={SITE.x + 16} y={SITE.y + 40} width="120" height="10" rx="3" fill={p.textLight} opacity="0.7" />
          <rect x={SITE.x + 16} y={SITE.y + 60} width="182" height="5" rx="2.5" fill={p.textMuted} opacity="0.45" />
          <rect x={SITE.x + 16} y={SITE.y + 72} width="166" height="5" rx="2.5" fill={p.textMuted} opacity="0.45" />
          <rect x={SITE.x + 16} y={SITE.y + 84} width="140" height="5" rx="2.5" fill={p.textMuted} opacity="0.45" />
          <rect x={SITE.x + 16} y={SITE.y + 102} width="64" height="18" rx="5" fill={agentInk} opacity="0.85" />
          <rect x={SITE.x + 88} y={SITE.y + 102} width="54" height="18" rx="5" fill="none" stroke={p.textMuted} strokeOpacity="0.5" />
          <rect x={SITE.x + 16} y={SITE.y + 134} width="86" height="62" rx="5" fill={p.bgAlt} stroke={p.textMuted} strokeOpacity="0.25" />
          <path
            d={`M${SITE.x + 22} ${SITE.y + 188} l18 -22 l12 12 l9 -9 l17 19 Z`}
            fill={p.textMuted} opacity="0.3"
          />
          <circle cx={SITE.x + 84} cy={SITE.y + 148} r="5" fill={p.textMuted} opacity="0.3" />
          <rect x={SITE.x + 112} y={SITE.y + 138} width="86" height="5" rx="2.5" fill={p.textMuted} opacity="0.35" />
          <rect x={SITE.x + 112} y={SITE.y + 150} width="72" height="5" rx="2.5" fill={p.textMuted} opacity="0.35" />
          <rect x={SITE.x + 112} y={SITE.y + 162} width="80" height="5" rx="2.5" fill={p.textMuted} opacity="0.35" />
        </g>

        {/* The command that audits it. */}
        <rect x={SITE.x} y="296" width={SITE.width} height="26" rx="6" fill={p.bgPanel} stroke={agentInk} strokeOpacity="0.45" strokeWidth="1.1" />
        <text x={SITE.x + 10} y="313" fontFamily={MONO} fontSize="9" fill={p.textLight}>
          <tspan fill={agentInk}>$</tspan> agent-ready audit example.com
        </text>

        {/* ── The probes, from the site to each lane ── */}
        {lanes.map((lane, i) => (
          <path
            key={`probe-${lane.key}`}
            d={probePath(i)}
            fill="none" stroke={lane.ink} strokeOpacity="0.55" strokeWidth="1.3" strokeDasharray="3 4"
          />
        ))}
        {lanes.map((lane, i) => (
          <circle
            key={`dot-${lane.key}`}
            className={ref('dot')}
            r="3.2"
            fill={lane.ink}
            style={{ offsetPath: `path('${probePath(i)}')`, animationDelay: `${i * -0.65}s` }}
          />
        ))}

        {/* ── The four questions ── */}
        <text x={LANE.x} y="52" fontFamily={MONO} fontSize="9" fill={p.textMuted} letterSpacing="1.2">AN AGENT ASKS</text>
        {lanes.map((lane, i) => {
          const top = LANE.top + i * LANE.step;
          const meterY = laneMeterY(i) - 4;
          const audited = lane.audited === null ? 0 : (LANE.meterWidth * lane.audited) / 100;
          const raised = lane.raised === null ? 0 : (LANE.meterWidth * (lane.raised - (lane.audited ?? 0))) / 100;
          return (
            <g key={lane.key}>
              <text x={LANE.x} y={top + 12} fontFamily={SANS} fontSize="12.5" fontWeight="700" fill={lane.ink}>
                {lane.verb}
                <tspan dx="6" fontSize="10.5" fontWeight="500" fill={p.textMuted}>{lane.layer}</tspan>
              </text>
              <text x={LANE.right} y={top + 12} fontFamily={MONO} fontSize="9" fill={p.textMuted} textAnchor="end">
                {lane.weight} pts
              </text>
              <text x={LANE.x} y={top + 26} fontFamily={SANS} fontSize="10" fill={p.textLight} opacity="0.85">
                {lane.question}
              </text>
              {/* The meter */}
              {lane.audited === null ? (
                <g>
                  <rect
                    x={LANE.x} y={meterY} width={LANE.meterWidth} height="8" rx="4"
                    fill="none" stroke={lane.ink} strokeOpacity="0.55" strokeDasharray="3 3"
                  />
                  <text x={LANE.right} y={top + 26} fontFamily={MONO} fontSize="8.5" fill={p.textMuted} textAnchor="end">
                    not measured
                  </text>
                </g>
              ) : (
                <g>
                  <rect x={LANE.x} y={meterY} width={LANE.meterWidth} height="8" rx="4" fill={lane.ink} opacity={p.isLight ? 0.12 : 0.16} />
                  <rect className={ref('fill')} x={LANE.x} y={meterY} width={audited} height="8" rx="4" fill={lane.ink} />
                  {raised > 0 ? (
                    <rect
                      className={ref('raise')}
                      x={LANE.x + audited - 4} y={meterY} width={raised + 4} height="8" rx="4"
                      fill={lane.ink} fillOpacity="0.5"
                    />
                  ) : null}
                  <text
                    className={raised > 0 ? ref('before') : undefined}
                    x={LANE.right} y={meterY + 8} fontFamily={MONO} fontSize="10" fontWeight="600" fill={p.textLight} textAnchor="end"
                  >
                    {lane.audited}%
                  </text>
                  {raised > 0 ? (
                    <text
                      className={ref('after')}
                      x={LANE.right} y={meterY + 8} fontFamily={MONO} fontSize="10" fontWeight="600" fill={lane.ink} textAnchor="end"
                    >
                      {lane.raised}%
                    </text>
                  ) : null}
                </g>
              )}
            </g>
          );
        })}

        {/* ── The score ── */}
        <text x="592" y="52" fontFamily={MONO} fontSize="9" fill={p.textMuted} letterSpacing="1.2">THE SCORE</text>
        <circle cx={DIAL.cx} cy={DIAL.cy} r={DIAL.r} fill={p.bgPanel} />
        <circle cx={DIAL.cx} cy={DIAL.cy} r={DIAL.r} fill="none" stroke={p.textMuted} strokeOpacity="0.2" strokeWidth="9" />
        {/* As audited */}
        <circle
          cx={DIAL.cx} cy={DIAL.cy} r={DIAL.r} fill="none"
          stroke={openInk} strokeWidth="9" strokeLinecap="butt"
          strokeDasharray={`${arcLength(SCORE.audited)} ${circumference}`}
          transform={`rotate(-90 ${DIAL.cx} ${DIAL.cy})`}
        />
        {/* What an agent server adds */}
        <circle
          className={ref('arc')}
          cx={DIAL.cx} cy={DIAL.cy} r={DIAL.r} fill="none"
          stroke={serverInk} strokeWidth="9" strokeLinecap="butt"
          strokeDasharray={`${arcLength(SCORE.withAgentServer - SCORE.audited)} ${circumference}`}
          transform={`rotate(${-90 + (SCORE.audited / 100) * 360} ${DIAL.cx} ${DIAL.cy})`}
        />
        {/* Where the agent server takes the score. */}
        <line x1={markIn[0]} y1={markIn[1]} x2={markOut[0]} y2={markOut[1]} stroke={serverInk} strokeWidth="1.6" strokeLinecap="round" />
        {/* The figure in the middle: as audited, then with the fixes. */}
        <g className={ref('before')}>
          <text x={DIAL.cx} y={DIAL.cy + 4} fontFamily={SANS} fontSize="28" fontWeight="800" fill={p.textLight} textAnchor="middle">
            {SCORE.audited}
          </text>
          <text x={DIAL.cx} y={DIAL.cy + 19} fontFamily={MONO} fontSize="9" fill={p.textMuted} textAnchor="middle">/100</text>
        </g>
        <g className={ref('after')}>
          <text x={DIAL.cx} y={DIAL.cy + 4} fontFamily={SANS} fontSize="28" fontWeight="800" fill={serverInk} textAnchor="middle">
            {SCORE.withAgentServer}
          </text>
          <text x={DIAL.cx} y={DIAL.cy + 19} fontFamily={MONO} fontSize="9" fill={p.textMuted} textAnchor="middle">/100</text>
        </g>
        {/* The grade, beside the dial */}
        <g>
          <rect x={DIAL.cx + DIAL.r + 16} y={DIAL.cy - 16} width="32" height="32" rx="8" fill={p.bgPanel} stroke={p.textMuted} strokeOpacity="0.35" />
          <text className={ref('before')} x={DIAL.cx + DIAL.r + 32} y={DIAL.cy + 7} fontFamily={SANS} fontSize="19" fontWeight="800" fill={openInk} textAnchor="middle">
            D
          </text>
          <text className={ref('after')} x={DIAL.cx + DIAL.r + 32} y={DIAL.cy + 7} fontFamily={SANS} fontSize="19" fontWeight="800" fill={serverInk} textAnchor="middle">
            C
          </text>
          <text x={DIAL.cx + DIAL.r + 32} y={DIAL.cy + 30} fontFamily={MONO} fontSize="8" fill={p.textMuted} textAnchor="middle">grade</text>
        </g>
        <text x={DIAL.cx} y={DIAL.cy + DIAL.r + 22} fontFamily={SANS} fontSize="9.5" fill={p.textMuted} textAnchor="middle">
          With an agent server on the site: <tspan fontWeight="700" fill={serverInk}>{SCORE.withAgentServer}</tspan>
        </text>

        {/* ── Fix these first ── */}
        <text x={FIXES.x} y={FIXES.y} fontFamily={SANS} fontSize="11.5" fontWeight="700" fill={p.textLight}>Fix these first</text>
        {fixes.map((fix, i) => {
          const y = FIXES.y + 20 + i * FIXES.step;
          const delay = `${i * 0.7}s`;
          return (
            <g key={fix.key}>
              <rect
                x={FIXES.x} y={y - 10} width="12" height="12" rx="3"
                fill={p.bgPanel} stroke={fix.byServer ? serverInk : openInk} strokeWidth="1.3"
              />
              {fix.byServer ? (
                <path
                  className={ref('tick')}
                  style={{ animationDelay: delay }}
                  d={`M${FIXES.x + 2.6} ${y - 4} l2.8 3 l5 -6`}
                  fill="none" stroke={serverInk} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                />
              ) : null}
              <text
                className={fix.byServer ? ref('done') : undefined}
                style={fix.byServer ? { animationDelay: delay } : undefined}
                x={FIXES.x + 20} y={y} fontFamily={SANS} fontSize="10.5" fill={p.textLight}
              >
                {fix.name}
              </text>
              {fix.byServer ? (
                <circle cx={FIXES.x + 150} cy={y - 4} r="3" fill={serverInk} />
              ) : null}
            </g>
          );
        })}
        <circle cx={FIXES.x + 4} cy={FIXES.y + 20 + fixes.length * FIXES.step - 7} r="3" fill={serverInk} />
        <text x={FIXES.x + 12} y={FIXES.y + 20 + fixes.length * FIXES.step - 4} fontFamily={MONO} fontSize="8.5" fill={p.textMuted}>
          an agent server closes it
        </text>

        {/* ── Labels ── */}
        <text x="400" y="364" textAnchor="middle" fill={p.textLight} fontSize="16" fontWeight="700" fontFamily={SANS} letterSpacing="-0.02em">
          Agent Ready
        </text>
        <text x="400" y="382" textAnchor="middle" fill={p.textMuted} fontSize="11" fontFamily={SANS}>
          Can an agent find, read, use and pay your site?
        </text>

        {/* Bottom accent bars */}
        <rect x="0" y="392" width="800" height="2" fill={p.surge} opacity="0.12" />
        <rect x="0" y="395" width="800" height="3" fill={p.glow} opacity="0.10" />
        <rect x="0" y="398" width="800" height="2" fill={p.primary} opacity="0.08" />
      </g>
    </svg>
  );
}

export default SvgAgentReady;
