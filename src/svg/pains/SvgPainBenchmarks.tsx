/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 8, Better or worse? Nobody knows, answered by Benchmarks & Evals.
 *
 * The pain: two scores, one a little lower than the other, and nothing to
 * say whether that is noise or a break. The answer: every task of the eval
 * as a cell, passed or failed, and a failed one reopened as it ran, its
 * notebook and its cells, to find out why.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Bars, PainFrame, Panel, SANS } from './PainFrame';

const COLS = 7;
const ROWS = 6;
const CELL = 16;
const GAP = 6;
const GRID = { x: 448, y: 104 };
/* The tasks that failed, by index; the first is the one reopened. */
const FAILED = [17, 5, 30, 38];
const OPENED = FAILED[0];

export function SvgPainBenchmarks({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={8}
      feature="Benchmarks & Evals"
      palette={palette}
      title="Better or worse? Nobody knows"
      desc="On the left, two eval scores, 84% then 81%, and no way to tell whether the agent got worse. On the right, every task of the eval as a cell, passed or failed, and a failed task reopened exactly as it ran, its notebook and its cells."
    >
      {({ p, ink, motion }) => {
        const ox = GRID.x + (OPENED % COLS) * (CELL + GAP);
        const oy = GRID.y + Math.floor(OPENED / COLS) * (CELL + GAP);
        return (
          <g>
            {/* ── The pain: two numbers, no reason ── */}
            <Panel x={56} y={110} w={124} h={92} ink={ink.muted} p={p} />
            <text x={118} y={170} fontFamily={SANS} fontSize="34" fontWeight="700" fill={ink.muted} textAnchor="middle" opacity="0.85">84%</text>
            <Panel x={228} y={170} w={124} h={92} ink={ink.muted} p={p} />
            <text x={290} y={230} fontFamily={SANS} fontSize="34" fontWeight="700" fill={ink.muted} textAnchor="middle" opacity="0.85">81%</text>
            <path d="M184 158 C206 158 210 196 222 210" fill="none" stroke={ink.muted} strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="3 4" />
            <path d="M214 206 l9 6 l1 -11" fill="none" stroke={ink.muted} strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={206} cy={290} r="22" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.6" />
            <text x={206} y={299} fontFamily={SANS} fontSize="24" fontWeight="700" fill={ink.pain} textAnchor="middle">?</text>
            {/* Fog, where the reason should be. */}
            {[0, 1, 2].map((i) => (
              <rect key={i} x={70 + i * 16} y={300 + i * 14} width={90 - i * 20} height="4" rx="2" fill={ink.muted} opacity="0.25" />
            ))}
            {[0, 1, 2].map((i) => (
              <rect key={i} x={250 + i * 8} y={300 + i * 14} width={92 - i * 18} height="4" rx="2" fill={ink.muted} opacity="0.25" />
            ))}

            {/* ── The answer: every task, and a failure reopened ── */}
            {Array.from({ length: COLS * ROWS }, (_, i) => {
              const x = GRID.x + (i % COLS) * (CELL + GAP);
              const y = GRID.y + Math.floor(i / COLS) * (CELL + GAP);
              const failed = FAILED.includes(i);
              return failed ? (
                <rect key={i} x={x + 0.8} y={y + 0.8} width={CELL - 1.6} height={CELL - 1.6} rx="3" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.6" />
              ) : (
                <rect key={i} x={x} y={y} width={CELL} height={CELL} rx="3" fill={i % 5 === 0 ? ink.second : ink.answer} opacity={0.35 + ((i * 7) % 5) * 0.1} />
              );
            })}
            <rect className={motion.breathe} x={ox - 4} y={oy - 4} width={CELL + 8} height={CELL + 8} rx="5" fill="none" stroke={ink.pain} strokeWidth="1.4" />
            <path d={`M${ox + CELL + 4} ${oy + CELL / 2} C640 ${oy + CELL / 2} 630 150 654 150`} fill="none" stroke={ink.pain} strokeOpacity="0.7" strokeWidth="1.4" strokeDasharray="4 3" />

            {/* The task, as it ran: its notebook. */}
            <Panel x={654} y={110} w={112} h={170} ink={ink.answer} p={p} />
            <path d="M654 118 a8 8 0 0 1 8 -8 h96 a8 8 0 0 1 8 8 v10 h-112 Z" fill={p.bgAlt} />
            <rect x={664} y={116} width={30} height="5" rx="2.5" fill={ink.pain} opacity="0.8" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x={664} y={140 + i * 32} width={3} height={22} rx="1.5" fill={i === 2 ? ink.pain : ink.answer} opacity="0.8" />
                <Bars x={674} y={143 + i * 32} widths={[[72, 50], [60, 80], [78, 44], [52, 66]][i]} ink={i === 2 ? ink.pain : p.textMuted} gap={9} opacity={i === 2 ? 0.8 : 0.5} />
              </g>
            ))}
            {/* The pass rate, with its price. */}
            <Agent x={480} y={298} r={16} ink={ink.answer} p={p} />
            <rect x={508} y={290} width={120} height={16} rx="8" fill={ink.answer} fillOpacity="0.16" stroke={ink.answer} strokeOpacity="0.6" strokeWidth="1.2" />
            <rect x={508} y={290} width={98} height={16} rx="8" fill={ink.answer} fillOpacity="0.4" />
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgPainBenchmarks;
