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
 * each. To: the person asks their Personal Agent, which asks two Company
 * Agents: the first goes to its one website, the second to its website and
 * its two SaaS. The two Company Agents also ask each other.
 *
 * Each link between agents carries the name of its protocol, on a tag set on
 * the line: Poppy between the Personal Agent and a Company Agent, A2A between
 * the two Company Agents.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Label, MONO, PainFrame, Panel, wash } from '../pains/PainFrame';

type Place = 'web' | 'saas';

/** A place on the web, drawn small: a browser window, or a cloud. */
function PlaceTile({
  kind, x, y, ink, p, dim = false,
}: { kind: Place; x: number; y: number; ink: string; p: ColorPalette; dim?: boolean }) {
  const stroke = { fill: 'none', stroke: ink, strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <g opacity={dim ? 0.8 : 1}>
      {dim ? null : <circle cx={x} cy={y} r="27" fill={ink} opacity={wash(p, 0.08)} />}
      <Panel x={x - 20} y={y - 18} w={40} h={36} ink={ink} p={p} strokeOpacity={dim ? 0.45 : 0.8} dashed={dim} />
      {kind === 'web' ? (
        <g>
          <rect x={x - 12} y={y - 10} width="24" height="20" rx="3" {...stroke} />
          <line x1={x - 12} y1={y - 4} x2={x + 12} y2={y - 4} {...stroke} />
          <circle cx={x - 8.5} cy={y - 7} r="0.9" fill={ink} />
          <circle cx={x - 5.5} cy={y - 7} r="0.9" fill={ink} />
          <line x1={x - 7} y1={y + 1} x2={x + 5} y2={y + 1} {...stroke} strokeOpacity="0.6" />
          <line x1={x - 7} y1={y + 5} x2={x + 1} y2={y + 5} {...stroke} strokeOpacity="0.6" />
        </g>
      ) : (
        <path
          d={`M${x - 7} ${y + 8} h13 a6 6 0 0 0 1.2 -11.9 a8 8 0 0 0 -15.4 -1.6 a6.8 6.8 0 0 0 1.2 13.5 Z`}
          {...stroke}
        />
      )}
    </g>
  );
}

/** A person: a head and shoulders in a round frame, as large as an agent. */
function Person({ x, y, r = 24, ink, p, dim = false }: { x: number; y: number; r?: number; ink: string; p: ColorPalette; dim?: boolean }) {
  const k = r / 24;
  return (
    <g>
      <circle
        cx={x} cy={y} r={r}
        fill={p.bgPanel} stroke={ink} strokeWidth={dim ? 1.4 : 1.8} strokeOpacity={dim ? 0.85 : 0.9}
      />
      <circle cx={x} cy={y - 6 * k} r={6 * k} fill="none" stroke={ink} strokeWidth="1.8" />
      <path
        d={`M${x - 11 * k} ${y + 13 * k} a${11 * k} ${10 * k} 0 0 1 ${22 * k} 0`}
        fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round"
      />
    </g>
  );
}

/* ── From: a person, and every place they go to themselves ── */
const YOU = { x: 82, y: 194 };
const TRIPS: { x: number; y: number; kind: Place }[] = [
  { x: 304, y: 96, kind: 'web' },
  { x: 304, y: 146, kind: 'web' },
  { x: 304, y: 196, kind: 'web' },
  { x: 304, y: 264, kind: 'saas' },
  { x: 304, y: 314, kind: 'saas' },
];

/* ── To: the person, their agent, two companies' agents, then each company's places ── */
const USER = { x: 444, y: 194 };
const PERSONAL = { x: 504, y: 194 };
/** Two Company Agents, one above the other: the first has one website, the second a website and two SaaS. */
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

/** The name of a protocol, on a tag set on the link that speaks it. */
function ProtocolTag({ x, y, w, ink, p, children }: { x: number; y: number; w: number; ink: string; p: ColorPalette; children: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 8} width={w} height="16" rx="8" fill={p.bgPanel} stroke={ink} strokeOpacity="0.9" strokeWidth="1.2" />
      <text x={x} y={y + 3.2} fontFamily={MONO} fontSize="9" fontWeight="700" fill={ink} textAnchor="middle" letterSpacing="1">{children}</text>
    </g>
  );
}

/** A Company Agent, on the company's own address: an agent in a window. */
function CompanyAgent({ x, y, ink, p }: { x: number; y: number; ink: string; p: ColorPalette }) {
  return (
    <g>
      <rect x={x - 42} y={y - 46} width="84" height="88" rx="12" fill={ink} opacity={wash(p, 0.1)} />
      <Panel x={x - 34} y={y - 38} w={68} h={72} ink={ink} p={p} strokeOpacity={0.9} rx={10} />
      <line x1={x - 34} y1={y - 24} x2={x + 34} y2={y - 24} stroke={ink} strokeOpacity="0.55" strokeWidth="1.2" />
      <circle cx={x - 25} cy={y - 31} r="1.8" fill={ink} opacity="0.8" />
      <circle cx={x - 19} cy={y - 31} r="1.8" fill={ink} opacity="0.5" />
      <rect x={x - 10} y={y - 33.5} width="34" height="5" rx="2.5" fill={ink} opacity="0.35" />
      <Agent x={x} y={y + 5} r={19} ink={ink} p={p} halo={false} />
      <Label x={x} y={y + 54} ink={ink} size={10}>COMPANY</Label>
      <Label x={x} y={y + 67} ink={ink} size={10}>AGENT</Label>
    </g>
  );
}

export function SvgWebToAgents({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      feature="Personal & Company Agents"
      palette={palette}
      title="The web's traffic is moving to agents"
      desc="On the left, a person goes to every website and every SaaS themselves, one trip each. On the right, the person asks their Personal Agent, which asks two Company Agents: the first goes to its website, the second to its website and its two SaaS. The Personal Agent and each Company Agent speak Poppy; the two Company Agents also ask each other, in A2A."
    >
      {({ p, ink, motion }) => {
        const inks = [ink.second, ink.third];
        const hop = `M${USER.x + 20} ${USER.y} L${PERSONAL.x - 26} ${PERSONAL.y}`;
        return (
          <g>
            {/* ── From: one trip per place, all of them the person's ── */}
            {TRIPS.map((t, i) => {
              const bend = (t.y - YOU.y) * 0.35;
              return (
                <path
                  key={i}
                  d={`M${YOU.x + 26} ${YOU.y} C${YOU.x + 110} ${YOU.y + bend} ${t.x - 120} ${t.y} ${t.x - 24} ${t.y}`}
                  fill="none" stroke={ink.muted} strokeOpacity="0.5" strokeWidth="1.3" strokeDasharray="4 4"
                />
              );
            })}
            {TRIPS.map((t, i) => (
              <g key={`trip-${i}`}>
                <PlaceTile kind={t.kind} x={t.x} y={t.y} ink={ink.muted} p={p} dim />
                <path d={`M${t.x - 31} ${t.y - 4} l5 4 l-5 4`} fill="none" stroke={ink.muted} strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
            <Label x={324} y={68} ink={ink.muted} anchor="end" size={10}>WEBSITES</Label>
            <Label x={324} y={236} ink={ink.muted} anchor="end" size={10}>SAAS</Label>
            {/* The hurt spot: the person, who makes every trip. */}
            <Person x={YOU.x} y={YOU.y} ink={ink.pain} p={p} dim />
            <g>
              <circle cx={YOU.x + 19} cy={YOU.y - 20} r="10" fill={p.bgPanel} stroke={ink.pain} strokeWidth="1.4" />
              <text x={YOU.x + 19} y={YOU.y - 15.8} fontFamily={MONO} fontSize="11" fontWeight="700" fill={ink.pain} textAnchor="middle">×5</text>
            </g>
            <Label x={YOU.x} y={YOU.y + 46} ink={ink.pain} size={10}>YOU</Label>
            <Label x={32} y={372} ink={ink.muted} anchor="start" size={10}>FROM · PEOPLE VISIT EVERY SITE</Label>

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
            {/* The two Company Agents also ask each other, agent to agent. */}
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
                <CompanyAgent x={c.x} y={c.y} ink={inks[i]} p={p} />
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
