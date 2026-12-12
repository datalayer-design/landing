/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * One Company Agent, and everyone who reaches it: a star with the agent at
 * its centre and one spoke per client, each spoke tagged with the protocol it
 * speaks. Drawn in the frame of the pain drawings, without the seam: it is
 * not read left to right.
 *
 * - WEB: a person, in the browser;
 * - API: a machine, calling it;
 * - MCP: another agent, using it as an MCP server;
 * - POPPY: a Personal Agent, with its person behind it;
 * - A2A: another Company Agent.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Label, PainFrame, Panel, wash } from '../pains/PainFrame';
import { CompanyAgent, Person, ProtocolTag } from './parts';

type Point = { x: number; y: number };

/** The Company Agent at the centre, and the half size of its window, where the spokes end. */
const CENTER: Point = { x: 400, y: 186 };
const HALF = { w: 44, h: 48 };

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

/** A spoke's ends: from the client's edge to the edge of the centre's window. */
function spoke(from: Point, reach: number): { a: Point; b: Point } {
  const dx = CENTER.x - from.x;
  const dy = CENTER.y - from.y;
  const len = Math.hypot(dx, dy);
  const t = Math.min(HALF.w / Math.abs(dx || 1e-6), HALF.h / Math.abs(dy || 1e-6));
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

const CLIENTS: Client[] = [
  { key: 'web', protocol: 'WEB', tag: 38, at: { x: 126, y: 96 }, reach: 30 },
  { key: 'api', protocol: 'API', tag: 34, at: { x: 126, y: 200 }, reach: 30 },
  { key: 'mcp', protocol: 'MCP', tag: 36, at: { x: 126, y: 304 }, reach: 30 },
  { key: 'poppy', protocol: 'POPPY', tag: 50, at: { x: 628, y: 106 }, reach: 30 },
  { key: 'a2a', protocol: 'A2A', tag: 36, at: { x: 670, y: 280 }, reach: 50 },
];

export function SvgCompanyAgents({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      feature="Company Agents"
      palette={palette}
      seam={false}
      title="One Company Agent, reached every way"
      desc="A Company Agent at the centre, and everyone who reaches it, each over its own protocol: a person in the browser over the web, a machine over an API, another agent over MCP, a Personal Agent with its person behind it over Poppy, and another Company Agent over A2A."
    >
      {({ p, ink, motion }) => {
        const inks: Record<string, string> = {
          web: ink.fourth,
          api: ink.third,
          mcp: ink.pain,
          poppy: ink.answer,
          a2a: ink.ask,
        };
        const personal = CLIENTS.find(c => c.key === 'poppy')!.at;
        const owner = { x: personal.x + 82, y: personal.y };
        return (
          <g>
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

            {/* The Personal Agent, and the person it works for, behind it. */}
            <path d={`M${personal.x + 26} ${personal.y} L${owner.x - 20} ${owner.y}`} stroke={inks.web} strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
            <Agent x={personal.x} y={personal.y} r={24} ink={inks.poppy} p={p} />
            <Label x={personal.x} y={personal.y + 44} ink={inks.poppy} size={10}>PERSONAL</Label>
            <Label x={personal.x} y={personal.y + 57} ink={inks.poppy} size={10}>AGENT</Label>
            <Person x={owner.x} y={owner.y} r={18} ink={inks.web} p={p} />
            <Label x={owner.x} y={owner.y + 38} ink={inks.web} size={10}>USER</Label>

            {/* Another Company Agent. */}
            <CompanyAgent x={CLIENTS[4].at.x} y={CLIENTS[4].at.y} ink={inks.a2a} p={p} />

            {/* ── The centre: the Company Agent everyone reaches ── */}
            <circle cx={CENTER.x} cy={CENTER.y} r="78" fill={ink.second} opacity={wash(p, 0.07)} />
            <CompanyAgent x={CENTER.x} y={CENTER.y} ink={ink.second} p={p} />

            <Label x={CENTER.x} y={372} ink={ink.second} size={10}>ONE AGENT · EVERY CLIENT · ITS OWN PROTOCOL</Label>
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgCompanyAgents;
