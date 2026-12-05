/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 1, An agent takes months to build, answered by the Studio.
 *
 * The pain: a year of months on a calendar, nine of them gone, and the agent
 * at the end of the road still only an outline. The answer: one spec, and
 * from it an agent at work, tested, priced and shipped.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Bars, Check, Chip, Label, PainFrame, Panel, SANS } from './PainFrame';

export function SvgPainStudio({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={1}
      feature="The Studio"
      palette={palette}
      title="An agent takes months to build"
      desc="On the left, months go by on a calendar while the agent is still an outline. On the right, the Studio turns one spec into an agent at work, tested, priced and shipped."
    >
      {({ p, ink, motion }) => (
        <g>
          {/* ── The pain: the months, and an agent still an outline ── */}
          <Panel x={52} y={78} w={196} h={150} ink={ink.muted} p={p} />
          <path d="M52 86 a8 8 0 0 1 8 -8 h180 a8 8 0 0 1 8 8 v12 h-196 Z" fill={p.bgAlt} />
          {[70, 228].map((x) => (
            <rect key={x} x={x - 2} y={70} width="4" height="16" rx="2" fill={ink.muted} opacity="0.6" />
          ))}
          {Array.from({ length: 12 }, (_, i) => {
            const cx = 64 + (i % 4) * 46;
            const cy = 108 + Math.floor(i / 4) * 38;
            const gone = i < 9;
            return (
              <g key={i}>
                <rect
                  x={cx} y={cy} width="36" height="28" rx="4"
                  fill={gone ? ink.muted : 'none'} fillOpacity={gone ? 0.16 : 0}
                  stroke={ink.muted} strokeOpacity="0.45" strokeWidth="1"
                />
                {gone ? (
                  <line x1={cx + 8} y1={cy + 22} x2={cx + 28} y2={cy + 6} stroke={ink.pain} strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" />
                ) : null}
              </g>
            );
          })}
          <Label x={150} y={250} ink={ink.pain}>MONTHS</Label>
          {/* The long road to an agent that is not there yet. */}
          <path
            d="M150 262 C150 300 90 290 96 320 C102 348 220 340 250 316 C276 296 270 282 294 282"
            fill="none" stroke={ink.muted} strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="3 5" strokeLinecap="round"
          />
          <Agent x={322} y={282} r={26} ink={ink.muted} p={p} dim />
          <text x={322} y={244} fontFamily={SANS} fontSize="20" fontWeight="700" fill={ink.pain} textAnchor="middle">?</text>

          {/* ── The answer: one spec, an agent at work ── */}
          <Panel x={444} y={92} w={132} h={168} ink={ink.answer} p={p} />
          <path d="M444 100 a8 8 0 0 1 8 -8 h116 a8 8 0 0 1 8 8 v12 h-132 Z" fill={p.bgAlt} />
          {[ink.answer, ink.second, ink.third].map((c, i) => (
            <circle key={i} cx={456 + i * 10} cy={102} r="2.6" fill={c} opacity="0.8" />
          ))}
          <Label x={566} y={105} ink={p.textMuted} anchor="end" size={8}>SPEC</Label>
          <Bars x={458} y={126} widths={[52, 70]} ink={ink.answer} gap={12} opacity={0.75} />
          <Bars x={472} y={150} widths={[64, 48, 80]} ink={ink.second} gap={12} opacity={0.75} />
          <Bars x={458} y={190} widths={[44]} ink={ink.answer} opacity={0.75} />
          <Bars x={472} y={202} widths={[72, 56, 38]} ink={ink.third} gap={12} opacity={0.75} />

          <path d="M578 176 C620 176 628 160 660 160" fill="none" stroke={ink.answer} strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="5 4" className={motion.march} />
          <circle className={motion.travel} r="3.4" fill={ink.answer} style={{ offsetPath: "path('M578 176 C620 176 628 160 660 160')" }} />
          <Agent x={694} y={160} r={32} ink={ink.answer} p={p} />

          {/* Tested, priced, shipped. */}
          {[
            { label: 'TEST', c: ink.answer, x: 474 },
            { label: 'PRICE', c: ink.second, x: 572 },
            { label: 'SHIP', c: ink.third, x: 670 },
          ].map((s, i) => (
            <g key={s.label}>
              <Chip x={s.x} y={300} w={78} label={s.label} ink={s.c} p={p} filled />
              <circle cx={s.x + 39} cy={278} r="9" fill={p.bgPanel} stroke={s.c} strokeWidth="1.4" />
              <Check x={s.x + 39} y={278} s={4.2} ink={s.c} width={1.8} />
              {i < 2 ? <line x1={s.x + 50} y1={278} x2={s.x + 87} y2={278} stroke={s.c} strokeOpacity="0.5" strokeWidth="1.2" /> : null}
            </g>
          ))}
          <line x1={694} y1={196} x2={709} y2={268} stroke={ink.answer} strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="2 3" />
        </g>
      )}
    </PainFrame>
  );
}

export default SvgPainStudio;
