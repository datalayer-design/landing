/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * One Agent Service, and everyone who reaches it: a star with the agent at
 * its centre and one spoke per client, each spoke tagged with the protocol it
 * speaks. Drawn in the frame of the pain drawings, without the seam: it is
 * not read left to right.
 *
 * - WEB: a person, in the browser;
 * - API: a machine, calling it;
 * - MCP: another agent, using it as an MCP server;
 * - POPPY: a Personal Agent, with its person behind it (and PACT, UCP, ACP, TAP);
 * - A2A: another Company Agent.
 *
 * The Agent Service stands inside its Shield, which every spoke reaches
 * first. Above the Shield, the Company Administrator, who manages the agent;
 * below it, the Assets it works from: web, artifacts, logic, compute. These
 * three are the company's own, drawn in the Agent Service's ink; each client
 * is drawn in the ink of its protocol.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Label, PainFrame, Panel, wash } from '../pains/PainFrame';
import { CompanyAgent, Person, ProtocolTag } from './parts';

type Point = { x: number; y: number };

/** The Agent Service at the centre. */
const CENTER: Point = { x: 400, y: 196 };

/** Its Shield: half its width, the crest at its top, where its sides end, its tip. */
const SHIELD = { x: 400, w: 78, top: 112, side: 228, tip: 306 };

/** The Shield's outline: a crest rising to the middle, straight sides, a tip. */
function shieldPath(): string {
  const { x, w, top, side, tip } = SHIELD;
  return [
    `M${x - w} ${top + 12}`,
    `C${x - w / 2} ${top + 12} ${x - 16} ${top + 6} ${x} ${top}`,
    `C${x + 16} ${top + 6} ${x + w / 2} ${top + 12} ${x + w} ${top + 12}`,
    `L${x + w} ${side}`,
    `C${x + w} ${side + 38} ${x + 34} ${tip - 18} ${x} ${tip}`,
    `C${x - 34} ${tip - 18} ${x - w} ${side + 38} ${x - w} ${side}`,
    'Z',
  ].join(' ');
}

/** A tiny gear: the Administrator's mark. */
function Gear({ x, y, ink, p }: { x: number; y: number; ink: string; p: ColorPalette }) {
  return (
    <g>
      <circle cx={x} cy={y} r="8" fill={p.bgPanel} stroke={ink} strokeWidth="1.3" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <line
            key={i}
            x1={x + Math.cos(a) * 3.4} y1={y + Math.sin(a) * 3.4}
            x2={x + Math.cos(a) * 5.4} y2={y + Math.sin(a) * 5.4}
            stroke={ink} strokeWidth="1.6" strokeLinecap="round"
          />
        );
      })}
      <circle cx={x} cy={y} r="2.6" fill="none" stroke={ink} strokeWidth="1.3" />
    </g>
  );
}

/** The Company Administrator: a person with a gear, and the controls they set. */
function Administrator({ ink, p, motion }: { ink: string; p: ColorPalette; motion: string }) {
  const box = { x: 332, y: 32, w: 136, h: 54 };
  const person = { x: 368, y: 63 };
  return (
    <g>
      <rect x={box.x - 6} y={box.y - 6} width={box.w + 12} height={box.h + 12} rx="12" fill={ink} opacity={wash(p, 0.08)} />
      <Panel x={box.x} y={box.y} w={box.w} h={box.h} ink={ink} p={p} strokeOpacity={0.9} rx={10} />
      <Person x={person.x} y={person.y} r={15} ink={ink} p={p} />
      <Gear x={person.x + 13} y={person.y + 11} ink={ink} p={p} />
      {/* The controls: three sliders, each set somewhere of its own. */}
      {[0.7, 0.3, 0.55].map((at, i) => {
        const y = box.y + 22 + i * 9;
        const x0 = 400;
        const x1 = 452;
        return (
          <g key={i}>
            <line x1={x0} y1={y} x2={x1} y2={y} stroke={ink} strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
            <line x1={x0} y1={y} x2={x0 + (x1 - x0) * at} y2={y} stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
            <circle className={i === 1 ? motion : undefined} cx={x0 + (x1 - x0) * at} cy={y} r="2.8" fill={p.bgPanel} stroke={ink} strokeWidth="1.4" />
          </g>
        );
      })}
      <ProtocolTag x={400} y={box.y} w={104} ink={ink} p={p}>ADMINISTRATOR</ProtocolTag>
    </g>
  );
}

type AssetKind = 'web' | 'artifacts' | 'logic' | 'compute';

/** One of the Assets: its web (a globe), its artifacts (a stack of pages), its logic (a small graph), its
 *  compute (a chip). */
function Asset({ kind, x, y, ink, p }: { kind: AssetKind; x: number; y: number; ink: string; p: ColorPalette }) {
  const stroke = { fill: 'none', stroke: ink, strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (kind === 'artifacts') {
    return (
      <g>
        {/* The page behind, offset, then the page in front with its corner folded. */}
        <path d={`M${x - 5} ${y - 12} h9 l5 5 v13`} {...stroke} strokeOpacity="0.55" />
        <path d={`M${x - 9} ${y - 8} h9 l5 5 v14 h-14 Z`} fill={p.bgPanel} stroke={ink} strokeWidth={1.5} strokeLinejoin="round" />
        <path d={`M${x} ${y - 8} v5 h5`} {...stroke} />
        <path d={`M${x - 6} ${y + 2} h8 M${x - 6} ${y + 6} h5`} {...stroke} strokeOpacity="0.7" />
      </g>
    );
  }
  if (kind === 'web') {
    return (
      <g>
        {/* A globe: its rim, a meridian, its equator and two parallels. */}
        <circle cx={x} cy={y} r="10" {...stroke} />
        <ellipse cx={x} cy={y} rx="4.4" ry="10" {...stroke} strokeOpacity="0.8" />
        <path d={`M${x - 10} ${y} H${x + 10}`} {...stroke} strokeOpacity="0.8" />
        <path d={`M${x - 8.4} ${y - 5.2} H${x + 8.4} M${x - 8.4} ${y + 5.2} H${x + 8.4}`} {...stroke} strokeOpacity="0.55" />
      </g>
    );
  }
  if (kind === 'logic') {
    return (
      <g>
        <path d={`M${x - 8} ${y - 6} L${x} ${y + 7} L${x + 8} ${y - 6} M${x - 8} ${y - 6} H${x + 8}`} {...stroke} strokeOpacity="0.7" />
        <circle cx={x - 8} cy={y - 6} r="3" fill={ink} />
        <circle cx={x + 8} cy={y - 6} r="3" fill={ink} />
        <rect x={x - 3.2} y={y + 3.8} width="6.4" height="6.4" rx="1.2" transform={`rotate(45 ${x} ${y + 7})`} fill={ink} />
      </g>
    );
  }
  return (
    <g>
      {/* A chip: its die, its core, three pins a side. */}
      {[-4.5, 0, 4.5].map(d => (
        <path
          key={d}
          d={`M${x + d} ${y - 11} v3 M${x + d} ${y + 8} v3 M${x - 11} ${y + d} h3 M${x + 8} ${y + d} h3`}
          {...stroke} strokeWidth={1.3}
        />
      ))}
      <rect x={x - 8} y={y - 8} width="16" height="16" rx="2.5" {...stroke} />
      <rect x={x - 3.5} y={y - 3.5} width="7" height="7" rx="1" fill={ink} />
    </g>
  );
}

/** What the web of the Assets is: the sites the agent reads and writes. */
const WEB_DETAILS = ['REACT.JS', 'WORDPRESS', 'DOCS'];

/** The Assets: what the agent works from, four of a kind. */
function Assets({ ink, muted, p }: { ink: string; muted: string; p: ColorPalette }) {
  const box = { x: 266, y: 332, w: 268, h: 52 };
  const cells: { kind: AssetKind; label: string }[] = [
    { kind: 'web', label: 'WEB' },
    { kind: 'artifacts', label: 'ARTIFACTS' },
    { kind: 'logic', label: 'LOGIC' },
    { kind: 'compute', label: 'COMPUTE' },
  ];
  const cell = box.w / cells.length;
  return (
    <g>
      <rect x={box.x - 6} y={box.y - 6} width={box.w + 12} height={box.h + 12} rx="12" fill={ink} opacity={wash(p, 0.08)} />
      <Panel x={box.x} y={box.y} w={box.w} h={box.h} ink={ink} p={p} strokeOpacity={0.9} rx={10} />
      {cells.map((c, i) => {
        const x = box.x + cell * (i + 0.5);
        return (
          <g key={c.kind}>
            <Asset kind={c.kind} x={x} y={box.y + 23} ink={ink} p={p} />
            <Label x={x} y={box.y + 45} ink={muted} size={8}>{c.label}</Label>
            {i > 0 ? (
              <line x1={box.x + cell * i} y1={box.y + 12} x2={box.x + cell * i} y2={box.y + 46} stroke={ink} strokeOpacity="0.25" strokeWidth="1" />
            ) : null}
          </g>
        );
      })}
      <ProtocolTag x={400} y={box.y} w={62} ink={ink} p={p}>ASSETS</ProtocolTag>

      {/* The web it works from, out of its own cell: the sites it reads and writes. */}
      <path d={`M${box.x - 10} ${box.y + 23} H${box.x - 34}`} stroke={ink} strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" />
      <path d={`M${box.x - 29} ${box.y + 19} L${box.x - 34} ${box.y + 23} L${box.x - 29} ${box.y + 27}`} fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {WEB_DETAILS.map((d, i) => (
        <Label key={d} x={box.x - 40} y={box.y + 14 + i * 11} ink={muted} anchor="end" size={8}>{d}</Label>
      ))}
    </g>
  );
}

/** A machine: a server of two units, each with its lights. */
function Machine({ x, y, ink, p }: { x: number; y: number; ink: string; p: ColorPalette }) {
  return (
    <g>
      <circle cx={x} cy={y} r="28" fill={ink} opacity={wash(p, 0.08)} />
      <Panel x={x - 22} y={y - 21} w={44} h={42} ink={ink} p={p} strokeOpacity={0.9} rx={6} />
      {[-10.5, 10.5].map(dy => (
        <g key={dy}>
          <rect x={x - 15} y={y + dy - 6} width="30" height="12" rx="3" fill="none" stroke={ink} strokeWidth="1.3" strokeOpacity="0.8" />
          <rect x={x - 11} y={y + dy - 1.5} width="12" height="3" rx="1.5" fill={ink} opacity="0.5" />
          <circle cx={x + 6} cy={y + dy} r="1.6" fill={ink} />
          <circle cx={x + 10.5} cy={y + dy} r="1.6" fill={ink} opacity="0.5" />
        </g>
      ))}
    </g>
  );
}

/** A spoke's ends: from the client's edge to the side of the Shield, where everything reaching the agent arrives. */
function spoke(from: Point, reach: number): { a: Point; b: Point } {
  const dx = CENTER.x - from.x;
  const dy = CENTER.y - from.y;
  const len = Math.hypot(dx, dy);
  const t = SHIELD.w / Math.abs(dx || 1e-6);
  return {
    a: { x: from.x + (dx / len) * reach, y: from.y + (dy / len) * reach },
    b: { x: CENTER.x - dx * t, y: CENTER.y - dy * t },
  };
}

type Client = {
  key: string;
  protocol: string;
  /** The width of the protocol's tag. */
  tag: number;
  at: Point;
  /** How far from the client's centre its spoke starts. */
  reach: number;
};

/**
 * The other protocols a person's own agent reaches a business by, beside Poppy:
 * PACT (whom it represents, what it may do), UCP and ACP (buying only what the
 * person approved), TAP (a trusted agent at checkout). Tags over its spoke.
 */
const PERSONAL_ALSO: { protocol: string; tag: number; at: Point }[] = [
  { protocol: 'PACT', tag: 40, at: { x: 247, y: 86 } },
  { protocol: 'UCP', tag: 34, at: { x: 291, y: 86 } },
  { protocol: 'ACP', tag: 34, at: { x: 247, y: 106 } },
  { protocol: 'TAP', tag: 34, at: { x: 291, y: 106 } },
];

const CLIENTS: Client[] = [
  { key: 'web', protocol: 'WEB', tag: 38, at: { x: 674, y: 96 }, reach: 30 },
  { key: 'api', protocol: 'API', tag: 34, at: { x: 126, y: 200 }, reach: 30 },
  { key: 'mcp', protocol: 'MCP', tag: 36, at: { x: 126, y: 304 }, reach: 30 },
  { key: 'poppy', protocol: 'POPPY', tag: 50, at: { x: 172, y: 106 }, reach: 30 },
  { key: 'a2a', protocol: 'A2A', tag: 36, at: { x: 670, y: 280 }, reach: 50 },
];

export function SvgAgents3({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      feature="Agent Service"
      palette={palette}
      seam={false}
      title="One Agent Service, behind its Shield, reached every way"
      desc="An Agent Service at the centre, inside its Shield, and everyone who reaches it, each over its own protocol: a person in the browser over the web, a machine over an API, another agent over MCP, a Personal Agent with its person behind it over Poppy, and over PACT, UCP, ACP and TAP at the businesses that speak those, and another Company Agent over A2A. Above the Shield, the Company Administrator manages the agent; below it, the Assets it works from: the web (React.js, WordPress, docs), artifacts, logic and compute."
    >
      {({ p, ink, motion, ref }) => {
        const inks: Record<string, string> = {
          web: ink.fourth,
          api: ink.third,
          mcp: ink.pain,
          poppy: ink.answer,
          a2a: ink.ask,
        };
        const company = ink.second;
        const personal = CLIENTS.find(c => c.key === 'poppy')!.at;
        const owner = { x: personal.x - 82, y: personal.y };
        const shield = shieldPath();
        const middle = (SHIELD.top + SHIELD.tip) / 2;
        /* The company's own links: the Administrator down to the Shield, the Shield down to its Assets. */
        const manages = `M400 86 L400 ${SHIELD.top - 9}`;
        const uses = `M400 ${SHIELD.tip + 2} L400 324`;
        return (
          <g>
            <defs>
              <linearGradient id={ref('shield')} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={company} stopOpacity={p.isLight ? 0.05 : 0.18} />
                <stop offset="100%" stopColor={company} stopOpacity={p.isLight ? 0.01 : 0.03} />
              </linearGradient>
            </defs>

            {/* ── The spokes, under everything: both ways, the protocol on each ── */}
            {CLIENTS.map((c, i) => {
              const { a, b } = spoke(c.at, c.reach);
              const out = `M${a.x} ${a.y} L${b.x} ${b.y}`;
              const back = `M${b.x} ${b.y} L${a.x} ${a.y}`;
              const k = inks[c.key];
              return (
                <g key={c.key}>
                  <path d={out} fill="none" stroke={k} strokeOpacity="0.8" strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" className={motion.march} />
                  <circle className={motion.travel} r="3.2" fill={k} style={{ offsetPath: `path('${out}')`, animationDelay: `${i * -0.9}s` }} />
                  <circle className={motion.travel} r="2.6" fill={k} opacity="0.7" style={{ offsetPath: `path('${back}')`, animationDelay: `${-1.8 - i * 0.9}s` }} />
                  <ProtocolTag x={(a.x + b.x) / 2} y={(a.y + b.y) / 2} w={c.tag} ink={k} p={p}>{c.protocol}</ProtocolTag>
                </g>
              );
            })}

            {/* The Personal Agent's other protocols, over its spoke: the same reach, other businesses' terms. */}
            <g opacity="0.92" data-personal-protocols="">
              <path d="M269 116 L269 131" stroke={inks.poppy} strokeOpacity="0.6" strokeWidth="1.2" strokeDasharray="2 2" />
              {PERSONAL_ALSO.map(t => (
                <ProtocolTag key={t.protocol} x={t.at.x} y={t.at.y} w={t.tag} ink={inks.poppy} p={p}>{t.protocol}</ProtocolTag>
              ))}
            </g>

            {/* ── The clients ── */}
            {(() => {
              const web = CLIENTS[0].at;
              return (
                <g>
                  <Person x={web.x} y={web.y} r={22} ink={inks.web} p={p} />
                  <Label x={web.x} y={web.y + 42} ink={inks.web} size={10}>USER</Label>
                </g>
              );
            })()}
            {(() => {
              const api = CLIENTS[1].at;
              return (
                <g>
                  <Machine x={api.x} y={api.y} ink={inks.api} p={p} />
                  <Label x={api.x} y={api.y + 42} ink={inks.api} size={10}>MACHINE</Label>
                </g>
              );
            })()}
            {(() => {
              const mcp = CLIENTS[2].at;
              return (
                <g>
                  <Agent x={mcp.x} y={mcp.y} r={22} ink={inks.mcp} p={p} />
                  <Label x={mcp.x} y={mcp.y + 42} ink={inks.mcp} size={10}>AGENT</Label>
                </g>
              );
            })()}

            {/* The Personal Agent, on the left, and the person it works for, behind it (swapped with the web's user, the user, 12 December 2026). */}
            <path d={`M${personal.x - 26} ${personal.y} L${owner.x + 20} ${owner.y}`} stroke={inks.web} strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
            <Agent x={personal.x} y={personal.y} r={24} ink={inks.poppy} p={p} />
            <Label x={personal.x} y={personal.y + 44} ink={inks.poppy} size={10}>PERSONAL</Label>
            <Label x={personal.x} y={personal.y + 57} ink={inks.poppy} size={10}>AGENT</Label>
            <Person x={owner.x} y={owner.y} r={18} ink={inks.web} p={p} />
            <Label x={owner.x} y={owner.y + 38} ink={inks.web} size={10}>USER</Label>

            {/* Another Company Agent. */}
            <CompanyAgent x={CLIENTS[4].at.x} y={CLIENTS[4].at.y} ink={inks.a2a} p={p} />

            {/* ── The company's own: its Administrator, its Shield and its agent, its Assets ── */}
            <path d={manages} stroke={company} strokeOpacity="0.8" strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" className={motion.march} />
            <path d={`M395 ${SHIELD.top - 15} l5 6 l5 -6`} fill="none" stroke={company} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle className={motion.travel} r="2.8" fill={company} style={{ offsetPath: `path('${manages}')`, animationDelay: '-0.6s' }} />
            <Label x={410} y={SHIELD.top - 14} ink={ink.muted} anchor="start" size={8}>MANAGES</Label>

            <path d={uses} stroke={company} strokeOpacity="0.8" strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" className={motion.march} />
            <circle className={motion.travel} r="2.8" fill={company} style={{ offsetPath: `path('M400 324 L400 ${SHIELD.tip + 2}')`, animationDelay: '-1.2s' }} />
            <Label x={410} y={320} ink={ink.muted} anchor="start" size={8}>WORKS FROM</Label>

            <Administrator ink={company} p={p} motion={motion.breathe} />
            <Assets ink={company} muted={ink.muted} p={p} />

            {/* The Shield: everything reaching the agent arrives at its edge first. */}
            <path d={shield} fill={p.bg} />
            <path d={shield} fill={`url(#${ref('shield')})`} stroke={company} strokeOpacity="0.9" strokeWidth="2" strokeLinejoin="round" />
            <path
              d={shield}
              className={motion.breathe}
              transform={`translate(${SHIELD.x} ${middle}) scale(0.9) translate(${-SHIELD.x} ${-middle})`}
              fill="none" stroke={company} strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="2 5" strokeLinecap="round"
            />
            <CompanyAgent x={CENTER.x} y={CENTER.y} ink={company} p={p} label={['AGENT', 'SERVICE']} />
            <ProtocolTag x={SHIELD.x} y={SHIELD.top + 2} w={62} ink={company} p={p}>SHIELD</ProtocolTag>
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgAgents3;
