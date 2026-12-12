/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * The web's traffic is moving to agents. Drawn in the frame of the pain
 * drawings, read left to right, with no number: it is not one of the twelve.
 *
 * From: a person goes to every website and every SaaS themselves, one trip
 * each. To: the person asks their Personal Agent, which asks two Agent
 * Services: the first goes to its one website, the second to its website and
 * its two SaaS. The two Agent Services also ask each other.
 *
 * Each link between agents carries the name of its protocol, on a tag set on
 * the line: Poppy between the Personal Agent and an Agent Service, A2A between
 * the two Agent Services.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Label, PainFrame } from '../pains/PainFrame';
import { CompanyAgent, FromPeople, Person, PlaceTile, ProtocolTag, type Place } from './parts';

/* ── To: the person, their agent, two companies' agents, then each company's places ── */
const USER = { x: 444, y: 194 };
const PERSONAL = { x: 504, y: 194 };
/** Two Agent Services, one above the other: the first has one website, the second a website and two SaaS. */
const COMPANIES: { x: number; y: number; places: { x: number; y: number; kind: Place }[] }[] = [
  { x: 638, y: 108, places: [{ x: 750, y: 108, kind: 'web' }] },
  {
    x: 638, y: 268, places: [
      { x: 750, y: 206, kind: 'web' },
      { x: 750, y: 272, kind: 'saas' },
      { x: 750, y: 322, kind: 'saas' },
    ],
  },
];

export function SvgWebToAgents({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      feature="Personal Agent & Agent Services"
      palette={palette}
      title="The web's traffic is moving to agents"
      desc="On the left, a person goes to every website and every SaaS themselves, one trip each. On the right, the person asks their Personal Agent, which asks two Agent Services: the first goes to its website, the second to its website and its two SaaS. The Personal Agent and each Agent Service speak Poppy; the two Agent Services also ask each other, in A2A."
    >
      {({ p, ink, motion }) => {
        const inks = [ink.second, ink.third];
        const hop = `M${USER.x + 20} ${USER.y} L${PERSONAL.x - 26} ${PERSONAL.y}`;
        return (
          <g>
            <FromPeople ink={ink} p={p} />

            {/* ── To: the person asks once, the agents make the trips ── */}
            <path d={hop} stroke={ink.answer} strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
            {COMPANIES.map((c, i) => {
              const handoff = `M${PERSONAL.x + 26} ${PERSONAL.y} C${PERSONAL.x + 56} ${PERSONAL.y} ${c.x - 66} ${c.y} ${c.x - 36} ${c.y}`;
              return (
                <g key={`handoff-${i}`}>
                  <path d={handoff} fill="none" stroke={ink.answer} strokeOpacity="0.8" strokeWidth="2" strokeDasharray="5 4" className={motion.march} />
                  <circle className={motion.travel} r="3.4" fill={ink.answer} style={{ offsetPath: `path('${handoff}')`, animationDelay: `${i * -2.4}s` }} />
                  {/* Half way along the handoff: the protocol the two agents speak. */}
                  <ProtocolTag x={(PERSONAL.x + c.x - 10) / 2} y={(PERSONAL.y + c.y) / 2} w={46} ink={ink.answer} p={p}>POPPY</ProtocolTag>
                  {c.places.map((t, j) => {
                    const d = `M${c.x + 34} ${c.y} C${c.x + 60} ${c.y} ${t.x - 48} ${t.y} ${t.x - 22} ${t.y}`;
                    return (
                      <g key={j}>
                        <path d={d} fill="none" stroke={inks[i]} strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="5 4" className={motion.march} />
                        <circle className={motion.travel} r="3" fill={inks[i]} style={{ offsetPath: `path('${d}')`, animationDelay: `${-0.9 - (i + j) * 1.1}s` }} />
                      </g>
                    );
                  })}
                </g>
              );
            })}
            {/* The two Agent Services also ask each other, agent to agent. */}
            {(() => {
              const [first, second] = COMPANIES;
              const LINK = 30;
              const between = `M${first.x + LINK} ${first.y + 36} L${second.x + LINK} ${second.y - 40}`;
              return (
                <g>
                  <path d={between} fill="none" stroke={ink.ask} strokeOpacity="0.85" strokeWidth="1.8" strokeDasharray="5 4" className={motion.march} />
                  <circle className={motion.travel} r="3" fill={ink.ask} style={{ offsetPath: `path('${between}')`, animationDelay: '-1.6s' }} />
                  <path d={`M${first.x + LINK - 5} ${first.y + 44} l5 -6 l5 6`} fill="none" stroke={ink.ask} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={`M${second.x + LINK - 5} ${second.y - 48} l5 6 l5 -6`} fill="none" stroke={ink.ask} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <ProtocolTag x={first.x + LINK} y={(first.y + second.y) / 2 + 13} w={32} ink={ink.ask} p={p}>A2A</ProtocolTag>
                </g>
              );
            })()}
            {COMPANIES.map((c, i) => (
              <g key={`company-${i}`}>
                {c.places.map((t, j) => (
                  <PlaceTile key={j} kind={t.kind} x={t.x} y={t.y} ink={inks[i]} p={p} />
                ))}
                <CompanyAgent x={c.x} y={c.y} ink={inks[i]} p={p} label={['AGENT', 'SERVICE']} />
              </g>
            ))}
            <Label x={770} y={80} ink={ink.second} anchor="end" size={10}>WEBSITE</Label>
            <Label x={770} y={178} ink={ink.third} anchor="end" size={10}>WEBSITE</Label>
            <Label x={770} y={243} ink={ink.third} anchor="end" size={10}>SAAS</Label>

            <Person x={USER.x} y={USER.y} r={20} ink={ink.fourth} p={p} />
            <Label x={USER.x} y={USER.y + 46} ink={ink.fourth} size={10}>YOU</Label>

            <Agent x={PERSONAL.x} y={PERSONAL.y} r={24} ink={ink.answer} p={p} />
            <Label x={PERSONAL.x} y={PERSONAL.y + 46} ink={ink.answer} size={10}>PERSONAL</Label>
            <Label x={PERSONAL.x} y={PERSONAL.y + 59} ink={ink.answer} size={10}>AGENT</Label>

            <Label x={432} y={372} ink={ink.answer} anchor="start" size={10}>TO · AGENTS ASK AGENTS</Label>
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgWebToAgents;
