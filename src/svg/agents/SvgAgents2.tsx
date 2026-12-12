/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * The web's traffic is moving to agents. Drawn in the frame of the pain
 * drawings with no number, no seam and no "from" half: the whole width is the
 * agents'.
 *
 * The person asks their Personal Agent, which asks two Agent Services: the
 * first goes to its one website, the second to its website and its two SaaS.
 * The two Agent Services also ask each other.
 *
 * Each link between agents carries the name of its protocol, on a tag set on
 * the line: Poppy between the Personal Agent and an Agent Service, A2A between
 * the two Agent Services.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Label, PainFrame } from '../pains/PainFrame';
import { CompanyAgent, Person, PlaceTile, ProtocolTag, type Place } from './parts';

/* ── The person, their agent, two Agent Services, then each one's places, across the whole width ── */
const USER = { x: 110, y: 194 };
const PERSONAL = { x: 236, y: 194 };
/** The radii of the person and of their agent. */
const USER_R = 24;
const PERSONAL_R = 30;
/** Two Agent Services, one above the other: the first has one website, the second a website and two SaaS. */
const COMPANIES: { x: number; y: number; places: { x: number; y: number; kind: Place }[] }[] = [
  { x: 486, y: 108, places: [{ x: 704, y: 108, kind: 'web' }] },
  {
    x: 486, y: 272, places: [
      { x: 704, y: 206, kind: 'web' },
      { x: 704, y: 272, kind: 'saas' },
      { x: 704, y: 334, kind: 'saas' },
    ],
  },
];

export function SvgAgents2({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      feature="Personal Agent & Agent Services"
      palette={palette}
      title="The web's traffic is moving to agents"
      seam={false}
      desc="A person asks their Personal Agent, which asks two Agent Services: the first goes to its website, the second to its website and its two SaaS. The Personal Agent and each Agent Service speak Poppy; the two Agent Services also ask each other, in A2A."
    >
      {({ p, ink, motion }) => {
        const inks = [ink.second, ink.third];
        const hop = `M${USER.x + USER_R} ${USER.y} L${PERSONAL.x - PERSONAL_R - 2} ${PERSONAL.y}`;
        return (
          <g>
            {/* ── The person asks once, the agents make the trips ── */}
            <path d={hop} stroke={ink.answer} strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
            {COMPANIES.map((c, i) => {
              const reach = (c.x - PERSONAL.x) * 0.45;
              const handoff = `M${PERSONAL.x + PERSONAL_R + 2} ${PERSONAL.y} C${PERSONAL.x + reach} ${PERSONAL.y} ${c.x - reach} ${c.y} ${c.x - 44} ${c.y}`;
              return (
                <g key={`handoff-${i}`}>
                  <path d={handoff} fill="none" stroke={ink.answer} strokeOpacity="0.8" strokeWidth="2" strokeDasharray="5 4" className={motion.march} />
                  <circle className={motion.travel} r="3.4" fill={ink.answer} style={{ offsetPath: `path('${handoff}')`, animationDelay: `${i * -2.4}s` }} />
                  {/* Half way along the handoff: the protocol the two agents speak. */}
                  <ProtocolTag x={(PERSONAL.x + c.x - 10) / 2} y={(PERSONAL.y + c.y) / 2} w={46} ink={ink.answer} p={p}>POPPY</ProtocolTag>
                  {c.places.map((t, j) => {
                    const bend = (t.x - c.x) * 0.4;
                    const d = `M${c.x + 34} ${c.y} C${c.x + bend} ${c.y} ${t.x - bend} ${t.y} ${t.x - 22} ${t.y}`;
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
            <Label x={704} y={78} ink={ink.second} size={10}>WEBSITE</Label>
            <Label x={704} y={176} ink={ink.third} size={10}>WEBSITE</Label>
            <Label x={704} y={242} ink={ink.third} size={10}>SAAS</Label>

            <Person x={USER.x} y={USER.y} r={USER_R} ink={ink.fourth} p={p} />
            <Label x={USER.x} y={USER.y + USER_R + 22} ink={ink.fourth} size={10}>YOU</Label>

            <Agent x={PERSONAL.x} y={PERSONAL.y} r={PERSONAL_R} ink={ink.answer} p={p} />
            <Label x={PERSONAL.x} y={PERSONAL.y + PERSONAL_R + 22} ink={ink.answer} size={10}>PERSONAL</Label>
            <Label x={PERSONAL.x} y={PERSONAL.y + PERSONAL_R + 35} ink={ink.answer} size={10}>AGENT</Label>

            <Label x={400} y={376} ink={ink.answer} size={10}>AGENTS ASK AGENTS</Label>
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgAgents2;
