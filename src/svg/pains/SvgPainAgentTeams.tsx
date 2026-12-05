/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 2, The work stops when the chat does, answered by Agent Teams.
 *
 * The pain: a week laid out as a line, a chat answering on Monday, and the
 * work stopping there; the rest of the week is carried by hand. The answer:
 * a team of agents on the day's round, turning with the clock, handing the
 * work on, and asking before what matters.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Bars, Label, PainFrame, Panel } from './PainFrame';

const DAYS = ['M', 'T', 'W', 'T', 'F'];

/* The round of the answer. */
const RING = { x: 604, y: 206, r: 104 };

const onRing = (deg: number, r = RING.r): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [Math.round((RING.x + r * Math.cos(a)) * 10) / 10, Math.round((RING.y + r * Math.sin(a)) * 10) / 10];
};

export function SvgPainAgentTeams({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={2}
      feature="Agent Teams"
      palette={palette}
      title="The work stops when the chat does"
      desc="On the left, a chat answers on Monday and the work stops there, the rest of the week left to be carried by hand. On the right, a team of always-on agents keeps the work going round the clock, handing it on and asking before what matters."
    >
      {({ p, ink, motion }) => {
        const [askX, askY] = onRing(40);
        return (
          <g>
            {/* ── The pain: the chat answers, and the week stops ── */}
            <Panel x={56} y={96} w={150} h={74} ink={ink.muted} p={p} rx={12} />
            <path d="M84 170 l-6 16 l20 -16" fill={p.bgPanel} stroke={ink.muted} strokeOpacity="0.55" strokeWidth="1.2" strokeLinejoin="round" />
            <rect x={80} y={168} width={20} height={4} fill={p.bgPanel} />
            <Bars x={72} y={114} widths={[110, 92, 118, 64]} ink={ink.muted} gap={11} />
            <Agent x={232} y={110} r={14} ink={ink.muted} p={p} dim />

            <line x1={60} y1={244} x2={360} y2={244} stroke={ink.muted} strokeOpacity="0.35" strokeWidth="1.2" />
            {DAYS.map((d, i) => {
              const x = 84 + i * 66;
              return (
                <g key={i}>
                  <line x1={x} y1={238} x2={x} y2={250} stroke={ink.muted} strokeOpacity="0.6" strokeWidth="1.2" />
                  <Label x={x} y={270} ink={p.textMuted}>{d}</Label>
                </g>
              );
            })}
            {/* The work, done on Monday, then stopped. */}
            <line x1={84} y1={244} x2={128} y2={244} stroke={ink.pain} strokeWidth="2.4" strokeLinecap="round" />
            <rect x={130} y={236} width={16} height={16} rx="3" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.6" />
            <rect x={135} y={241} width={6} height={6} rx="1" fill={ink.pain} />
            <line x1={152} y1={244} x2={348} y2={244} stroke={ink.muted} strokeOpacity="0.5" strokeWidth="1.6" strokeDasharray="2 6" strokeLinecap="round" />
            {/* Carried by hand: a person, with a box, the rest of the week. */}
            {[216, 282, 348].map((x) => (
              <g key={x} opacity="0.55">
                <circle cx={x} cy={302} r="5" fill="none" stroke={ink.muted} strokeWidth="1.2" />
                <path d={`M${x - 9} 326 q9 -16 18 0`} fill="none" stroke={ink.muted} strokeWidth="1.2" />
                <rect x={x + 6} y={308} width={11} height={9} rx="1.5" fill="none" stroke={ink.pain} strokeOpacity="0.8" strokeWidth="1.2" />
              </g>
            ))}

            {/* ── The answer: the team, round the clock ── */}
            <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke={ink.answer} strokeOpacity="0.3" strokeWidth="1.2" />
            <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke={ink.answer} strokeOpacity="0.55" strokeWidth="2" strokeDasharray="6 10" className={motion.march} />
            {/* Day and night, on the round. */}
            {(() => {
              const [sx, sy] = onRing(-90, RING.r + 22);
              const [nx, ny] = onRing(-90 + 180, RING.r + 22);
              return (
                <g>
                  <circle cx={sx} cy={sy} r="6" fill={ink.ask} opacity="0.85" />
                  {Array.from({ length: 8 }, (_, i) => {
                    const a = (i * Math.PI) / 4;
                    return (
                      <line
                        key={i}
                        x1={sx + 9 * Math.cos(a)} y1={sy + 9 * Math.sin(a)}
                        x2={sx + 12 * Math.cos(a)} y2={sy + 12 * Math.sin(a)}
                        stroke={ink.ask} strokeWidth="1.2" strokeLinecap="round" opacity="0.8"
                      />
                    );
                  })}
                  <path d={`M${nx + 2} ${ny - 7} a7 7 0 1 0 5 12 a6 6 0 0 1 -5 -12 Z`} fill={ink.fourth} opacity="0.8" />
                </g>
              );
            })()}
            {/* The clock at the heart of the round. */}
            <circle cx={RING.x} cy={RING.y} r="30" fill={p.bgPanel} stroke={ink.answer} strokeOpacity="0.7" strokeWidth="1.4" />
            {Array.from({ length: 12 }, (_, i) => {
              const [x1, y1] = onRing(i * 30, 25);
              const [x2, y2] = onRing(i * 30, 28);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink.answer} strokeOpacity="0.5" strokeWidth="1" />;
            })}
            <line x1={RING.x} y1={RING.y} x2={RING.x} y2={RING.y - 18} stroke={ink.answer} strokeWidth="2" strokeLinecap="round" />
            <line
              className={motion.spin}
              style={{ transformOrigin: `${RING.x}px ${RING.y}px` }}
              x1={RING.x} y1={RING.y} x2={RING.x + 13} y2={RING.y + 8}
              stroke={ink.second} strokeWidth="2" strokeLinecap="round"
            />
            <circle cx={RING.x} cy={RING.y} r="2.6" fill={ink.answer} />

            {/* Asks first, before what matters. */}
            <rect
              x={askX - 9} y={askY - 9} width="18" height="18" fill={p.bgPanel}
              stroke={ink.ask} strokeWidth="1.6" transform={`rotate(45 ${askX} ${askY})`}
            />
            <circle cx={askX} cy={askY} r="2.6" fill={ink.ask} />
            <Label x={askX + 14} y={askY + 30} anchor="start" ink={ink.ask}>ASK FIRST</Label>

            {/* The team, going round, handing the work on. */}
            <g className={motion.spin} style={{ transformOrigin: `${RING.x}px ${RING.y}px` }}>
              {[
                { deg: 0, c: ink.answer },
                { deg: 120, c: ink.third },
                { deg: 240, c: ink.second },
              ].map((a) => {
                const [x, y] = onRing(a.deg);
                return <Agent key={a.deg} x={x} y={y} r={17} ink={a.c} p={p} />;
              })}
            </g>
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgPainAgentTeams;
