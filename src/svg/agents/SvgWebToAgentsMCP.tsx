/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * The web's traffic is moving to agents, as it does today: with no Company
 * Agent. Drawn as `SvgWebToAgents`, in the frame of the pain drawings, with no
 * number.
 *
 * From: a person goes to every website and every SaaS themselves, one trip
 * each. To: the person asks their Personal Agent, which reaches each system
 * itself, each in the protocol it speaks: the website over HTTP, the SaaS
 * over MCP, and the one company that has a Company Agent over Poppy.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Label, PainFrame } from '../pains/PainFrame';
import { CompanyAgent, FromPeople, Person, PlaceTile, ProtocolTag } from './parts';

/* ── To: the person, their agent, then every system, each reached on its own ── */
const USER = { x: 456, y: 194 };
const PERSONAL = { x: 536, y: 194 };
/** Each system, the protocol the agent reaches it in, and the width of that protocol's tag. */
const SYSTEMS: { x: number; y: number; kind: 'web' | 'saas' | 'company'; protocol: string; tag: number }[] = [
  { x: 722, y: 104, kind: 'web', protocol: 'HTTP', tag: 38 },
  { x: 722, y: 194, kind: 'saas', protocol: 'MCP', tag: 32 },
  { x: 722, y: 284, kind: 'company', protocol: 'POPPY', tag: 50 },
];

export function SvgWebToAgentsMCP({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      feature="Personal Agents"
      palette={palette}
      title="The web's traffic is moving to agents, each system in its own protocol"
      desc="On the left, a person goes to every website and every SaaS themselves, one trip each. On the right, the person asks their Personal Agent, which reaches each system itself in the protocol it speaks: a website over HTTP, a SaaS over MCP, and a Company Agent over Poppy."
    >
      {({ p, ink, motion }) => {
        const hop = `M${USER.x + 20} ${USER.y} L${PERSONAL.x - 26} ${PERSONAL.y}`;
        return (
          <g>
            <FromPeople ink={ink} p={p} />

            {/* ── To: the person asks once, their agent connects to each system ── */}
            <path d={hop} stroke={ink.answer} strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
            {SYSTEMS.map((t, i) => {
              // A Company Agent's window is wider than a place's tile: the link ends at its edge.
              const end = t.x - (t.kind === 'company' ? 42 : 22);
              const d = `M${PERSONAL.x + 26} ${PERSONAL.y} C${PERSONAL.x + 76} ${PERSONAL.y} ${end - 60} ${t.y} ${end} ${t.y}`;
              return (
                <g key={i}>
                  <path d={d} fill="none" stroke={ink.answer} strokeOpacity="0.8" strokeWidth="2" strokeDasharray="5 4" className={motion.march} />
                  <circle className={motion.travel} r="3.4" fill={ink.answer} style={{ offsetPath: `path('${d}')`, animationDelay: `${i * -1.6}s` }} />
                  {/* Half way along: the protocol the agent speaks to this system. */}
                  <ProtocolTag x={(PERSONAL.x + t.x + 4) / 2} y={(PERSONAL.y + t.y) / 2} w={t.tag} ink={ink.answer} p={p}>{t.protocol}</ProtocolTag>
                </g>
              );
            })}
            {SYSTEMS.map((t, i) =>
              t.kind === 'company' ? (
                <CompanyAgent key={`system-${i}`} x={t.x} y={t.y} ink={ink.ask} p={p} />
              ) : (
                <PlaceTile key={`system-${i}`} kind={t.kind} x={t.x} y={t.y} ink={t.kind === 'web' ? ink.second : ink.third} p={p} />
              ),
            )}
            <Label x={742} y={72} ink={ink.second} anchor="end" size={10}>WEBSITE</Label>
            <Label x={742} y={162} ink={ink.third} anchor="end" size={10}>SAAS</Label>

            <Person x={USER.x} y={USER.y} r={20} ink={ink.fourth} p={p} />
            <Label x={USER.x} y={USER.y + 46} ink={ink.fourth} size={10}>YOU</Label>

            <Agent x={PERSONAL.x} y={PERSONAL.y} r={24} ink={ink.answer} p={p} />
            <Label x={PERSONAL.x} y={PERSONAL.y + 46} ink={ink.answer} size={10}>PERSONAL</Label>
            <Label x={PERSONAL.x} y={PERSONAL.y + 59} ink={ink.answer} size={10}>AGENT</Label>

            <Label x={432} y={372} ink={ink.answer} anchor="start" size={10}>TO · YOUR AGENT CALLS EACH SYSTEM</Label>
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgWebToAgentsMCP;
