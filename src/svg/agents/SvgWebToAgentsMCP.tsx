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
 * each. To: the person asks their Personal Agent, which connects to each
 * system itself, a website and two SaaS, one MCP connection each. Nothing
 * stands in front of them for the company.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Label, PainFrame } from '../pains/PainFrame';
import { FromPeople, Person, PlaceTile, ProtocolTag, type Place } from './parts';

/* ── To: the person, their agent, then every system, each reached on its own ── */
const USER = { x: 456, y: 194 };
const PERSONAL = { x: 536, y: 194 };
const SYSTEMS: { x: number; y: number; kind: Place }[] = [
  { x: 722, y: 104, kind: 'web' },
  { x: 722, y: 194, kind: 'saas' },
  { x: 722, y: 284, kind: 'saas' },
];

export function SvgWebToAgentsMCP({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      feature="Personal Agents over MCP"
      palette={palette}
      title="The web's traffic is moving to agents, one MCP connection per system"
      desc="On the left, a person goes to every website and every SaaS themselves, one trip each. On the right, the person asks their Personal Agent, which connects to a website and two SaaS itself, over MCP, one connection each. No Company Agent stands in front of them."
    >
      {({ p, ink, motion }) => {
        const hop = `M${USER.x + 20} ${USER.y} L${PERSONAL.x - 26} ${PERSONAL.y}`;
        return (
          <g>
            <FromPeople ink={ink} p={p} />

            {/* ── To: the person asks once, their agent connects to each system ── */}
            <path d={hop} stroke={ink.answer} strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
            {SYSTEMS.map((t, i) => {
              const d = `M${PERSONAL.x + 26} ${PERSONAL.y} C${PERSONAL.x + 76} ${PERSONAL.y} ${t.x - 82} ${t.y} ${t.x - 22} ${t.y}`;
              return (
                <g key={i}>
                  <path d={d} fill="none" stroke={ink.answer} strokeOpacity="0.8" strokeWidth="2" strokeDasharray="5 4" className={motion.march} />
                  <circle className={motion.travel} r="3.4" fill={ink.answer} style={{ offsetPath: `path('${d}')`, animationDelay: `${i * -1.6}s` }} />
                  {/* Half way along: the protocol the agent speaks to this system. */}
                  <ProtocolTag x={(PERSONAL.x + t.x + 4) / 2} y={(PERSONAL.y + t.y) / 2} w={32} ink={ink.answer} p={p}>MCP</ProtocolTag>
                </g>
              );
            })}
            {SYSTEMS.map((t, i) => (
              <PlaceTile key={`system-${i}`} kind={t.kind} x={t.x} y={t.y} ink={t.kind === 'web' ? ink.second : ink.third} p={p} />
            ))}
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
