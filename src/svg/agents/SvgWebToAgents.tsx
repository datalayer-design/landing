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
 * each. To: the person asks their Personal Agent, which asks the Company
 * Agent, which goes to the websites and the SaaS.
 */

import type { ColorPalette } from '@datalayer/primer-addons';
import { Agent, Label, PainFrame, Panel, wash } from '../pains/PainFrame';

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

/* ── To: the person, their agent, the company's agent, then the places ── */
const USER = { x: 452, y: 194 };
const PERSONAL = { x: 526, y: 194 };
const COMPANY = { x: 612, y: 194 };
const PLACES: { x: number; y: number; kind: Place }[] = [
  { x: 738, y: 104, kind: 'web' },
  { x: 738, y: 154, kind: 'web' },
  { x: 738, y: 240, kind: 'saas' },
  { x: 738, y: 290, kind: 'saas' },
];

export function SvgWebToAgents({ palette }: { palette?: ColorPalette } = {}) {
  return (
    <PainFrame
      feature="Personal & Company Agents"
      palette={palette}
      title="The web's traffic is moving to agents"
      desc="On the left, a person goes to every website and every SaaS themselves, one trip each. On the right, the person asks their Personal Agent, the Personal Agent asks the Company Agent, and the Company Agent goes to the websites and the SaaS."
    >
      {({ p, ink, motion }) => {
        const places = [ink.second, ink.second, ink.third, ink.third];
        const hop = `M${USER.x + 20} ${USER.y} L${PERSONAL.x - 26} ${PERSONAL.y}`;
        const handoff = `M${PERSONAL.x + 26} ${PERSONAL.y} L${COMPANY.x - 34} ${COMPANY.y}`;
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
              <text x={YOU.x + 19} y={YOU.y - 15.8} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="11" fontWeight="700" fill={ink.pain} textAnchor="middle">×5</text>
            </g>
            <Label x={YOU.x} y={YOU.y + 46} ink={ink.pain} size={10}>YOU</Label>
            <Label x={32} y={372} ink={ink.muted} anchor="start" size={10}>FROM · PEOPLE VISIT EVERY SITE</Label>

            {/* ── To: the person asks once, the agents make the trips ── */}
            <path d={hop} stroke={ink.answer} strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
            <path d={handoff} stroke={ink.answer} strokeOpacity="0.8" strokeWidth="2" strokeDasharray="5 4" className={motion.march} />
            <circle className={motion.travel} r="3.4" fill={ink.answer} style={{ offsetPath: `path('${handoff}')` }} />
            {PLACES.map((t, i) => {
              const d = `M${COMPANY.x + 34} ${COMPANY.y} C${COMPANY.x + 74} ${COMPANY.y} ${t.x - 62} ${t.y} ${t.x - 22} ${t.y}`;
              return (
                <g key={`place-line-${i}`}>
                  <path d={d} fill="none" stroke={places[i]} strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="5 4" className={motion.march} />
                  <circle className={motion.travel} r="3" fill={places[i]} style={{ offsetPath: `path('${d}')`, animationDelay: `${-0.9 - i * 1.1}s` }} />
                </g>
              );
            })}
            {PLACES.map((t, i) => (
              <PlaceTile key={`place-${i}`} kind={t.kind} x={t.x} y={t.y} ink={places[i]} p={p} />
            ))}
            <Label x={758} y={76} ink={ink.second} anchor="end" size={10}>WEBSITES</Label>
            <Label x={758} y={212} ink={ink.third} anchor="end" size={10}>SAAS</Label>

            <Person x={USER.x} y={USER.y} r={20} ink={ink.fourth} p={p} />
            <Label x={USER.x} y={USER.y + 46} ink={ink.fourth} size={10}>YOU</Label>

            <Agent x={PERSONAL.x} y={PERSONAL.y} r={24} ink={ink.answer} p={p} />
            <Label x={PERSONAL.x} y={PERSONAL.y + 46} ink={ink.answer} size={10}>PERSONAL</Label>
            <Label x={PERSONAL.x} y={PERSONAL.y + 59} ink={ink.answer} size={10}>AGENT</Label>

            {/* The Company Agent, on the company's own address: an agent in a window. */}
            <rect x={COMPANY.x - 42} y={COMPANY.y - 46} width="84" height="88" rx="12" fill={ink.second} opacity={wash(p, 0.1)} />
            <Panel x={COMPANY.x - 34} y={COMPANY.y - 38} w={68} h={72} ink={ink.second} p={p} strokeOpacity={0.9} rx={10} />
            <line x1={COMPANY.x - 34} y1={COMPANY.y - 24} x2={COMPANY.x + 34} y2={COMPANY.y - 24} stroke={ink.second} strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx={COMPANY.x - 25} cy={COMPANY.y - 31} r="1.8" fill={ink.second} opacity="0.8" />
            <circle cx={COMPANY.x - 19} cy={COMPANY.y - 31} r="1.8" fill={ink.second} opacity="0.5" />
            <rect x={COMPANY.x - 10} y={COMPANY.y - 33.5} width="34" height="5" rx="2.5" fill={ink.second} opacity="0.35" />
            <Agent x={COMPANY.x} y={COMPANY.y + 5} r={19} ink={ink.second} p={p} halo={false} />
            <Label x={COMPANY.x} y={COMPANY.y + 54} ink={ink.second} size={10}>COMPANY</Label>
            <Label x={COMPANY.x} y={COMPANY.y + 67} ink={ink.second} size={10}>AGENT</Label>

            <Label x={432} y={372} ink={ink.answer} anchor="start" size={10}>TO · AGENTS ASK AGENTS</Label>
          </g>
        );
      }}
    </PainFrame>
  );
}

export default SvgWebToAgents;
