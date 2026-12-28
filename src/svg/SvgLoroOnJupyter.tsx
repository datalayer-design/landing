/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * SVG illustration of the Loro mark sitting on the Jupyter logo: Jupyter
 * notebooks kept in sync on Loro.
 *
 * Visual motif: the Jupyter arcs in the middle, the Loro parrot perched on
 * the upper arc, and a notebook on each side — a person's and their agent's —
 * whose edits travel to the other one through the pair.
 *
 * The Loro mark keeps its own colours (black, white, its cyan); everything
 * else uses the shared ColorPalette theming system.
 * ViewBox: 800×400, renders inline (no absolute positioning).
 */

import { type ColorPalette, useColorPalette, LightBoostFilter } from '@datalayer/primer-addons';

const LEFT_TO_RIGHT = 'M 222 214 C 262 214, 276 244, 304 244 L 496 244 C 524 244, 538 214, 578 214';
const RIGHT_TO_LEFT = 'M 578 262 C 538 262, 524 280, 496 280 L 304 280 C 276 280, 262 262, 222 262';

/** A notebook of three cells, one of them being written. */
function Notebook({ x, label, sublabel, p, accent, delay }: {
  x: number;
  label: string;
  sublabel: string;
  p: ColorPalette;
  accent: string;
  delay: string;
}) {
  return (
    <g>
      <rect x={x} y="168" width="160" height="124" rx="10" fill={p.bg} stroke={p.primary} strokeWidth="1.2" opacity="0.9" />
      {[0, 1, 2].map(row => (
        <g key={row}>
          <rect x={x + 14} y={184 + row * 34} width="6" height="22" rx="3" fill={row === 1 ? accent : p.primary} opacity={row === 1 ? 0.9 : 0.35} />
          <rect x={x + 28} y={184 + row * 34} width="118" height="22" rx="5" fill={p.primary} opacity="0.08" />
          <rect x={x + 36} y={192 + row * 34} width={row === 1 ? 60 : 84 - row * 12} height="6" rx="3" fill={row === 1 ? accent : p.textMuted} opacity={row === 1 ? 0.85 : 0.45}>
            {row === 1 && (
              <animate attributeName="width" values="20;92;92;20" keyTimes="0;0.55;0.85;1" dur="5s" begin={delay} repeatCount="indefinite" />
            )}
          </rect>
        </g>
      ))}
      <text x={x + 80} y="318" textAnchor="middle" fill={p.textLight} fontSize="15" fontWeight="700" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.02em">
        {label}
      </text>
      <text x={x + 80} y="336" textAnchor="middle" fill={p.textMuted} fontSize="11" fontFamily="system-ui, -apple-system, sans-serif">
        {sublabel}
      </text>
    </g>
  );
}

export function SvgLoroOnJupyter({ palette: paletteProp }: { palette?: ColorPalette } = {}) {
  const auto = useColorPalette();
  const p = paletteProp ?? auto;
  const jupyterArc = p.isLight ? p.flame : p.glow;
  const jupyterPrimary = p.isLight ? p.blaze : p.gold;
  const jupyterSoft = p.isLight ? p.surge : p.glow;
  const loroCyan = '#67d2e3';

  return (
    <svg
      viewBox="0 0 800 400"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="The Loro parrot sitting on the Jupyter logo, between a person's notebook and their agent's, the edits of each travelling to the other"
    >
      <defs>
        <LightBoostFilter />

        <filter id="loj-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        <filter id="loj-halo" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="20" />
        </filter>

        <linearGradient id="loj-line" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={p.primary} stopOpacity="0.8" />
          <stop offset="50%" stopColor={loroCyan} stopOpacity="0.7" />
          <stop offset="100%" stopColor={jupyterPrimary} stopOpacity="0.8" />
        </linearGradient>

        {/* The Loro mark's own gradient, in its own coordinates. */}
        <linearGradient id="loj-loro-crest" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.913158 0 0 0.913158 49.811 45.1459)" x1="150.613" x2="415.258" y1="270.181" y2="397.943">
          <stop offset="0" stopColor="#b8f6ff" />
          <stop offset="0.15" stopColor="#aaf0fa" />
          <stop offset="0.4331" stopColor="#85dfed" />
          <stop offset="0.6323" stopColor={loroCyan} />
          <stop offset="1" stopColor={loroCyan} />
        </linearGradient>

        <clipPath id="loj-loro-head">
          <path d="M962.615 500.853C962.615 620.385 916.683 729.234 841.53 810.687C758.067 901.09 638.535 957.706 505.853 957.706C499.096 957.706 492.338 957.523 485.672 957.249C242.681 946.657 49 746.401 49 500.853C49 248.547 253.547 44 505.853 44C758.158 44 962.615 248.547 962.615 500.853Z" />
        </clipPath>

        <pattern id="loj-dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="15" cy="15" r="0.6" fill={p.primary} opacity="0.12" />
        </pattern>
      </defs>

      <rect width="800" height="400" fill={p.bg} />

      <g filter={p.isLight ? 'url(#svgLightBoost)' : undefined}>
        <rect width="800" height="400" fill="url(#loj-dots)" />

        {/* The halos and the logo's glow are for the dark canvas: on the light one the
            contrast boost turns a faint blur into a grey, banded fog behind the pair. */}
        {!p.isLight && (
          <>
            <circle cx="400" cy="250" r="130" fill={jupyterSoft} opacity="0.07" filter="url(#loj-halo)" />
            <circle cx="400" cy="100" r="70" fill={loroCyan} opacity="0.08" filter="url(#loj-halo)" />
          </>
        )}

        {/* ── The edits of each side, travelling to the other ───── */}
        <path d={LEFT_TO_RIGHT} fill="none" stroke="url(#loj-line)" strokeWidth="1.8" opacity="0.55">
          <animate attributeName="opacity" values="0.35;0.7;0.35" dur="4s" repeatCount="indefinite" />
        </path>
        <path d={RIGHT_TO_LEFT} fill="none" stroke="url(#loj-line)" strokeWidth="1.8" opacity="0.55">
          <animate attributeName="opacity" values="0.35;0.7;0.35" dur="4.6s" repeatCount="indefinite" />
        </path>

        <Notebook x={62} label="You" sublabel="in JupyterLab" p={p} accent={p.primary} delay="0s" />
        <Notebook x={578} label="Your agent" sublabel="through Jupyter MCP Server" p={p} accent={jupyterPrimary} delay="2.5s" />

        {/* ── Jupyter logo (centre) ─────────────────────────────── */}
        <g transform="translate(400, 262) scale(9.6)" filter={p.isLight ? undefined : 'url(#loj-glow)'}>
          <g transform="translate(-10.385, -10.1)">
            <path
              d="M10.3848 3.63324C14.1395 3.63324 17.4395 4.98077 19.1458 6.97075C18.4837 5.18054 17.2891 3.63609 15.7228 2.54532C14.1564 1.45455 12.2935 0.869812 10.3848 0.869812C8.4761 0.869812 6.61315 1.45455 5.04681 2.54532C3.48046 3.63609 2.28586 5.18054 1.62381 6.97075C3.33012 4.9766 6.61343 3.63324 10.3848 3.63324Z"
              fill={jupyterArc}
            />
            <path
              d="M10.3848 16.5737C6.63011 16.5737 3.33012 15.2261 1.62381 13.2361C2.28586 15.0264 3.48046 16.5708 5.04681 17.6616C6.61315 18.7524 8.4761 19.3371 10.3848 19.3371C12.2935 19.3371 14.1564 18.7524 15.7228 17.6616C17.2891 16.5708 18.4837 15.0264 19.1458 13.2361C17.4437 15.2261 14.1562 16.5737 10.3848 16.5737Z"
              fill={jupyterArc}
            />
          </g>
        </g>

        {/* Dots over the Jupyter logo, under the parrot */}
        <circle r="3.5" fill={p.primary} opacity="0.9">
          <animateMotion dur="3.2s" repeatCount="indefinite" path={LEFT_TO_RIGHT} />
        </circle>
        <circle r="2.5" fill={loroCyan} opacity="0.8">
          <animateMotion dur="3.2s" begin="1.6s" repeatCount="indefinite" path={LEFT_TO_RIGHT} />
        </circle>
        <circle r="3.5" fill={jupyterPrimary} opacity="0.9">
          <animateMotion dur="3.6s" repeatCount="indefinite" path={RIGHT_TO_LEFT} />
        </circle>
        <circle r="2.5" fill={loroCyan} opacity="0.8">
          <animateMotion dur="3.6s" begin="1.8s" repeatCount="indefinite" path={RIGHT_TO_LEFT} />
        </circle>

        {/* ── Loro, sitting on the upper arc ────────────────────── */}
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0; 0 -2.5; 0 0" dur="3.4s" repeatCount="indefinite" />
          <g transform="translate(336.3, 57.2) scale(0.126)">
            <path
              d="M962.615 500.853C962.615 620.385 916.683 729.234 841.53 810.687C758.067 901.09 638.535 957.706 505.853 957.706C499.096 957.706 492.338 957.523 485.672 957.249C242.681 946.657 49 746.401 49 500.853C49 248.547 253.547 44 505.853 44C758.158 44 962.615 248.547 962.615 500.853Z"
              fill="#000000"
              stroke={p.isLight ? 'none' : p.textLight}
              strokeOpacity="0.55"
              strokeWidth="14"
            />
            <g clipPath="url(#loj-loro-head)">
              <path d="M839.967 506.199L839.967 814.025C757.782 903.149 639.985 958.943 509.129 958.943C502.463 958.943 495.432 958.76 488.857 958.486L489.223 210.336L544.103 210.336C707.559 210.336 839.967 342.835 839.967 506.199Z" fill="#ffffff" />
            </g>
            <path d="M568.393 378.083C568.393 335.266 603.103 300.556 645.921 300.556C688.738 300.556 723.448 335.266 723.448 378.083C723.448 420.9 688.738 455.61 645.921 455.61C603.103 455.61 568.393 420.9 568.393 378.083Z" fill="#000000" />
            <path d="M736.049 517.979C679.981 517.979 626.836 545.009 593.779 590.21C566.019 628.197 554.696 674.677 561.91 721.248C569.124 767.728 594.053 808.637 632.041 836.397L772.576 939.128C802.984 961.317 838.871 973.097 876.402 973.097C932.469 973.097 985.615 946.068 1018.67 900.866L1036.02 877.124L1021.41 851.647C917.768 670.75 852.294 565.555 851.564 564.459L846.907 557.062L839.875 551.949C809.558 529.667 773.58 517.979 736.049 517.979Z" fill="#000000" />
            <path d="M740.067 575.782C764.996 575.782 790.2 583.452 811.933 599.25C811.933 599.25 872.018 695.588 969.178 865.253C945.345 897.944 908.271 915.203 870.74 915.203C845.811 915.203 820.608 907.532 798.875 891.735L668.019 796.036C613.686 756.313 601.815 680.065 641.537 625.732C665.462 593.132 702.445 575.782 740.067 575.782Z" fill="#ffffff" />
            <path d="M249.701 534.325C249.701 634.041 330.607 714.947 430.324 714.947L430.324 534.325L249.701 534.325Z" fill="#ffffff" />
            <path d="M430.324 210.245C282.118 210.245 162.038 330.325 162.038 478.531L430.324 478.531L430.324 210.245Z" fill="url(#loj-loro-crest)" />
          </g>
          {/* Its claws, holding the arc */}
          <g stroke={jupyterPrimary} strokeWidth="4.5" strokeLinecap="round" fill="none">
            <path d="M 384 175 L 384 189" />
            <path d="M 393 177 L 393 191" />
            <path d="M 407 177 L 407 191" />
            <path d="M 416 175 L 416 189" />
          </g>
        </g>

        {/* ── Caption ───────────────────────────────────────────── */}
        <text x="400" y="376" textAnchor="middle" fill={p.textLight} fontSize="16" fontWeight="700" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.02em">
          Jupyter notebooks, in sync on Loro
        </text>

        {/* ── Decorative corner accents ─────────────────────────── */}
        <line x1="20" y1="20" x2="60" y2="20" stroke={p.primary} strokeWidth="1" opacity="0.15" />
        <line x1="20" y1="20" x2="20" y2="60" stroke={p.primary} strokeWidth="1" opacity="0.15" />
        <line x1="780" y1="20" x2="740" y2="20" stroke={p.primary} strokeWidth="1" opacity="0.15" />
        <line x1="780" y1="20" x2="780" y2="60" stroke={p.primary} strokeWidth="1" opacity="0.15" />

        <rect x="0" y="392" width="800" height="2" fill={jupyterPrimary} opacity="0.12" />
        <rect x="0" y="395" width="800" height="3" fill={loroCyan} opacity="0.12" />
        <rect x="0" y="398" width="800" height="2" fill={p.primary} opacity="0.08" />
      </g>
    </svg>
  );
}

export default SvgLoroOnJupyter;
