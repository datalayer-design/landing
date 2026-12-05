/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 10, Agents that cannot work together, answered by Open Protocols.
 *
 * The pain: three teams' agents, each walled in its own vendor, the links
 * between them broken. The answer: the same three on one open line, MCP,
 * A2A and the Personal Agent Protocol, the work passing between them.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Chip, Cross, PainFrame, Panel } from './PainFrame';

const BUS_Y = 272;

export function SvgPainProtocols({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={10}
      feature="Open Protocols"
      palette={palette}
      title="Agents that cannot work together"
      desc="On the left, three teams' agents, each walled in its own vendor's platform, unable to reach each other. On the right, the same agents on open protocols, MCP, A2A and Poppy, handing work to each other."
    >
      {({ p, ink, motion }) => {
        const inks = [ink.answer, ink.second, ink.third];
        const bus = `M452 ${BUS_Y} H748`;
        return (
          <g>
            {/* ── The pain: each in its own walls ── */}
            {[0, 1, 2].map((i) => {
              const x = 52 + i * 106;
              return (
                <g key={i}>
                  <Panel x={x} y={96} w={92} h={196} ink={ink.muted} p={p} fill={ink.muted} />
                  <rect x={x} y={96} width={92} height={196} rx="8" fill={p.bg} opacity={p.isLight ? 0.82 : 0.78} />
                  <rect x={x + 10} y={108} width={36} height="5" rx="2.5" fill={ink.muted} opacity="0.5" />
                  {/* Each speaks its own dialect: its own shape. */}
                  {i === 0 ? <rect x={x + 30} y={160} width={32} height={32} rx="6" fill={p.bgPanel} stroke={ink.muted} strokeWidth="1.4" strokeDasharray="4 3" /> : null}
                  {i === 1 ? <Agent x={x + 46} y={176} r={18} ink={ink.muted} p={p} dim /> : null}
                  {i === 2 ? <path d={`M${x + 46} 156 l20 36 h-40 Z`} fill={p.bgPanel} stroke={ink.muted} strokeWidth="1.4" strokeDasharray="4 3" strokeLinejoin="round" /> : null}
                  <Bars3 x={x + 18} y={234} ink={ink.muted} />
                </g>
              );
            })}
            {[144, 250].map((x) => (
              <g key={x}>
                <line x1={x - 22} y1={176} x2={x - 8} y2={176} stroke={ink.muted} strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="3 3" />
                <line x1={x + 22} y1={176} x2={x + 8} y2={176} stroke={ink.muted} strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="3 3" />
                <circle cx={x + 3} cy={176} r="9" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.4" />
                <Cross x={x + 3} y={176} s={3.5} ink={ink.pain} />
              </g>
            ))}

            {/* ── The answer: one open line between them ── */}
            <line x1={452} y1={BUS_Y} x2={748} y2={BUS_Y} stroke={ink.answer} strokeOpacity="0.25" strokeWidth="8" strokeLinecap="round" />
            <path d={bus} stroke={ink.answer} strokeWidth="2" strokeDasharray="6 6" className={motion.march} />
            {[480, 600, 720].map((x, i) => (
              <g key={x}>
                <line x1={x} y1={176} x2={x} y2={BUS_Y} stroke={inks[i]} strokeOpacity="0.6" strokeWidth="1.6" />
                <circle cx={x} cy={BUS_Y} r="5" fill={p.bgPanel} stroke={inks[i]} strokeWidth="1.8" />
                <Agent x={x} y={150} r={24} ink={inks[i]} p={p} />
              </g>
            ))}
            {[0, -1.6, -3.2].map((d) => (
              <circle key={d} className={motion.travel} r="3.4" fill={ink.answer} style={{ offsetPath: `path('${bus}')`, animationDelay: `${d}s` }} />
            ))}
            <Chip x={474} y={296} w={68} label="MCP" ink={ink.answer} p={p} filled />
            <Chip x={566} y={296} w={68} label="A2A" ink={ink.second} p={p} filled />
            <Chip x={658} y={296} w={80} label="POPPY" ink={ink.third} p={p} filled />
          </g>
        );
      }}
    </PainFrame>
  );
}

/** Three short lines: what lives inside one vendor. */
function Bars3({ x, y, ink }: { x: number; y: number; ink: string }) {
  return (
    <g fill={ink} opacity="0.4">
      <rect x={x} y={y} width={56} height={4} rx="2" />
      <rect x={x} y={y + 11} width={44} height={4} rx="2" />
      <rect x={x} y={y + 22} width={50} height={4} rx="2" />
    </g>
  );
}

export default SvgPainProtocols;
