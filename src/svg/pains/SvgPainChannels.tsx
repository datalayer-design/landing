/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 3, One more bot for every channel, answered by Channels.
 *
 * The pain: four bots, each its own shape, each tied to one channel, none
 * the same as the others, one of them out of date. The answer: one agent in
 * the middle, the same one reaching the chat, the team channel, the phone
 * and the editor.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, PainFrame, Panel, wash } from './PainFrame';

type Channel = 'chat' | 'team' | 'phone' | 'editor';

/** A channel, drawn small: a chat bubble, a hash, a phone, an editor. */
function ChannelGlyph({ kind, x, y, ink }: { kind: Channel; x: number; y: number; ink: string }) {
  const common = { fill: 'none', stroke: ink, strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (kind === 'chat') {
    return <path d={`M${x - 10} ${y - 8} h20 a3 3 0 0 1 3 3 v9 a3 3 0 0 1 -3 3 h-11 l-6 5 v-5 h-3 a3 3 0 0 1 -3 -3 v-9 a3 3 0 0 1 3 -3 Z`} {...common} />;
  }
  if (kind === 'team') {
    return <path d={`M${x - 4} ${y - 10} l-3 20 M${x + 5} ${y - 10} l-3 20 M${x - 10} ${y - 4} h20 M${x - 11} ${y + 4} h20`} {...common} />;
  }
  if (kind === 'phone') {
    return (
      <g>
        <rect x={x - 7} y={y - 12} width="14" height="24" rx="3" {...common} />
        <line x1={x - 2} y1={y + 8} x2={x + 2} y2={y + 8} {...common} />
      </g>
    );
  }
  return <path d={`M${x - 5} ${y - 7} l-7 7 l7 7 M${x + 5} ${y - 7} l7 7 l-7 7 M${x + 2} ${y - 10} l-4 20`} {...common} />;
}

/* The four bots of the pain, each a shape of its own. */
const BOTS: { x: number; y: number; kind: Channel; shape: 'circle' | 'square' | 'triangle' | 'hexagon' }[] = [
  { x: 98, y: 120, kind: 'chat', shape: 'square' },
  { x: 262, y: 108, kind: 'team', shape: 'circle' },
  { x: 108, y: 278, kind: 'phone', shape: 'triangle' },
  { x: 270, y: 262, kind: 'editor', shape: 'hexagon' },
];

const hexagon = (x: number, y: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${i === 0 ? 'M' : 'L'}${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ') + ' Z';

/* The answer's channels, round the one agent. */
const AGENT = { x: 604, y: 204 };
const CHANNELS: { x: number; y: number; kind: Channel }[] = [
  { x: 484, y: 110, kind: 'chat' },
  { x: 724, y: 110, kind: 'team' },
  { x: 484, y: 298, kind: 'phone' },
  { x: 724, y: 298, kind: 'editor' },
];

export function SvgPainChannels({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={3}
      feature="Channels"
      palette={palette}
      title="One more bot for every channel"
      desc="On the left, four separate bots, each built for one channel and none of them alike, one out of date. On the right, one agent, built once, reaching the chat, the team channel, the phone and the editor."
    >
      {({ p, ink, motion }) => {
        const inks = [ink.answer, ink.second, ink.third, ink.fourth];
        return (
          <g>
            {/* ── The pain: a bot per channel ── */}
            {BOTS.map((b, i) => {
              const stale = i === 2;
              const c = stale ? ink.pain : ink.muted;
              const body =
                b.shape === 'circle' ? <circle cx={b.x} cy={b.y} r="20" /> :
                b.shape === 'square' ? <rect x={b.x - 19} y={b.y - 19} width="38" height="38" rx="5" /> :
                b.shape === 'triangle' ? <path d={`M${b.x} ${b.y - 23} L${b.x + 23} ${b.y + 17} L${b.x - 23} ${b.y + 17} Z`} strokeLinejoin="round" /> :
                <path d={hexagon(b.x, b.y, 22)} />;
              return (
                <g key={i}>
                  <g fill={p.bgPanel} stroke={c} strokeOpacity={stale ? 0.9 : 0.6} strokeWidth="1.4" strokeDasharray="4 3">
                    {body}
                  </g>
                  {/* Two eyes: a bot. */}
                  <circle cx={b.x - 6} cy={b.y + (b.shape === 'triangle' ? 4 : 0)} r="2.2" fill={c} opacity="0.75" />
                  <circle cx={b.x + 6} cy={b.y + (b.shape === 'triangle' ? 4 : 0)} r="2.2" fill={c} opacity="0.75" />
                  <line x1={b.x + 26} y1={b.y} x2={b.x + 40} y2={b.y} stroke={ink.muted} strokeOpacity="0.45" strokeWidth="1.2" />
                  <Panel x={b.x + 40} y={b.y - 18} w={36} h={36} ink={ink.muted} p={p} strokeOpacity={0.4} />
                  <ChannelGlyph kind={b.kind} x={b.x + 58} y={b.y} ink={ink.muted} />
                  {stale ? (
                    <g>
                      <circle cx={b.x + 20} cy={b.y - 22} r="8" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.4" />
                      <path d={`M${b.x + 20} ${b.y - 26} v4 l3 2`} fill="none" stroke={ink.pain} strokeWidth="1.4" strokeLinecap="round" />
                    </g>
                  ) : null}
                </g>
              );
            })}

            {/* ── The answer: one agent, every channel ── */}
            {CHANNELS.map((c, i) => {
              const d = `M${AGENT.x} ${AGENT.y} L${c.x} ${c.y}`;
              return (
                <g key={c.kind}>
                  <path d={d} stroke={inks[i]} strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="5 4" className={motion.march} />
                  <circle className={motion.travel} r="3.2" fill={inks[i]} style={{ offsetPath: `path('${d}')`, animationDelay: `${i * -1.2}s` }} />
                </g>
              );
            })}
            {CHANNELS.map((c, i) => (
              <g key={`glyph-${c.kind}`}>
                <circle cx={c.x} cy={c.y} r="34" fill={inks[i]} opacity={wash(p, 0.08)} />
                <Panel x={c.x - 24} y={c.y - 24} w={48} h={48} ink={inks[i]} p={p} strokeOpacity={0.75} rx={10} />
                <ChannelGlyph kind={c.kind} x={c.x} y={c.y} ink={inks[i]} />
              </g>
            ))}
            <Agent x={AGENT.x} y={AGENT.y} r={34} ink={ink.answer} p={p} />
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgPainChannels;
