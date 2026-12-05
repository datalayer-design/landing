/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 4, Answers nobody can act on, answered by Agentic UI.
 *
 * The pain: a chat bubble full of paragraphs, a wall of text to copy out by
 * hand. The answer: the agent's answer as an interface, a chart to explore,
 * a table to filter with its row picked out, and a button to approve.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Bars, Check, Label, PainFrame, Panel } from './PainFrame';

const CHART = [34, 52, 28, 64, 46, 72];

export function SvgPainAgenticUi({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={4}
      feature="Agentic UI"
      palette={palette}
      title="Answers nobody can act on"
      desc="On the left, a chatbot answers with a wall of paragraphs. On the right, the agent answers with an interface: a chart to explore, a table to filter and a button to approve."
    >
      {({ p, ink, motion }) => {
        const inks = [ink.answer, ink.second, ink.third, ink.fourth];
        return (
          <g>
            {/* ── The pain: a wall of text ── */}
            <Panel x={64} y={76} w={280} h={222} ink={ink.muted} p={p} rx={14} />
            <path d="M92 298 l-8 22 l28 -22" fill={p.bgPanel} stroke={ink.muted} strokeOpacity="0.55" strokeWidth="1.2" strokeLinejoin="round" />
            <rect x={88} y={296} width={26} height={4} fill={p.bgPanel} />
            <Bars x={86} y={98} widths={[236, 222, 230, 190]} ink={ink.muted} gap={11} opacity={0.5} />
            <Bars x={86} y={152} widths={[228, 236, 214, 232, 120]} ink={ink.muted} gap={11} opacity={0.5} />
            <Bars x={86} y={217} widths={[232, 206, 236, 226, 160]} ink={ink.muted} gap={11} opacity={0.5} />
            {/* The one figure that mattered, lost in the middle of it. */}
            <rect x={196} y={174} width={40} height={4} rx="2" fill={ink.pain} />
            <Agent x={70} y={338} r={14} ink={ink.muted} p={p} dim />

            {/* ── The answer: an interface ── */}
            <Panel x={440} y={76} w={326} h={250} ink={ink.answer} p={p} />
            <path d="M440 84 a8 8 0 0 1 8 -8 h310 a8 8 0 0 1 8 8 v12 h-326 Z" fill={p.bgAlt} />
            {[ink.answer, ink.second, ink.third].map((c, i) => (
              <circle key={i} cx={452 + i * 10} cy={86} r="2.6" fill={c} opacity="0.8" />
            ))}

            {/* A chart to explore. */}
            <line x1={458} y1={210} x2={598} y2={210} stroke={p.textMuted} strokeOpacity="0.5" strokeWidth="1" />
            {CHART.map((h, i) => (
              <rect key={i} x={464 + i * 22} y={210 - h * 1.4} width="14" height={h * 1.4} rx="2" fill={inks[i % 4]} opacity={i === 5 ? 0.95 : 0.6} />
            ))}
            <path d="M471 184 L493 160 L515 190 L537 142 L559 168 L581 126" fill="none" stroke={ink.answer} strokeWidth="1.6" strokeLinejoin="round" opacity="0.9" />
            <circle cx={581} cy={126} r="4" fill={p.bgPanel} stroke={ink.answer} strokeWidth="1.6" />

            {/* A table to filter, its row picked out. */}
            <rect x={616} y={112} width={134} height={16} rx="3" fill={p.bgAlt} />
            <path d="M624 116 h8 l-3 4 v4 l-2 -1 v-3 Z" fill={ink.second} opacity="0.85" />
            {[0, 1, 2, 3, 4].map((r) => {
              const y = 136 + r * 16;
              const picked = r === 2;
              return (
                <g key={r}>
                  {picked ? <rect className={motion.breathe} x={612} y={y - 3} width={142} height={14} rx="3" fill={ink.second} fillOpacity="0.18" stroke={ink.second} strokeOpacity="0.7" strokeWidth="1" /> : null}
                  <rect x={622} y={y + 2} width={44} height={4} rx="2" fill={picked ? ink.second : p.textMuted} opacity={picked ? 0.95 : 0.45} />
                  <rect x={676} y={y + 2} width={28} height={4} rx="2" fill={picked ? ink.second : p.textMuted} opacity={picked ? 0.95 : 0.45} />
                  <rect x={716} y={y + 2} width={26} height={4} rx="2" fill={picked ? ink.second : p.textMuted} opacity={picked ? 0.95 : 0.45} />
                </g>
              );
            })}

            {/* A form to approve. */}
            <line x1={456} y1={238} x2={750} y2={238} stroke={p.textMuted} strokeOpacity="0.25" strokeWidth="1" />
            <rect x={458} y={260} width={170} height={32} rx="6" fill={p.bg} stroke={p.textMuted} strokeOpacity="0.45" strokeWidth="1" />
            <rect x={470} y={274} width={84} height={4} rx="2" fill={p.textMuted} opacity="0.55" />
            <rect x={556} y={268} width={1.6} height={16} fill={ink.answer} className={motion.breathe} />
            <rect x={642} y={260} width={108} height={32} rx="6" fill={ink.answer} fillOpacity="0.2" stroke={ink.answer} strokeWidth="1.4" />
            <Check x={662} y={276} s={5} ink={ink.answer} />
            <Label x={706} y={279.5} ink={ink.answer} size={9}>APPROVE</Label>

            <Agent x={440} y={330} r={16} ink={ink.answer} p={p} />
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgPainAgenticUi;
