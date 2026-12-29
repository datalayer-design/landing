/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * The agent paradigm, as a ring: three steps around one agent, and back.
 *
 * - **Ready**, at 12 o'clock: measure whether agents can find, read, use and
 *   pay the business (a gauge, as Agent Ready wears it).
 * - **Studio**, at 4 o'clock: build the business's own agent (a sparkle, as
 *   Agent Studio wears it).
 * - **Serve**, at 8 o'clock: answer every agent (a server, as Agent Server
 *   wears it).
 *
 * Three arcs run clockwise, Ready to Studio to Serve and back to Ready: what
 * is served is measured again. Each arc leaves its step in that step's ink
 * and arrives in the next one's, its arrowhead on the arc's own tangent. The
 * agent stands in the centre, the thing the loop turns around: a shield, its
 * spark in the heart of it, since it is an agent with a policy. It is the one
 * solid shape of the drawing; the three steps are outlined.
 *
 * Drawn with the shapes and the inks of the other Agents drawings (the
 * agent's spark, the palette, a monospace for the small capitals, a system stack
 * for the words), but with no ground of its own: it is transparent, to sit
 * on a hero, a slide or a panel, light or dark.
 *
 * Every point is worked out from an angle ({@link agentsRingGeometry}), not
 * placed by eye.
 */

import { useId, type CSSProperties, type MouseEvent } from 'react';
import { type ColorPalette, useColorPalette, LightBoostFilter } from '@datalayer/primer-addons';
import { MONO, SANS, wash } from '../pains/PainFrame';

/** A step of the ring, in the order the loop runs. */
export type AgentsRingStep = 'ready' | 'studio' | 'serve';

export const AGENTS_RING_STEPS: readonly AgentsRingStep[] = ['ready', 'studio', 'serve'];

export const AGENTS_RING_WIDTH = 480;
export const AGENTS_RING_HEIGHT = 432;

/** What has a word in the ring: the three steps, and the centre's two lines. */
export type AgentsRingLabel = AgentsRingStep | 'agent' | 'policy';

/** The words of the ring: each step's name, the verb under it, and the centre. */
export const AGENTS_RING_LABELS: Record<AgentsRingLabel, string> = {
  ready: 'Ready',
  studio: 'Studio',
  serve: 'Serve',
  agent: 'Agent',
  policy: 'with a policy',
};
export const AGENTS_RING_VERBS: Record<AgentsRingStep, string> = {
  ready: 'Measure',
  studio: 'Build',
  serve: 'Answer',
};

type Point = { x: number; y: number };

/** The ring's measures, in the drawing's own units. */
const CENTER: Point = { x: 240, y: 244 };
const RADIUS = 148;
const NODE_RADIUS = 36;
/** The clear space between a node's edge and where an arc starts, and where its arrowhead's tip stops. */
const START_GAP = 9;
const TIP_GAP = 7;
/** The arrowhead: its length along the arc, and half its width across it. */
const HEAD_LENGTH = 17;
const HEAD_HALF_WIDTH = 8.5;

/** Where each step stands on the ring: 12, 4 and 8 o'clock (degrees, clockwise from 3 o'clock, as the screen's y runs down). */
const ANGLES: Record<AgentsRingStep, number> = { ready: -90, studio: 30, serve: 150 };

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const round = (value: number) => Math.round(value * 100) / 100;
const at = (degrees: number, radius = RADIUS): Point => ({
  x: round(CENTER.x + radius * Math.cos(rad(degrees))),
  y: round(CENTER.y + radius * Math.sin(rad(degrees))),
});
/** The angle (degrees) a chord of this length spans on the ring. */
const spanOf = (chord: number) => (2 * Math.asin(chord / (2 * RADIUS)) * 180) / Math.PI;

export type AgentsRingArc = {
  from: AgentsRingStep;
  to: AgentsRingStep;
  /** Where the stroke starts, clear of the step it leaves. */
  start: Point;
  /** Where the stroke ends: the middle of the arrowhead's base. */
  end: Point;
  /** The arrowhead's tip, on the ring, clear of the step it reaches. */
  tip: Point;
  /** The arrowhead: its tip and the two corners of its base, across the ring. */
  head: [Point, Point, Point];
  /** The stroke, as a path. */
  d: string;
};

export type AgentsRingGeometry = {
  center: Point;
  radius: number;
  nodeRadius: number;
  nodes: Record<AgentsRingStep, Point>;
  arcs: AgentsRingArc[];
};

/**
 * The ring, computed: the three steps on a circle 120 degrees apart, and
 * between them three arcs running clockwise. Each arc starts clear of the
 * step it leaves and ends at the base of its arrowhead; the arrowhead's tip
 * is on the ring, clear of the step it reaches, and its base is square to
 * the chord from its base to its tip, which is the ring's tangent half way
 * along the head.
 */
export function agentsRingGeometry(): AgentsRingGeometry {
  const nodes = {
    ready: at(ANGLES.ready),
    studio: at(ANGLES.studio),
    serve: at(ANGLES.serve),
  };
  const arcs = AGENTS_RING_STEPS.map((from, i): AgentsRingArc => {
    const to = AGENTS_RING_STEPS[(i + 1) % AGENTS_RING_STEPS.length];
    const a0 = ANGLES[from] + spanOf(NODE_RADIUS + START_GAP);
    // Clockwise is the growing angle: the step reached is 120 degrees on.
    const aTip = ANGLES[from] + 120 - spanOf(NODE_RADIUS + TIP_GAP);
    const aBase = aTip - spanOf(HEAD_LENGTH);
    const start = at(a0);
    const end = at(aBase);
    const tip = at(aTip);
    // The head's axis: from the middle of its base to its tip. Its base is square to it.
    const length = Math.hypot(tip.x - end.x, tip.y - end.y);
    const ux = (tip.x - end.x) / length;
    const uy = (tip.y - end.y) / length;
    const head: [Point, Point, Point] = [
      tip,
      { x: round(end.x - uy * HEAD_HALF_WIDTH), y: round(end.y + ux * HEAD_HALF_WIDTH) },
      { x: round(end.x + uy * HEAD_HALF_WIDTH), y: round(end.y - ux * HEAD_HALF_WIDTH) },
    ];
    return {
      from, to, start, end, tip, head,
      // Less than half a turn, clockwise on the screen: small arc, sweep 1.
      d: `M${start.x} ${start.y} A${RADIUS} ${RADIUS} 0 0 1 ${end.x} ${end.y}`,
    };
  });
  return { center: CENTER, radius: RADIUS, nodeRadius: NODE_RADIUS, nodes, arcs };
}

/** The inks of the ring, read from the palette: one hue a step, and the agent's. */
export const agentsRingInks = (p: ColorPalette): Record<AgentsRingStep | 'agent', string> => ({
  // Amber reads brown on a light ground: orange there.
  ready: p.isLight ? p.orange : p.amber,
  studio: p.violet,
  serve: p.blue,
  agent: p.glow,
});

/** Agent Ready's mark: a gauge, its needle past the middle. */
function Gauge({ x, y, ink }: { x: number; y: number; ink: string }) {
  const r = 16.5;
  // Where the dial starts, at 8 o'clock of its own centre; it ends at 4 o'clock.
  const ax = Math.cos(rad(150)) * r;
  const ay = Math.sin(rad(150)) * r;
  return (
    <g fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {/* The dial: 240 degrees, open at the bottom. */}
      <path d={`M${round(x + ax)} ${round(y + 4.5 + ay)} A${r} ${r} 0 1 1 ${round(x - ax)} ${round(y + 4.5 + ay)}`} />
      {[-150, -90, -30].map((tick) => {
        const c = Math.cos(rad(tick));
        const s = Math.sin(rad(tick));
        return (
          <line
            key={tick}
            x1={round(x + c * (r - 5.2))} y1={round(y + 4.5 + s * (r - 5.2))}
            x2={round(x + c * (r - 4.2))} y2={round(y + 4.5 + s * (r - 4.2))}
            strokeWidth="1.8" strokeOpacity="0.7"
          />
        );
      })}
      <line x1={x} y1={y + 4.5} x2={round(x + 8.4)} y2={round(y + 4.5 - 9)} />
      <circle cx={x} cy={y + 4.5} r="3" fill={ink} stroke="none" />
    </g>
  );
}

/** A four-pointed star, its sides drawn in. */
const star = (x: number, y: number, s: number) =>
  `M${x} ${round(y - s)} Q${round(x + s * 0.16)} ${round(y - s * 0.16)} ${round(x + s)} ${y} Q${round(x + s * 0.16)} ${round(y + s * 0.16)} ${x} ${round(y + s)} Q${round(x - s * 0.16)} ${round(y + s * 0.16)} ${round(x - s)} ${y} Q${round(x - s * 0.16)} ${round(y - s * 0.16)} ${x} ${round(y - s)} Z`;

/** Octicons' sparkle-fill, on its 24 grid: Agent Studio's mark everywhere. */
const SPARKLE_FILL =
  'M11.296 1.924c.24-.656 1.168-.656 1.408 0l.717 1.958a11.25 11.25 0 0 0 6.697 6.697l1.958.717c.657.24.657 1.168 0 1.408l-1.958.717a11.25 11.25 0 0 0-6.697 6.697l-.717 1.958c-.24.657-1.168.657-1.408 0l-.717-1.958a11.25 11.25 0 0 0-6.697-6.697l-1.958-.717c-.656-.24-.656-1.168 0-1.408l1.958-.717a11.25 11.25 0 0 0 6.697-6.697l.717-1.958Z';

/** Agent Studio's mark: the filled sparkle, as in the product's header. */
function Sparkle({ x, y, ink }: { x: number; y: number; ink: string }) {
  return <path d={SPARKLE_FILL} fill={ink} transform={`translate(${round(x - 15)} ${round(y - 15)}) scale(1.25)`} />;
}

/** Agent Server's mark: a server, two units in a rack. */
function Server({ x, y, ink }: { x: number; y: number; ink: string }) {
  return (
    <g fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {[-13.5, 2.5].map((top) => (
        <g key={top}>
          <rect x={x - 15} y={y + top} width="30" height="11" rx="3" />
          <circle cx={x - 9.5} cy={y + top + 5.5} r="1.7" fill={ink} stroke="none" />
          <line x1={x + 1} y1={y + top + 5.5} x2={x + 9.5} y2={y + top + 5.5} strokeOpacity="0.75" />
        </g>
      ))}
    </g>
  );
}

/** The shield, around 0,0: a point at the top, square shoulders, a point at the bottom. `k` scales it. */
const shield = (x: number, y: number, k = 1) => {
  const n = (dx: number, dy: number) => `${round(x + dx * k)} ${round(y + dy * k)}`;
  return `M${n(0, -35)} C${n(8, -28.5)} ${n(18, -25.5)} ${n(29, -25)} L${n(29, -2)} C${n(29, 17)} ${n(17, 28.5)} ${n(0, 36)} C${n(-17, 28.5)} ${n(-29, 17)} ${n(-29, -2)} L${n(-29, -25)} C${n(-18, -25.5)} ${n(-8, -28.5)} ${n(0, -35)} Z`;
};
/** Its right half: the facet in the shade. */
const shade = (x: number, y: number) => {
  const n = (dx: number, dy: number) => `${round(x + dx)} ${round(y + dy)}`;
  return `M${n(0, -35)} C${n(8, -28.5)} ${n(18, -25.5)} ${n(29, -25)} L${n(29, -2)} C${n(29, 17)} ${n(17, 28.5)} ${n(0, 36)} Z`;
};

/** The agent with a policy: a solid shield in two facets, a line inside its edge, the agent's spark cut in its heart. */
function PolicyShield({ x, y, ink, ground, clip, glint }: { x: number; y: number; ink: string; ground: string; clip: string; glint?: string }) {
  return (
    <g data-agents-ring-shield>
      <clipPath id={clip}><path d={shield(x, y)} /></clipPath>
      <path d={shield(x, y)} fill={ink} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <path d={shade(x, y)} fill="#000" opacity="0.14" />
      <path d={shield(x, y, 0.84)} fill="none" stroke={ground} strokeWidth="1.3" strokeOpacity="0.5" strokeLinejoin="round" />
      {glint ? (
        <g clipPath={`url(#${clip})`} aria-hidden="true">
          <path className={glint} d={`M${x - 62} ${y - 40} h13 l-20 80 h-13 Z`} fill="#fff" opacity="0.38" />
        </g>
      ) : null}
      <path d={star(x, round(y - 1), 16)} fill={ground} />
    </g>
  );
}

const MARKS = { ready: Gauge, studio: Sparkle, serve: Server } as const;

export type SvgAgentsRingProps = {
  /** The width, in pixels or any CSS length; the height follows. `width` is the same, and wins. */
  size?: number | string;
  width?: number | string;
  /** The step to emphasise, with the arc that leaves it; the two others recede. */
  active?: AgentsRingStep;
  /** A marker travels the ring, slowly, the agent's orbit turns and a glint crosses its shield. Off by default; still under `prefers-reduced-motion`. */
  animated?: boolean;
  /** Other words for the steps and the centre; an empty `policy` draws no second line. */
  labels?: Partial<Record<AgentsRingLabel, string>>;
  /** Other verbs under the steps; an empty string draws none. */
  verbs?: Partial<Record<AgentsRingStep, string>>;
  /** Where each step leads: a step with an address is a link, its node and its words. */
  hrefs?: Partial<Record<AgentsRingStep, string>>;
  /** Called when a step that is a link is followed: call `event.preventDefault()` to route it yourself. */
  onSelect?: (step: AgentsRingStep, event: MouseEvent<Element>) => void;
  /** The accessible name. */
  title?: string;
  palette?: ColorPalette;
  className?: string;
  style?: CSSProperties;
};

const GEOMETRY = agentsRingGeometry();

export function SvgAgentsRing({
  size,
  width,
  active,
  animated = false,
  labels,
  verbs,
  hrefs,
  onSelect,
  title = 'Ready, Studio, Serve: one loop around your agent',
  palette,
  className,
  style,
}: SvgAgentsRingProps = {}) {
  const auto = useColorPalette();
  const p = palette ?? auto;
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const ref = (name: string) => `agents-ring-${id}-${name}`;
  const ink = agentsRingInks(p);
  const words = { ...AGENTS_RING_LABELS, ...labels };
  const lines = { ...AGENTS_RING_VERBS, ...verbs };
  const { center, nodeRadius, nodes, arcs } = GEOMETRY;
  const linked = AGENTS_RING_STEPS.some((step) => hrefs?.[step]);
  /** How much a step, or the arc leaving it, shows: all of it, or receded behind the active one. */
  const shown = (step: AgentsRingStep) => (active && active !== step ? 0.34 : 1);
  const desc = `${words.ready}, ${words.studio} and ${words.serve} stand on a ring around the ${`${words.agent.toLowerCase()} ${words.policy}`.trim()}, with an arrow from each to the next and from ${words.serve} back to ${words.ready}.`;

  return (
    <svg
      viewBox={`0 0 ${AGENTS_RING_WIDTH} ${AGENTS_RING_HEIGHT}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: width ?? size ?? '100%', height: 'auto', display: 'block', overflow: 'visible', ...style }}
      // With links in it, it is a group a reader moves through; without, one image.
      role={linked ? 'group' : 'img'}
      aria-labelledby={`${ref('title')} ${ref('desc')}`}
      data-agents-ring={active ?? 'all'}
    >
      <title id={ref('title')}>{title}</title>
      <desc id={ref('desc')}>{desc}</desc>
      <defs>
        <LightBoostFilter />
        <style>{`
          @keyframes ${ref('k-turn')} { to { transform: rotate(360deg); } }
          .${ref('travel')} { transform-origin: ${center.x}px ${center.y}px; animation: ${ref('k-turn')} 14s linear infinite; }
          .${ref('orbit')} { transform-origin: ${center.x}px ${center.y}px; animation: ${ref('k-turn')} 48s linear infinite; }
          @keyframes ${ref('k-glint')} { 0%, 62% { transform: translateX(0); } 84%, 100% { transform: translateX(132px); } }
          .${ref('glint')} { animation: ${ref('k-glint')} 7s ease-in-out infinite; }
          .${ref('step')} { cursor: pointer; outline: none; }
          .${ref('step')} .${ref('halo')} { transition: opacity 160ms ease; }
          .${ref('step')}:hover .${ref('halo')}, .${ref('step')}:focus-visible .${ref('halo')} { opacity: ${p.isLight ? 0.09 : 0.3}; }
          .${ref('step')}:focus-visible .${ref('focus')} { opacity: 1; }
          @media (prefers-reduced-motion: reduce) {
            .${ref('travel')}, .${ref('orbit')}, .${ref('glint')} { animation: none; }
            .${ref('travel')}, .${ref('glint')} { display: none; }
            .${ref('step')} .${ref('halo')} { transition: none; }
          }
        `}</style>
        {arcs.map((arc) => (
          <linearGradient
            key={arc.from} id={ref(`arc-${arc.from}`)} gradientUnits="userSpaceOnUse"
            x1={arc.start.x} y1={arc.start.y} x2={arc.tip.x} y2={arc.tip.y}
          >
            <stop offset="0%" stopColor={ink[arc.from]} />
            <stop offset="100%" stopColor={ink[arc.to]} />
          </linearGradient>
        ))}
      </defs>

      <g filter={p.isLight ? 'url(#svgLightBoost)' : undefined}>
        {/* The agent's own orbit. */}
        <circle
          className={animated ? ref('orbit') : undefined}
          cx={center.x} cy={center.y} r="76"
          fill="none" stroke={ink.agent} strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="2 7" strokeLinecap="round"
        />

        {/* The three arcs, clockwise: each leaves its step in its ink and arrives in the next one's. */}
        {arcs.map((arc) => (
          <g key={arc.from} opacity={shown(arc.from)} data-arc={`${arc.from}-${arc.to}`}>
            <path d={arc.d} fill="none" stroke={`url(#${ref(`arc-${arc.from}`)})`} strokeWidth={active === arc.from ? 5.5 : 4.5} />
            <path
              d={`M${arc.head[0].x} ${arc.head[0].y} L${arc.head[1].x} ${arc.head[1].y} L${arc.head[2].x} ${arc.head[2].y} Z`}
              fill={ink[arc.to]} stroke={ink[arc.to]} strokeWidth="1.6" strokeLinejoin="round"
            />
          </g>
        ))}
      </g>

      {/* What travels the ring: a marker and its tail, passing behind each step. */}
      {animated ? (
        <g className={ref('travel')} aria-hidden="true" data-agents-ring-marker>
          {[0, 3.2, 6, 8.4].map((back, i) => {
            const point = at(-90 - back);
            return <circle key={back} cx={point.x} cy={point.y} r={5 - i * 0.9} fill={p.textLight} opacity={1 - i * 0.24} />;
          })}
        </g>
      ) : null}

      <g filter={p.isLight ? 'url(#svgLightBoost)' : undefined}>
        {/* The agent and its policy, in the centre: what the loop turns around. */}
        <circle cx={center.x} cy={center.y} r="66" fill={ink.agent} opacity={wash(p, 0.1)} />
        <PolicyShield
          x={center.x} y={center.y - 17} ink={ink.agent} ground={p.bgPanel}
          clip={ref('shield')} glint={animated ? ref('glint') : undefined}
        />
        <text
          x={center.x + 1.2} y={center.y + 37} fontFamily={MONO} fontSize="13" fontWeight="700" fill={ink.agent}
          textAnchor="middle" letterSpacing="2.4"
        >
          {words.agent.toUpperCase()}
        </text>
        {words.policy ? (
          <text
            x={center.x} y={center.y + 51} fontFamily={SANS} fontSize="11.2" fontWeight="600" fill={p.textLight}
            textAnchor="middle"
          >
            {words.policy}
          </text>
        ) : null}

        {/* The three steps: a node on the ring, its mark, its word and its verb. */}
        {AGENTS_RING_STEPS.map((step) => {
          const node = nodes[step];
          const Mark = MARKS[step];
          const above = step === 'ready';
          // Ready's words stand above its node, the two others' under theirs.
          // Under a node the words stand clear of the arc that passes there, and a little outward.
          const wordX = above ? node.x : node.x + (step === 'studio' ? 6 : -6);
          const wordY = above ? node.y - nodeRadius - (lines[step] ? 31 : 14) : node.y + nodeRadius + 42;
          const verbY = above ? node.y - nodeRadius - 12 : node.y + nodeRadius + 62;
          // The node's own ground, never receded: what travels the ring passes behind it.
          const disc = (
            <>
              <circle
                className={ref('halo')} cx={node.x} cy={node.y} r={nodeRadius + 9} fill={ink[step]}
                opacity={(active === step ? (p.isLight ? 0.09 : 0.3) : wash(p, 0.1)) * shown(step)}
              />
              <circle cx={node.x} cy={node.y} r={nodeRadius} fill={p.bgPanel} />
            </>
          );
          const body = (
            <>
              <circle cx={node.x} cy={node.y} r={nodeRadius} fill="none" stroke={ink[step]} strokeWidth={active === step ? 3.4 : 2.4} />
              <circle
                className={ref('focus')} cx={node.x} cy={node.y} r={nodeRadius + 5}
                fill="none" stroke={ink[step]} strokeWidth="2" strokeDasharray="3 4" opacity="0"
              />
              <Mark x={node.x} y={node.y} ink={ink[step]} />
              <text
                x={wordX} y={wordY} fontFamily={SANS} fontSize="28" fontWeight="700" fill={p.textLight}
                textAnchor="middle" letterSpacing="-0.4"
              >
                {words[step]}
              </text>
              {lines[step] ? (
                <text
                  x={wordX} y={verbY} fontFamily={MONO} fontSize="13" fontWeight="700" fill={ink[step]}
                  textAnchor="middle" letterSpacing="2.4"
                >
                  {lines[step].toUpperCase()}
                </text>
              ) : null}
            </>
          );
          const href = hrefs?.[step];
          return href ? (
            <a
              key={step} href={href} className={ref('step')} data-step={step}
              aria-label={lines[step] ? `${words[step]}: ${lines[step]}` : words[step]}
              onClick={onSelect ? (event) => onSelect(step, event) : undefined}
            >
              {disc}
              <g opacity={shown(step)}>{body}</g>
            </a>
          ) : (
            <g key={step} data-step={step}>
              {disc}
              <g opacity={shown(step)}>{body}</g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export default SvgAgentsRing;
