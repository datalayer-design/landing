/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 7, Nowhere safe to run code, answered by Sandboxes & Codemode.
 *
 * The pain: the agent's code with nowhere to go, turned away from the
 * laptop that closes and from the servers security keeps shut. The answer:
 * an isolated sandbox beside the data, the code running in it, the session
 * kept, on the provider chosen.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Bars, Cross, Label, MONO, PainFrame, Panel, wash } from './PainFrame';

/** A database: a cylinder. */
function Cylinder({ x, y, w, h, ink, fill }: { x: number; y: number; w: number; h: number; ink: string; fill: string }) {
  const ry = w * 0.2;
  return (
    <g stroke={ink} strokeWidth="1.6">
      <path d={`M${x} ${y} v${h} a${w / 2} ${ry} 0 0 0 ${w} 0 v${-h}`} fill={fill} />
      <ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={ry} fill={fill} />
      <path d={`M${x} ${y + h / 2} a${w / 2} ${ry} 0 0 0 ${w} 0`} fill="none" strokeOpacity="0.5" />
    </g>
  );
}

export function SvgPainSandboxes({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={7}
      feature="Sandboxes & Codemode"
      palette={palette}
      title="Nowhere safe to run code"
      desc="On the left, the agent's code has nowhere to run: not on a laptop that closes, not on servers security keeps shut. On the right, the code runs in an isolated sandbox beside the data, and the session is kept."
    >
      {({ p, ink, motion }) => (
        <g>
          {/* ── The pain: code with nowhere to go ── */}
          <Agent x={84} y={110} r={18} ink={ink.muted} p={p} dim />
          <Panel x={116} y={88} w={86} h={44} ink={ink.muted} p={p} />
          <text x={159} y={116} fontFamily={MONO} fontSize="15" fontWeight="700" fill={ink.muted} textAnchor="middle">{'</>'}</text>
          {/* To the laptop: it closes. */}
          <path d="M150 134 C140 180 112 200 104 236" fill="none" stroke={ink.muted} strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 4" />
          <g stroke={ink.muted} strokeOpacity="0.7" strokeWidth="1.4" fill={p.bgPanel}>
            <path d="M64 296 l10 -14 h68 l10 14 Z" strokeLinejoin="round" />
            <path d="M74 282 l12 -30 h50 l-12 30" fill="none" strokeOpacity="0.45" strokeDasharray="3 3" />
          </g>
          <circle cx={108} cy={252} r="11" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.4" />
          <Cross x={108} y={252} s={4} ink={ink.pain} />
          {/* To the servers: shut. */}
          <path d="M176 134 C200 180 256 186 270 214" fill="none" stroke={ink.muted} strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 4" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={240} y={226 + i * 26} width={92} height={22} rx="4" fill={p.bgPanel} stroke={ink.muted} strokeOpacity="0.6" strokeWidth="1.2" />
              <circle cx={252} cy={237 + i * 26} r="2.4" fill={ink.muted} opacity="0.6" />
              <rect x={264} y={235 + i * 26} width={40} height={4} rx="2" fill={ink.muted} opacity="0.4" />
            </g>
          ))}
          <g transform="translate(332 222)">
            <rect x={-12} y={-4} width="24" height="20" rx="3" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.6" />
            <path d="M-7 -4 v-5 a7 7 0 0 1 14 0 v5" fill="none" stroke={ink.pain} strokeWidth="1.6" />
            <circle cx={0} cy={6} r="2.2" fill={ink.pain} />
          </g>

          {/* ── The answer: a sandbox, beside the data ── */}
          <rect x={446} y={92} width={210} height={216} rx="16" fill="none" stroke={ink.answer} strokeOpacity="0.7" strokeWidth="1.6" strokeDasharray="6 5" className={motion.march} />
          <rect x={446} y={92} width={210} height={216} rx="16" fill={ink.answer} fillOpacity={wash(p, 0.05)} />
          <Label x={462} y={84} ink={ink.answer} anchor="start" size={8.5}>ISOLATED</Label>
          <Panel x={466} y={112} w={170} h={136} ink={ink.answer} p={p} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <text x={478} y={136 + i * 26} fontFamily={MONO} fontSize="9" fill={i === 3 ? ink.answer : p.textMuted}>{i === 3 ? '▸' : `[${i + 1}]`}</text>
              {i < 3 ? <Bars x={502} y={130 + i * 26} widths={[[96, 72, 112][i]]} ink={[ink.second, ink.third, ink.fourth][i]} h={5} opacity={0.75} /> : null}
            </g>
          ))}
          <rect x={496} y={208} width={2} height={14} fill={ink.answer} className={motion.breathe} />
          <Agent x={512} y={276} r={16} ink={ink.answer} p={p} />
          {/* The session, kept. */}
          <path d="M560 276 c0 -10 14 -10 20 0 c6 10 20 10 20 0 c0 -10 -14 -10 -20 0 c-6 10 -20 10 -20 0 Z" fill="none" stroke={ink.second} strokeWidth="1.6" />

          {/* The data, right beside it. */}
          <line x1={656} y1={200} x2={686} y2={200} stroke={ink.second} strokeOpacity="0.7" strokeWidth="1.6" />
          <circle className={motion.travel} r="3" fill={ink.second} style={{ offsetPath: "path('M686 200 L640 200')" }} />
          <Cylinder x={688} y={166} w={64} h={70} ink={ink.second} fill={p.bgPanel} />
          <Label x={720} y={274} ink={ink.second}>DATA</Label>
        </g>
      )}
    </PainFrame>
  );
}

export default SvgPainSandboxes;
