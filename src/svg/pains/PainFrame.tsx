/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * The frame the twelve pain drawings share, and the few shapes they are
 * drawn with.
 *
 * Every pain is read left to right: **the pain** on the left, drawn still,
 * in the muted ink of the theme with one hurt spot in its warm ink; **the
 * answer** on the right, drawn in the theme's vivid inks, and the only half
 * that moves. A seam runs down the middle with a chevron on it: what the
 * feature turns the one into the other.
 *
 * - 800 × 400, the ground of the newest drawings (`SvgSessions`): the
 *   palette's background, a dot grid every 24 units, a wash on each side
 *   (the warm one behind the pain, the agent's behind the answer).
 * - Strokes 1.2 for structure, 2 for what matters; panels with a radius of
 *   8, filled with `bgPanel`.
 * - Labels are few, short and in English, set in a monospace or a system
 *   stack so the drawing rasterises the same wherever it is exported: the
 *   pain's number top left, the feature's name top right.
 * - Colours all come from the palette (`useColorPalette`, or a `palette`
 *   given), so a drawing follows the theme and its light or dark mode; on a
 *   light theme the drawing goes through the light boost filter, as the
 *   others do.
 * - The motion stops under `prefers-reduced-motion`.
 */

import { useId, type ReactNode } from 'react';
import { type ColorPalette, useColorPalette, LightBoostFilter } from '@datalayer/primer-addons';

export const PAIN_WIDTH = 800;
export const PAIN_HEIGHT = 400;

/** The seam between the pain and the answer. */
export const SEAM_X = 400;

export const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
export const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

/** The inks of a pain drawing, read from the palette. */
export type PainInks = {
  /** The hurt spot of the pain. */
  pain: string;
  /** The structure of the pain: what is still, muted. */
  muted: string;
  /** The agent, and the answer's first ink. */
  answer: string;
  /** The answer's other inks. */
  second: string;
  third: string;
  fourth: string;
  /** What waits for a person: asks first, approves. */
  ask: string;
};

/** The class names of the shared motion, scoped to one drawing. */
export type PainMotion = {
  /** Opacity breathing in and out. */
  breathe: string;
  /** A dashed stroke marching along its path. */
  march: string;
  /** A turn round the `transform-origin` given in the element's style. */
  spin: string;
  /** A dot along the `offset-path` given in the element's style. */
  travel: string;
};

export type PainKit = {
  p: ColorPalette;
  ink: PainInks;
  motion: PainMotion;
  /** An id unique to this drawing, for a gradient or a pattern of its own. */
  ref: (name: string) => string;
};

export type PainFrameProps = {
  /** The pain's number, 1 to 12; none for a drawing that is not one of the twelve. */
  number?: number;
  /** The feature's name, top right. */
  feature: string;
  /** The pain in words: the drawing's title. */
  title: string;
  /** What the drawing shows, in a sentence or two. */
  desc: string;
  palette?: ColorPalette;
  /** Whether the seam runs down the middle (default), with the pain's warm wash left of it: off for a drawing
   *  that is not read left to right. */
  seam?: boolean;
  /** The drawing: the pain left of the seam, the answer right of it. */
  children: (kit: PainKit) => ReactNode;
};

export const inksOf = (p: ColorPalette): PainInks => ({
  pain: p.isLight ? p.blaze : p.flame,
  muted: p.textMuted,
  answer: p.glow,
  second: p.surge,
  third: p.pop,
  fourth: p.spark,
  ask: p.isLight ? p.flame : p.gold,
});

/**
 * The opacity of a wash of colour: as given on a dark theme, lighter on a
 * light one, where the light boost filter thickens every translucent fill.
 */
export const wash = (p: ColorPalette, opacity: number): number => (p.isLight ? opacity * 0.15 : opacity);

export function PainFrame({ number, feature, title, desc, palette, seam = true, children }: PainFrameProps) {
  const auto = useColorPalette();
  const p = palette ?? auto;
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const ref = (name: string) => `pain-${id}-${name}`;
  const ink = inksOf(p);
  const motion: PainMotion = {
    breathe: ref('breathe'),
    march: ref('march'),
    spin: ref('spin'),
    travel: ref('travel'),
  };

  return (
    <svg
      viewBox={`0 0 ${PAIN_WIDTH} ${PAIN_HEIGHT}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-labelledby={`${ref('title')} ${ref('desc')}`}
    >
      <title id={ref('title')}>{title}</title>
      <desc id={ref('desc')}>{desc}</desc>
      <defs>
        <LightBoostFilter />
        <style>{`
          @keyframes ${ref('k-breathe')} { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
          @keyframes ${ref('k-march')} { to { stroke-dashoffset: -18; } }
          @keyframes ${ref('k-spin')} { to { transform: rotate(360deg); } }
          @keyframes ${ref('k-travel')} {
            0% { offset-distance: 0%; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { offset-distance: 100%; opacity: 0; }
          }
          .${motion.breathe} { animation: ${ref('k-breathe')} 3.2s ease-in-out infinite; }
          .${motion.march} { animation: ${ref('k-march')} 1.8s linear infinite; }
          .${motion.spin} { animation: ${ref('k-spin')} 36s linear infinite; }
          .${motion.travel} { animation: ${ref('k-travel')} 4.8s linear infinite; }
          @media (prefers-reduced-motion: reduce) {
            .${motion.breathe}, .${motion.march}, .${motion.spin}, .${motion.travel} { animation: none; }
            .${motion.travel} { opacity: 1; offset-distance: 60%; }
          }
        `}</style>
        <pattern id={ref('dots')} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="0.9" fill={p.textMuted} opacity={p.isLight ? '0.22' : '0.16'} />
        </pattern>
        <radialGradient id={ref('wash-pain')} cx="22%" cy="55%" r="38%">
          <stop offset="0%" stopColor={ink.pain} stopOpacity={p.isLight ? '0.07' : '0.10'} />
          <stop offset="100%" stopColor={ink.pain} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ref('wash-answer')} cx="76%" cy="50%" r="42%">
          <stop offset="0%" stopColor={ink.answer} stopOpacity="0.16" />
          <stop offset="100%" stopColor={ink.answer} stopOpacity="0" />
        </radialGradient>
        {/* In the drawing's own units: a vertical line's box has no width, so objectBoundingBox paints nothing. */}
        <linearGradient id={ref('seam')} gradientUnits="userSpaceOnUse" x1={SEAM_X} y1="44" x2={SEAM_X} y2="356">
          <stop offset="0%" stopColor={p.textMuted} stopOpacity="0" />
          <stop offset="25%" stopColor={p.textMuted} stopOpacity="0.45" />
          <stop offset="75%" stopColor={p.textMuted} stopOpacity="0.45" />
          <stop offset="100%" stopColor={p.textMuted} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Ground */}
      <rect width={PAIN_WIDTH} height={PAIN_HEIGHT} fill={p.bg} />
      <rect width={PAIN_WIDTH} height={PAIN_HEIGHT} fill={`url(#${ref('dots')})`} />
      {/* No seam, no pain side: the warm wash goes with it. */}
      {seam ? <rect width={PAIN_WIDTH} height={PAIN_HEIGHT} fill={`url(#${ref('wash-pain')})`} /> : null}
      <rect width={PAIN_WIDTH} height={PAIN_HEIGHT} fill={`url(#${ref('wash-answer')})`} />

      <g aria-hidden="true" filter={p.isLight ? 'url(#svgLightBoost)' : undefined}>
        {/* The pain's number, and the feature that answers it. */}
        {number === undefined ? null : (
          <>
            <text x="32" y="38" fontFamily={MONO} fontSize="11" fill={p.textMuted} letterSpacing="2">
              {String(number).padStart(2, '0')}
            </text>
            <line x1="56" y1="34" x2="80" y2="34" stroke={ink.pain} strokeOpacity="0.6" strokeWidth="1.2" />
          </>
        )}
        <text x={PAIN_WIDTH - 32} y="38" fontFamily={MONO} fontSize="11" fill={ink.answer} letterSpacing="2" textAnchor="end">
          {feature.toUpperCase()}
        </text>

        {/* The seam, and what turns the pain into the answer. */}
        {seam ? (
          <>
            <line x1={SEAM_X} y1="44" x2={SEAM_X} y2="356" stroke={`url(#${ref('seam')})`} strokeWidth="1" strokeDasharray="2 4" />
            <circle cx={SEAM_X} cy="200" r="15" fill={p.bgPanel} stroke={ink.answer} strokeOpacity="0.7" strokeWidth="1.4" />
            <path
              className={motion.breathe}
              d={`M${SEAM_X - 3} 193 L${SEAM_X + 4} 200 L${SEAM_X - 3} 207`}
              fill="none" stroke={ink.answer} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            />
          </>
        ) : null}

        {children({ p, ink, motion, ref })}
      </g>
    </svg>
  );
}

/* ── The shapes the drawings share ── */

/**
 * An agent: a round body with a four-pointed spark in it. `dim` draws it as
 * the pain does, muted and dashed.
 */
export function Agent({
  x, y, r = 22, ink, p, dim = false, halo = true,
}: { x: number; y: number; r?: number; ink: string; p: ColorPalette; dim?: boolean; halo?: boolean }) {
  const s = r * 0.42;
  return (
    <g>
      {halo && !dim ? <circle cx={x} cy={y} r={r * 1.7} fill={ink} opacity={wash(p, 0.1)} /> : null}
      <circle
        cx={x} cy={y} r={r}
        fill={p.bgPanel} stroke={ink} strokeWidth={dim ? 1.4 : 2}
        strokeOpacity={dim ? 0.6 : 1} strokeDasharray={dim ? '4 3' : undefined}
      />
      <path
        d={`M${x} ${y - s} Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y} Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s} Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y} Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s} Z`}
        fill={ink} opacity={dim ? 0.5 : 0.95}
      />
    </g>
  );
}

/** A panel: a rounded card in `bgPanel`, edged in an ink. */
export function Panel({
  x, y, w, h, ink, p, dashed = false, rx = 8, strokeOpacity = 0.55, fill,
}: {
  x: number; y: number; w: number; h: number; ink: string; p: ColorPalette;
  dashed?: boolean; rx?: number; strokeOpacity?: number; fill?: string;
}) {
  return (
    <rect
      x={x} y={y} width={w} height={h} rx={rx}
      fill={fill ?? p.bgPanel} stroke={ink} strokeOpacity={strokeOpacity} strokeWidth="1.2"
      strokeDasharray={dashed ? '4 3' : undefined}
    />
  );
}

/** Lines of text, drawn as bars. */
export function Bars({
  x, y, widths, ink, gap = 10, h = 4, opacity = 0.6,
}: { x: number; y: number; widths: number[]; ink: string; gap?: number; h?: number; opacity?: number }) {
  return (
    <g fill={ink} opacity={opacity}>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} />
      ))}
    </g>
  );
}

/** A tick. */
export function Check({ x, y, s = 6, ink, width = 2 }: { x: number; y: number; s?: number; ink: string; width?: number }) {
  return (
    <path
      d={`M${x - s} ${y} L${x - s * 0.3} ${y + s * 0.7} L${x + s} ${y - s * 0.7}`}
      fill="none" stroke={ink} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
    />
  );
}

/** A cross. */
export function Cross({ x, y, s = 5, ink, width = 2 }: { x: number; y: number; s?: number; ink: string; width?: number }) {
  return (
    <path
      d={`M${x - s} ${y - s} L${x + s} ${y + s} M${x + s} ${y - s} L${x - s} ${y + s}`}
      fill="none" stroke={ink} strokeWidth={width} strokeLinecap="round"
    />
  );
}

/** A short label, in capitals. */
export function Label({
  x, y, children, ink, anchor = 'middle', size = 9,
}: { x: number; y: number; children: ReactNode; ink: string; anchor?: 'start' | 'middle' | 'end'; size?: number }) {
  return (
    <text x={x} y={y} fontFamily={MONO} fontSize={size} fill={ink} textAnchor={anchor} letterSpacing="1.2">
      {children}
    </text>
  );
}

/** A pill with a short label in it. */
export function Chip({
  x, y, w, label, ink, p, filled = false,
}: { x: number; y: number; w: number; label: string; ink: string; p: ColorPalette; filled?: boolean }) {
  return (
    <g>
      <rect
        x={x} y={y} width={w} height="20" rx="10"
        fill={filled ? ink : p.bgPanel} fillOpacity={filled ? 0.16 : 1}
        stroke={ink} strokeOpacity="0.7" strokeWidth="1.2"
      />
      <Label x={x + w / 2} y={y + 13.5} ink={ink} size={8.5}>{label}</Label>
    </g>
  );
}
