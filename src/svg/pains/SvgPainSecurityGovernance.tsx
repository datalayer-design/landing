/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 11, Rules nobody enforces, answered by Security & Governance.
 *
 * The pain: the policy is a document set aside, and the agent sends message
 * after message past it. The answer: the rules written into a firewall
 * between the agent and the world, deciding every call: one goes through,
 * one waits to be asked, one is refused.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Bars, Check, Cross, Label, PainFrame } from './PainFrame';

/** An envelope. */
function Envelope({ x, y, ink, p, opacity = 1 }: { x: number; y: number; ink: string; p: { bgPanel: string }; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <rect x={x - 11} y={y - 7.5} width="22" height="15" rx="2" fill={p.bgPanel} stroke={ink} strokeWidth="1.3" />
      <path d={`M${x - 11} ${y - 6.5} L${x} ${y + 1} L${x + 11} ${y - 6.5}`} fill="none" stroke={ink} strokeWidth="1.3" strokeLinejoin="round" />
    </g>
  );
}

const WALL_X = 600;

export function SvgPainSecurityGovernance({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={11}
      feature="Security & Governance"
      palette={palette}
      title="Rules nobody enforces"
      desc="On the left, the policy sits in a document while the agent sends message after message past it. On the right, the rules are written into a firewall between the agent and the world, which lets one call through, holds one to ask first and refuses one."
    >
      {({ p, ink, motion }) => {
        const askInk = ink.ask;
        const calls = [
          { y: 128, end: 752, c: ink.answer, verdict: 'ALLOW' },
          { y: 208, end: WALL_X - 14, c: askInk, verdict: 'ASK' },
          { y: 288, end: WALL_X - 14, c: ink.pain, verdict: 'DENY' },
        ];
        return (
          <g>
            {/* ── The pain: the policy, in a drawer ── */}
            <g opacity="0.75">
              <path d="M62 82 h70 l18 18 v104 h-88 Z" fill={p.bgPanel} stroke={ink.muted} strokeWidth="1.3" strokeLinejoin="round" />
              <path d="M132 82 v18 h18" fill="none" stroke={ink.muted} strokeWidth="1.3" strokeLinejoin="round" />
              <Bars x={74} y={116} widths={[58, 64, 48, 62, 40, 56, 30]} ink={ink.muted} gap={11} opacity={0.5} />
            </g>
            <Label x={106} y={224} ink={p.textMuted}>POLICY</Label>
            <Agent x={110} y={296} r={22} ink={ink.muted} p={p} dim />
            {/* Messages out, past the policy, unchecked. */}
            {[
              [176, 300, 1], [214, 270, 0.95], [244, 312, 0.9], [276, 250, 0.85], [300, 292, 0.8],
              [322, 226, 0.75], [340, 326, 0.7], [352, 268, 0.65],
            ].map(([x, y, o], i) => (
              <Envelope key={i} x={x} y={y} ink={ink.pain} p={p} opacity={o} />
            ))}
            <path d="M138 296 C200 296 260 260 352 230" fill="none" stroke={ink.pain} strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 4" />

            {/* ── The answer: the rules, enforced at the call ── */}
            {/* The firewall: the rules, as bricks. */}
            {Array.from({ length: 11 }, (_, r) => {
              const y = 84 + r * 22;
              const bricks: [number, number][] = r % 2 ? [[0, 7], [9, 14], [25, 7]] : [[0, 15], [17, 15]];
              return (
                <g key={r}>
                  {bricks.map(([dx, w]) => (
                    <rect
                      key={dx} x={WALL_X - 16 + dx} y={y} width={w} height="18" rx="2"
                      fill={ink.answer} fillOpacity={0.14 + (r % 3) * 0.05} stroke={ink.answer} strokeOpacity="0.55" strokeWidth="1"
                    />
                  ))}
                </g>
              );
            })}
            {/* The rules it holds, written once. */}
            <g transform={`translate(${WALL_X - 15} 46)`}>
              <path d="M0 0 h22 l8 8 v20 h-30 Z" fill={p.bgPanel} stroke={ink.answer} strokeWidth="1.3" strokeLinejoin="round" />
              <Bars x={5} y={11} widths={[18, 14, 18]} ink={ink.answer} gap={5} h={2.4} opacity={0.8} />
            </g>

            <Agent x={472} y={208} r={26} ink={ink.answer} p={p} />
            {calls.map((c, i) => {
              const d = `M498 208 C530 208 540 ${c.y} 570 ${c.y} L${c.end} ${c.y}`;
              return (
                <g key={c.verdict}>
                  <path d={d} fill="none" stroke={c.c} strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="5 4" className={i === 0 ? motion.march : undefined} />
                  {i === 0 ? (
                    <g>
                      <circle className={motion.travel} r="3.4" fill={c.c} style={{ offsetPath: `path('${d}')` }} />
                      <circle cx={700} cy={c.y} r="12" fill={p.bgPanel} stroke={c.c} strokeWidth="1.6" />
                      <Check x={700} y={c.y} s={5} ink={c.c} />
                    </g>
                  ) : i === 1 ? (
                    <g className={motion.breathe}>
                      <rect x={WALL_X - 24 - 9} y={c.y - 9} width="18" height="18" fill={p.bgPanel} stroke={c.c} strokeWidth="1.6" transform={`rotate(45 ${WALL_X - 24} ${c.y})`} />
                      <circle cx={WALL_X - 24} cy={c.y} r="2.6" fill={c.c} />
                    </g>
                  ) : (
                    <g>
                      <circle cx={WALL_X - 24} cy={c.y} r="11" fill={p.bgPanel} stroke={c.c} strokeWidth="1.6" />
                      <Cross x={WALL_X - 24} y={c.y} s={4} ink={c.c} />
                    </g>
                  )}
                  <Label x={650} y={c.y + (i === 0 ? -18 : 4)} ink={c.c} anchor="start">{c.verdict}</Label>
                </g>
              );
            })}
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgPainSecurityGovernance;
