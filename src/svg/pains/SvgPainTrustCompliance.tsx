/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 12, Blocked by security, answered by Trust & Compliance.
 *
 * The pain: the agent kept outside, a locked wall between it and the
 * company's data. The answer: the agent let in with an identity of its own,
 * scoped to the one object it may reach, its action approved, and every run
 * written to an audit log.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Check, Label, PainFrame, Panel, wash } from './PainFrame';

/** A database: a cylinder. */
function Cylinder({ x, y, w, h, ink, fill, dashed = false }: { x: number; y: number; w: number; h: number; ink: string; fill: string; dashed?: boolean }) {
  const ry = w * 0.2;
  return (
    <g stroke={ink} strokeWidth="1.6" strokeDasharray={dashed ? '4 3' : undefined}>
      <path d={`M${x} ${y} v${h} a${w / 2} ${ry} 0 0 0 ${w} 0 v${-h}`} fill={fill} />
      <ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={ry} fill={fill} />
    </g>
  );
}

/** A padlock, closed. */
function Padlock({ x, y, ink, fill, s = 1 }: { x: number; y: number; ink: string; fill: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-9 -2 v-8 a9 9 0 0 1 18 0 v8" fill="none" stroke={ink} strokeWidth="2" />
      <rect x={-14} y={-2} width="28" height="22" rx="4" fill={fill} stroke={ink} strokeWidth="2" />
      <circle cx={0} cy={7} r="2.6" fill={ink} />
      <rect x={-1} y={8} width="2" height="6" fill={ink} />
    </g>
  );
}

export function SvgPainTrustCompliance({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={12}
      feature="Trust & Compliance"
      palette={palette}
      title="Blocked by security"
      desc="On the left, the agent is kept outside a locked wall, away from the company's data. On the right, the agent is let in with its own identity, scoped to the one object it may reach, its action approved, and every run written to an audit log."
    >
      {({ p, ink, motion }) => {
        const approveInk = ink.ask;
        const reach = 'M532 176 C580 176 596 138 630 138 L702 138';
        return (
          <g>
            {/* ── The pain: kept out ── */}
            <Agent x={92} y={208} r={26} ink={ink.muted} p={p} dim />
            <path d="M124 208 H186" stroke={ink.muted} strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 4" />
            {/* The wall. */}
            {Array.from({ length: 12 }, (_, r) => (
              <rect key={r} x={r % 2 ? 196 : 200} y={76 + r * 22} width={r % 2 ? 36 : 28} height="18" rx="2" fill={ink.muted} fillOpacity="0.16" stroke={ink.muted} strokeOpacity="0.5" strokeWidth="1" />
            ))}
            <Padlock x={214} y={204} ink={ink.pain} fill={p.bgPanel} s={1.15} />
            {/* The data, out of reach. */}
            <Cylinder x={268} y={150} w={76} h={90} ink={ink.muted} fill={p.bgPanel} dashed />
            {[0, 1, 2].map((i) => (
              <rect key={i} x={284} y={180 + i * 18} width={44} height={6} rx="3" fill={ink.muted} opacity="0.35" />
            ))}

            {/* ── The answer: let in, scoped, approved, audited ── */}
            <rect x={444} y={96} width={130} height={176} rx="14" fill={ink.answer} fillOpacity={wash(p, 0.05)} />
            <rect x={444} y={96} width={130} height={176} rx="14" fill="none" stroke={ink.answer} strokeOpacity="0.7" strokeWidth="1.6" strokeDasharray="6 5" className={motion.march} />
            <Label x={458} y={88} ink={ink.answer} anchor="start" size={8.5}>SCOPE</Label>
            <Agent x={506} y={176} r={26} ink={ink.answer} p={p} />
            {/* Its own identity: a badge. */}
            <g transform="translate(528 206)">
              <rect x={-10} y={-7} width="22" height="15" rx="3" fill={p.bgPanel} stroke={ink.second} strokeWidth="1.4" />
              <circle cx={-3} cy={0.5} r="2.6" fill={ink.second} />
              <rect x={2} y={-2} width="7" height="2" rx="1" fill={ink.second} />
              <rect x={2} y={2} width="5" height="2" rx="1" fill={ink.second} />
            </g>

            {/* The one object it may reach, approved on the way. */}
            <path d={reach} fill="none" stroke={ink.answer} strokeOpacity="0.65" strokeWidth="1.6" />
            <circle className={motion.travel} r="3.2" fill={ink.answer} style={{ offsetPath: `path('${reach}')` }} />
            <rect x={651} y={129} width="18" height="18" fill={p.bgPanel} stroke={approveInk} strokeWidth="1.6" transform="rotate(45 660 138)" />
            <Check x={660} y={138} s={4} ink={approveInk} width={1.6} />
            <Panel x={690} y={92} w={76} h={118} ink={ink.second} p={p} />
            {[0, 1, 2, 3].map((i) => (
              <rect
                key={i} x={702} y={104 + i * 25} width={52} height={17} rx="3"
                fill={i === 1 ? ink.answer : p.textMuted} fillOpacity={i === 1 ? 0.3 : 0.12}
                stroke={i === 1 ? ink.answer : 'none'} strokeWidth="1.4"
              />
            ))}

            {/* Every run, in the audit log. */}
            <Panel x={600} y={238} w={166} h={98} ink={ink.third} p={p} />
            <Label x={612} y={256} ink={ink.third} anchor="start" size={8.5}>AUDIT</Label>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <Check x={620} y={276 + i * 18} s={4} ink={ink.third} width={1.6} />
                <rect x={632} y={273 + i * 18} width={[96, 80, 110][i]} height={5} rx="2.5" fill={p.textMuted} opacity="0.5" />
              </g>
            ))}
            <path d="M506 272 V300 H600" fill="none" stroke={ink.third} strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 4" />
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgPainTrustCompliance;
