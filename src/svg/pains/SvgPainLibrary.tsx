/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 9, A result nobody can check, answered by Library & Artifacts.
 *
 * The pain: a slide with one figure on it, and the chat that made it gone,
 * fading into dots. The answer: the figure as an artifact that carries what
 * made it, its notebook, its data and its environment, and a fork that
 * reproduces it.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Bars, Label, PainFrame, Panel, SANS } from './PainFrame';

export function SvgPainLibrary({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={9}
      feature="Library & Artifacts"
      palette={palette}
      title="A result nobody can check"
      desc="On the left, a slide with one figure on it, and the chat that produced it gone. On the right, the figure published as an artifact that carries its notebook, its data and its environment, and a fork that reproduces it."
    >
      {({ p, ink, motion }) => (
        <g>
          {/* ── The pain: a figure, and nothing behind it ── */}
          <Panel x={60} y={86} w={200} h={128} ink={ink.muted} p={p} />
          <rect x={76} y={102} width={60} height={5} rx="2.5" fill={ink.muted} opacity="0.5" />
          <text x={160} y={176} fontFamily={SANS} fontSize="40" fontWeight="700" fill={ink.muted} textAnchor="middle" opacity="0.9">7.4%</text>
          <circle cx={262} cy={88} r="15" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.6" />
          <text x={262} y={95} fontFamily={SANS} fontSize="18" fontWeight="700" fill={ink.pain} textAnchor="middle">?</text>
          {/* The chat it came from, gone. */}
          <path d="M160 214 v28" stroke={ink.muted} strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="2 4" />
          <g opacity="0.4">
            <rect x={96} y={248} width={150} height={56} rx="12" fill="none" stroke={ink.muted} strokeWidth="1.2" strokeDasharray="3 5" />
            <Bars x={112} y={262} widths={[96, 118, 70]} ink={ink.muted} gap={10} opacity={0.6} />
          </g>
          {[[262, 268], [282, 252], [276, 292], [304, 274], [318, 300], [334, 262], [348, 288]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="5" height="5" rx="1" fill={ink.muted} opacity={0.4 - i * 0.05} />
          ))}
          <Agent x={78} y={330} r={14} ink={ink.muted} p={p} dim />

          {/* ── The answer: an artifact, with what made it ── */}
          <Panel x={448} y={82} w={152} h={96} ink={ink.answer} p={p} />
          <text x={524} y={140} fontFamily={SANS} fontSize="30" fontWeight="700" fill={ink.answer} textAnchor="middle">7.4%</text>
          <circle cx={586} cy={96} r="5" fill={ink.answer} />
          {/* What it carries: notebook, data, environment. */}
          <line x1={470} y1={178} x2={470} y2={318} stroke={ink.answer} strokeOpacity="0.45" strokeWidth="1.4" />
          {[
            { y: 196, label: 'NOTEBOOK', c: ink.second },
            { y: 244, label: 'DATA', c: ink.third },
            { y: 292, label: 'ENV', c: ink.fourth },
          ].map((l) => (
            <g key={l.label}>
              <circle cx={470} cy={l.y + 13} r="4" fill={l.c} />
              <Panel x={486} y={l.y} w={114} h={26} ink={l.c} p={p} strokeOpacity={0.7} rx={6} />
              <Label x={498} y={l.y + 16.5} ink={l.c} anchor="start" size={8.5}>{l.label}</Label>
            </g>
          ))}
          {/* A fork, and the same result reproduced. */}
          {(() => {
            const d = 'M600 130 C650 130 650 214 690 214';
            return (
              <g>
                <path d={d} fill="none" stroke={ink.answer} strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="5 4" className={motion.march} />
                <circle className={motion.travel} r="3.4" fill={ink.answer} style={{ offsetPath: `path('${d}')` }} />
                <Label x={656} y={160} ink={ink.answer}>FORK</Label>
              </g>
            );
          })()}
          <Panel x={690} y={180} w={80} h={70} ink={ink.answer} p={p} />
          <text x={730} y={222} fontFamily={SANS} fontSize="18" fontWeight="700" fill={ink.answer} textAnchor="middle">7.4%</text>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={700 + i * 22} y={260} width={16} height={6} rx="3" fill={[ink.second, ink.third, ink.fourth][i]} opacity="0.75" />
          ))}
        </g>
      )}
    </PainFrame>
  );
}

export default SvgPainLibrary;
