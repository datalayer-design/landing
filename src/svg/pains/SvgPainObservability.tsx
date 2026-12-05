/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 5, Nobody sees what the agent did, answered by Observability.
 *
 * The pain: a run in the night, a closed box with a question mark in it, and
 * a failure coming out that nobody can explain. The answer: the run opened
 * as a trace, every step nested in its order, the failed one picked out
 * under a lens, with its alert.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Cross, PainFrame, Panel, SANS, wash } from './PainFrame';

/* The spans of the trace: depth, start, length, and which ink. */
const SPANS: { depth: number; x: number; w: number; tone: 0 | 1 | 2 | 3 | 'fail' }[] = [
  { depth: 0, x: 0, w: 236, tone: 0 },
  { depth: 1, x: 6, w: 70, tone: 1 },
  { depth: 2, x: 12, w: 40, tone: 2 },
  { depth: 1, x: 80, w: 58, tone: 3 },
  { depth: 1, x: 142, w: 46, tone: 'fail' },
  { depth: 2, x: 148, w: 24, tone: 2 },
  { depth: 1, x: 192, w: 40, tone: 1 },
];

export function SvgPainObservability({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={5}
      feature="Observability"
      palette={palette}
      title="Nobody sees what the agent did"
      desc="On the left, an agent ran overnight in a closed box and a failure came out that nobody can explain. On the right, the same run opened as a trace, every step nested in its order, and the step that failed picked out with its alert."
    >
      {({ p, ink, motion }) => {
        const inks = [ink.answer, ink.second, ink.third, ink.fourth];
        return (
          <g>
            {/* ── The pain: a run in the night, a closed box ── */}
            <path d="M92 74 a16 16 0 1 0 14 24 a13 13 0 0 1 -14 -24 Z" fill={ink.muted} opacity="0.55" />
            {[[130, 70], [150, 92], [70, 112]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="1.4" fill={ink.muted} opacity="0.6" />
            ))}
            <Agent x={84} y={218} r={20} ink={ink.muted} p={p} dim />
            <line x1={108} y1={218} x2={134} y2={218} stroke={ink.muted} strokeOpacity="0.5" strokeWidth="1.4" />
            <rect x={136} y={140} width={150} height={156} rx="8" fill={ink.muted} fillOpacity={wash(p, 0.22)} stroke={ink.muted} strokeOpacity="0.6" strokeWidth="1.4" />
            <path d="M136 172 h150" stroke={ink.muted} strokeOpacity="0.35" strokeWidth="1" />
            <text x={211} y={252} fontFamily={SANS} fontSize="54" fontWeight="700" fill={ink.muted} opacity="0.6" textAnchor="middle">?</text>
            <line x1={288} y1={218} x2={318} y2={218} stroke={ink.pain} strokeOpacity="0.8" strokeWidth="1.6" strokeDasharray="3 3" />
            <circle cx={336} cy={218} r="14" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.6" />
            <Cross x={336} y={218} s={5} ink={ink.pain} />

            {/* ── The answer: the run, as a trace ── */}
            <Panel x={436} y={84} w={330} h={236} ink={ink.answer} p={p} />
            <line x1={452} y1={110} x2={750} y2={110} stroke={p.textMuted} strokeOpacity="0.3" strokeWidth="1" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={500 + i * 60} y1={102} x2={500 + i * 60} y2={306} stroke={p.textMuted} strokeOpacity="0.14" strokeWidth="1" />
            ))}
            {SPANS.map((s, i) => {
              const y = 124 + i * 25;
              const fail = s.tone === 'fail';
              const c = fail ? ink.pain : inks[s.tone as number];
              return (
                <g key={i}>
                  <circle cx={456 + s.depth * 9} cy={y + 6} r="3" fill={c} opacity="0.85" />
                  <rect x={500 + s.x} y={y} width={s.w} height="12" rx="3" fill={c} fillOpacity={fail ? 0.3 : 0.55} stroke={fail ? c : 'none'} strokeWidth="1.4" />
                </g>
              );
            })}
            {/* The failed step, under the lens, with its alert. */}
            {(() => {
              const y = 124 + 4 * 25 + 6;
              return (
                <g>
                  <circle className={motion.breathe} cx={665} cy={y} r="30" fill="none" stroke={ink.pain} strokeWidth="1.6" />
                  <line x1={686} y1={y + 21} x2={706} y2={y + 41} stroke={ink.pain} strokeWidth="3" strokeLinecap="round" />
                  <g transform={`translate(728 ${y - 40})`}>
                    <path d="M-8 6 v-5 a8 8 0 0 1 16 0 v5 l3 3 h-22 Z" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M-3 11 a3 3 0 0 0 6 0" fill="none" stroke={ink.pain} strokeWidth="1.4" />
                  </g>
                </g>
              );
            })()}
            <Agent x={436} y={84} r={14} ink={ink.answer} p={p} halo={false} />
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgPainObservability;
