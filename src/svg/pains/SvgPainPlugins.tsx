/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Pain 6, The one step the product lacks, answered by Plugins.
 *
 * The pain: a flow of steps with one missing, an empty slot where the
 * business's own step should be, and the work stopping at it. The answer:
 * the step added as a plugin, a piece that fits the slot, on the open
 * extension points (a view, a command, a tool), and the work going through.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Chip, Cross, PainFrame, Panel, wash } from './PainFrame';

const Y = 196;
const STEP = { w: 52, h: 52 };

/** A puzzle piece: a square with a tab on its top. */
const piece = (x: number, y: number, w: number, h: number) => {
  const t = w * 0.16;
  return `M${x} ${y + 6} a6 6 0 0 1 6 -6 h${w * 0.34 - 6} a${t} ${t} 0 1 1 ${w * 0.32} 0 h${w * 0.34 - 6} a6 6 0 0 1 6 6 v${h - 12} a6 6 0 0 1 -6 6 h${-(w - 12)} a6 6 0 0 1 -6 -6 Z`;
};

/** The steps of a flow: x of each, the third the business's own. */
const stepsAt = (x0: number) => [0, 1, 2, 3].map((i) => x0 + i * 80);

export function SvgPainPlugins({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      number={6}
      feature="Plugins"
      palette={palette}
      title="The one step the product lacks"
      desc="On the left, a flow of steps with the one the business needs missing, and the work stopping at the empty slot. On the right, that step added as a plugin that fits the slot, on open extension points, and the work going through."
    >
      {({ p, ink, motion }) => {
        const inks = [ink.second, ink.third, ink.answer, ink.fourth];
        const left = stepsAt(48);
        const right = stepsAt(450);
        const top = Y - STEP.h / 2;
        const flow = `M${right[0] + STEP.w / 2} ${Y} H${right[3] + STEP.w / 2}`;
        return (
          <g>
            {/* ── The pain: the step that is not there ── */}
            <line x1={left[0] + STEP.w} y1={Y} x2={left[2]} y2={Y} stroke={ink.muted} strokeOpacity="0.6" strokeWidth="1.6" />
            <line x1={left[2] + STEP.w} y1={Y} x2={left[3]} y2={Y} stroke={ink.muted} strokeOpacity="0.4" strokeWidth="1.6" strokeDasharray="2 5" />
            {left.map((x, i) =>
              i === 2 ? (
                <g key={i}>
                  <path d={piece(x, top, STEP.w, STEP.h)} fill="none" stroke={ink.pain} strokeWidth="1.6" strokeDasharray="4 3" />
                  <circle cx={x + STEP.w / 2} cy={Y + 52} r="12" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.4" />
                  <Cross x={x + STEP.w / 2} y={Y + 52} s={4.5} ink={ink.pain} />
                </g>
              ) : (
                <g key={i} opacity={i === 3 ? 0.55 : 1}>
                  <Panel x={x} y={top} w={STEP.w} h={STEP.h} ink={ink.muted} p={p} />
                  <rect x={x + 14} y={Y - 4} width={STEP.w - 28} height="8" rx="4" fill={ink.muted} opacity="0.45" />
                </g>
              ),
            )}
            <path d={`M${left[2] - 14} ${Y - 6} l8 6 l-8 6`} fill="none" stroke={ink.muted} strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

            {/* ── The answer: the step, as a plugin ── */}
            <path d={flow} stroke={ink.answer} strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="5 4" className={motion.march} />
            {[0, -1.6, -3.2].map((d) => (
              <circle key={d} className={motion.travel} r="3.2" fill={ink.answer} style={{ offsetPath: `path('${flow}')`, animationDelay: `${d}s` }} />
            ))}
            {right.map((x, i) =>
              i === 2 ? (
                <g key={i}>
                  <circle cx={x + STEP.w / 2} cy={Y} r="46" fill={ink.answer} opacity={wash(p, 0.1)} />
                  <path d={piece(x, top, STEP.w, STEP.h)} fill={p.bgPanel} stroke={ink.answer} strokeWidth="2" />
                  <path d={piece(x + 6, top + 8, STEP.w - 12, STEP.h - 14)} fill={ink.answer} fillOpacity="0.22" />
                </g>
              ) : (
                <g key={i}>
                  <Panel x={x} y={top} w={STEP.w} h={STEP.h} ink={inks[i]} p={p} strokeOpacity={0.7} />
                  <rect x={x + 14} y={Y - 4} width={STEP.w - 28} height="8" rx="4" fill={inks[i]} opacity="0.65" />
                </g>
              ),
            )}
            {/* The extension points it plugs into. */}
            {(() => {
              const cx = right[2] + STEP.w / 2;
              return (
                <g>
                  {[-90, 0, 90].map((dx) => (
                    <line key={dx} x1={cx} y1={Y + STEP.h / 2 + 2} x2={cx + dx} y2={Y + 78} stroke={ink.answer} strokeOpacity="0.4" strokeWidth="1.2" />
                  ))}
                  <Chip x={cx - 126} y={Y + 78} w={72} label="VIEW" ink={ink.second} p={p} filled />
                  <Chip x={cx - 40} y={Y + 78} w={80} label="COMMAND" ink={ink.answer} p={p} filled />
                  <Chip x={cx + 54} y={Y + 78} w={72} label="TOOL" ink={ink.third} p={p} filled />
                </g>
              );
            })()}
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgPainPlugins;
