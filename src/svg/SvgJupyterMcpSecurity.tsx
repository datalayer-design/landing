/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * SVG illustration of security work on Jupyter MCP Server: a shield in the
 * centre holding the Jupyter and MCP marks, security reports arriving on the
 * left, each one reviewed and leaving on the right with its outcome (fixed
 * and published, in review, closed).
 *
 * Unlike `SvgJupyterMcp` (two logos side by side, linked by data lines), the
 * shield is the subject: the logos sit inside it, and what moves is the
 * reports, not the data.
 *
 * Uses the shared ColorPalette theming system.
 * ViewBox: 800×400, renders inline (no absolute positioning).
 */

import { type ColorPalette, useColorPalette, LightBoostFilter } from '@datalayer/primer-addons';

export function SvgJupyterMcpSecurity({ palette: paletteProp }: { palette?: ColorPalette } = {}) {
  const auto = useColorPalette();
  const p = paletteProp ?? auto;
  const jupyterLogoArc = p.isLight ? p.flame : p.glow;
  const jupyterLogoPrimary = p.isLight ? p.blaze : p.gold;
  /* A report waiting for review, and a report fixed. */
  const alert = p.isLight ? p.blaze : p.flame;
  const good = p.isLight ? p.primary : p.glow;

  return (
    <svg
      viewBox="0 0 800 400"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="A shield around Jupyter MCP Server: security reports arrive, each is reviewed, and leaves fixed, in review or closed"
    >
      <defs>
        <LightBoostFilter />
        <filter id="jmcps-halo" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <linearGradient id="jmcps-shield" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={p.primary} stopOpacity="0.22" />
          <stop offset="100%" stopColor={p.primary} stopOpacity="0.04" />
        </linearGradient>
        <pattern id="jmcps-dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="15" cy="15" r="0.6" fill={p.primary} opacity="0.12" />
        </pattern>
      </defs>

      <rect width="800" height="400" fill={p.bg} />

      <g filter={p.isLight ? 'url(#svgLightBoost)' : undefined}>
        <rect width="800" height="400" fill="url(#jmcps-dots)" />
        <circle cx="400" cy="200" r="130" fill={p.primary} opacity="0.07" filter="url(#jmcps-halo)" />

        {/* ── Reports arriving (left) ──────────────────────────── */}
        <text x="118" y="56" textAnchor="middle" fill={p.textMuted} fontSize="11" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.08em">
          REPORTS
        </text>
        <path d="M 166 91 C 220 91, 250 150, 300 150" fill="none" stroke={alert} strokeWidth="1.2" strokeDasharray="3 5" opacity="0.45" />
        <circle r="3" fill={alert} opacity="0.9">
          <animateMotion dur="3.2s" begin="0s" repeatCount="indefinite" path="M 166 91 C 220 91, 250 150, 300 150" />
        </circle>
        <g>
          <rect x="70" y="78" width="96" height="26" rx="13" fill={p.bgPanel} stroke={alert} strokeWidth="1.2" opacity="0.95" />
          <circle cx="85" cy="91" r="6" fill="none" stroke={alert} strokeWidth="1.4" />
          <line x1="85" y1="88" x2="85" y2="92" stroke={alert} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="85" cy="94.2" r="0.9" fill={alert} />
          <text x="98" y="95" fill={p.textLight} fontSize="11" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">CVE-····</text>
        </g>
        <path d="M 136 151 C 190 151, 250 172, 300 172" fill="none" stroke={alert} strokeWidth="1.2" strokeDasharray="3 5" opacity="0.45" />
        <circle r="3" fill={alert} opacity="0.9">
          <animateMotion dur="3.8s" begin="0.6s" repeatCount="indefinite" path="M 136 151 C 190 151, 250 172, 300 172" />
        </circle>
        <g>
          <rect x="40" y="138" width="96" height="26" rx="13" fill={p.bgPanel} stroke={alert} strokeWidth="1.2" opacity="0.95" />
          <circle cx="55" cy="151" r="6" fill="none" stroke={alert} strokeWidth="1.4" />
          <line x1="55" y1="148" x2="55" y2="152" stroke={alert} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="55" cy="154.2" r="0.9" fill={alert} />
          <text x="68" y="155" fill={p.textLight} fontSize="11" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">CVE-····</text>
        </g>
        <path d="M 180 211 C 234 211, 250 194, 300 194" fill="none" stroke={alert} strokeWidth="1.2" strokeDasharray="3 5" opacity="0.45" />
        <circle r="3" fill={alert} opacity="0.9">
          <animateMotion dur="3s" begin="1.1s" repeatCount="indefinite" path="M 180 211 C 234 211, 250 194, 300 194" />
        </circle>
        <g>
          <rect x="84" y="198" width="96" height="26" rx="13" fill={p.bgPanel} stroke={alert} strokeWidth="1.2" opacity="0.95" />
          <circle cx="99" cy="211" r="6" fill="none" stroke={alert} strokeWidth="1.4" />
          <line x1="99" y1="208" x2="99" y2="212" stroke={alert} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="99" cy="214.2" r="0.9" fill={alert} />
          <text x="112" y="215" fill={p.textLight} fontSize="11" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">CVE-····</text>
        </g>
        <path d="M 136 271 C 190 271, 250 216, 300 216" fill="none" stroke={alert} strokeWidth="1.2" strokeDasharray="3 5" opacity="0.45" />
        <circle r="3" fill={alert} opacity="0.9">
          <animateMotion dur="4.1s" begin="0.3s" repeatCount="indefinite" path="M 136 271 C 190 271, 250 216, 300 216" />
        </circle>
        <g>
          <rect x="40" y="258" width="96" height="26" rx="13" fill={p.bgPanel} stroke={alert} strokeWidth="1.2" opacity="0.95" />
          <circle cx="55" cy="271" r="6" fill="none" stroke={alert} strokeWidth="1.4" />
          <line x1="55" y1="268" x2="55" y2="272" stroke={alert} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="55" cy="274.2" r="0.9" fill={alert} />
          <text x="68" y="275" fill={p.textLight} fontSize="11" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">CVE-····</text>
        </g>
        <path d="M 166 331 C 220 331, 250 238, 300 238" fill="none" stroke={alert} strokeWidth="1.2" strokeDasharray="3 5" opacity="0.45" />
        <circle r="3" fill={alert} opacity="0.9">
          <animateMotion dur="3.5s" begin="1.6s" repeatCount="indefinite" path="M 166 331 C 220 331, 250 238, 300 238" />
        </circle>
        <g>
          <rect x="70" y="318" width="96" height="26" rx="13" fill={p.bgPanel} stroke={alert} strokeWidth="1.2" opacity="0.95" />
          <circle cx="85" cy="331" r="6" fill="none" stroke={alert} strokeWidth="1.4" />
          <line x1="85" y1="328" x2="85" y2="332" stroke={alert} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="85" cy="334.2" r="0.9" fill={alert} />
          <text x="98" y="335" fill={p.textLight} fontSize="11" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">CVE-····</text>
        </g>

        {/* ── Outcomes (right) ─────────────────────────────────── */}
        <text x="665" y="96" textAnchor="middle" fill={p.textMuted} fontSize="11" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.08em">
          OUTCOMES
        </text>
        <path d="M 500 172 C 540 172, 540 133, 580 133" fill="none" stroke={good} strokeWidth="1.4" opacity="0.55" />
        <rect x="580" y="118" width="170" height="30" rx="8" fill={p.bgPanel} stroke={good} strokeWidth="1.2" />
        <path d="M 594 133 l 4 4 l 7 -8" fill="none" stroke={good} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="616" y="137" fill={p.textLight} fontSize="12" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif">Fixed, published</text>
        <path d="M 500 194 C 540 194, 540 202, 580 202" fill="none" stroke={p.gold} strokeWidth="1.4" opacity="0.55" />
        <rect x="580" y="187" width="170" height="30" rx="8" fill={p.bgPanel} stroke={p.gold} strokeWidth="1.2" />
        <circle cx="594" cy="202" r="1.6" fill={p.gold} /><circle cx="599" cy="202" r="1.6" fill={p.gold} /><circle cx="604" cy="202" r="1.6" fill={p.gold} />
        <text x="616" y="206" fill={p.textLight} fontSize="12" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif">In review</text>
        <path d="M 500 216 C 540 216, 540 271, 580 271" fill="none" stroke={p.textMuted} strokeWidth="1.4" opacity="0.55" />
        <rect x="580" y="256" width="170" height="30" rx="8" fill={p.bgPanel} stroke={p.textMuted} strokeWidth="1.2" />
        <path d="M 595 267 l 8 8 M 603 267 l -8 8" fill="none" stroke={p.textMuted} strokeWidth="2" strokeLinecap="round" />
        <text x="616" y="275" fill={p.textLight} fontSize="12" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif">Closed</text>

        {/* ── The shield (centre) ──────────────────────────────── */}
        <path
          d="M 400 52 L 512 90 V 196 C 512 262 462 312 400 340 C 338 312 288 262 288 196 V 90 Z"
          fill="none"
          stroke={p.primary}
          strokeWidth="1.2"
          strokeDasharray="4 7"
          opacity="0.5"
        >
          <animate attributeName="stroke-dashoffset" values="0;-44" dur="6s" repeatCount="indefinite" />
        </path>
        <path
          d="M 400 66 L 500 100 V 196 C 500 254 456 300 400 326 C 344 300 300 254 300 196 V 100 Z"
          fill={p.bg}
        />
        <path
          d="M 400 66 L 500 100 V 196 C 500 254 456 300 400 326 C 344 300 300 254 300 196 V 100 Z"
          fill="url(#jmcps-shield)"
          stroke={p.primary}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Jupyter mark, inside the shield */}
        <g transform="translate(400, 158) scale(4.4)">
          <g transform="translate(-10.385, -10.1)">
            <path
              d="M10.3848 3.63324C14.1395 3.63324 17.4395 4.98077 19.1458 6.97075C18.4837 5.18054 17.2891 3.63609 15.7228 2.54532C14.1564 1.45455 12.2935 0.869812 10.3848 0.869812C8.4761 0.869812 6.61315 1.45455 5.04681 2.54532C3.48046 3.63609 2.28586 5.18054 1.62381 6.97075C3.33012 4.9766 6.61343 3.63324 10.3848 3.63324Z"
              fill={jupyterLogoArc}
            />
            <path
              d="M10.3848 16.5737C6.63011 16.5737 3.33012 15.2261 1.62381 13.2361C2.28586 15.0264 3.48046 16.5708 5.04681 17.6616C6.61315 18.7524 8.4761 19.3371 10.3848 19.3371C12.2935 19.3371 14.1564 18.7524 15.7228 17.6616C17.2891 16.5708 18.4837 15.0264 19.1458 13.2361C17.4437 15.2261 14.1562 16.5737 10.3848 16.5737Z"
              fill={jupyterLogoArc}
            />
          </g>
        </g>

        {/* What links the two */}
        <line x1="372" y1="226" x2="428" y2="226" stroke={p.primary} strokeWidth="1" opacity="0.35" />

        {/* MCP mark, inside the shield */}
        <g transform="translate(400, 262) scale(2.1)">
          <g transform="translate(-12, -12)">
            <path d="M15.688 2.343a2.588 2.588 0 00-3.61 0l-9.626 9.44a.863.863 0 01-1.203 0 .823.823 0 010-1.18l9.626-9.44a4.313 4.313 0 016.016 0 4.116 4.116 0 011.204 3.54 4.3 4.3 0 013.609 1.18l.05.05a4.115 4.115 0 010 5.9l-8.706 8.537a.274.274 0 000 .393l1.788 1.754a.823.823 0 010 1.18.863.863 0 01-1.203 0l-1.788-1.753a1.92 1.92 0 010-2.754l8.706-8.538a2.47 2.47 0 000-3.54l-.05-.049a2.588 2.588 0 00-3.607-.003l-7.172 7.034-.002.002-.098.097a.863.863 0 01-1.204 0 .823.823 0 010-1.18l7.273-7.133a2.47 2.47 0 00-.003-3.537z" fill={p.primary} />
            <path d="M14.485 4.703a.823.823 0 000-1.18.863.863 0 00-1.204 0l-7.119 6.982a4.115 4.115 0 000 5.9 4.314 4.314 0 006.016 0l7.12-6.982a.823.823 0 000-1.18.863.863 0 00-1.204 0l-7.119 6.982a2.588 2.588 0 01-3.61 0 2.47 2.47 0 010-3.54l7.12-6.982z" fill={p.primary} />
          </g>
        </g>

        {/* ── Labels ───────────────────────────────────────────── */}
        <text x="400" y="364" textAnchor="middle" fill={p.textLight} fontSize="16" fontWeight="700" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.02em">
          Jupyter MCP Server
        </text>
        <text x="400" y="382" textAnchor="middle" fill={p.textMuted} fontSize="11" fontFamily="system-ui, -apple-system, sans-serif">
          Every security report, reviewed
        </text>

        {/* Bottom accent bars */}
        <rect x="0" y="392" width="800" height="2" fill={jupyterLogoPrimary} opacity="0.12" />
        <rect x="0" y="395" width="800" height="3" fill={p.glow} opacity="0.10" />
        <rect x="0" y="398" width="800" height="2" fill={p.primary} opacity="0.08" />
      </g>
    </svg>
  );
}

export default SvgJupyterMcpSecurity;
