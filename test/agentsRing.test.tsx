/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { getColorPalette } from '@datalayer/primer-addons';
import * as Design from '../src';
import {
  AGENTS_RING_HEIGHT,
  AGENTS_RING_STEPS,
  AGENTS_RING_WIDTH,
  SvgAgentsRing,
  agentsRingGeometry,
  agentsRingInks,
} from '../src/svg/agents';

const distance = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

describe('the ring of the three steps', () => {
  const ring = agentsRingGeometry();

  it('is exported from the package', () => {
    expect(Design.SvgAgentsRing).toBe(SvgAgentsRing);
    expect(AGENTS_RING_STEPS).toEqual(['ready', 'studio', 'serve']);
  });

  it('stands Ready at 12, Studio at 4 and Serve at 8 o’clock, on one circle', () => {
    const { center, radius, nodes } = ring;
    for (const step of AGENTS_RING_STEPS) {
      expect(distance(nodes[step], center)).toBeCloseTo(radius, 1);
    }
    expect(nodes.ready.x).toBeCloseTo(center.x, 1);
    expect(nodes.ready.y).toBeLessThan(center.y);
    // Studio bottom right, Serve bottom left, level with each other.
    expect(nodes.studio.x).toBeGreaterThan(center.x);
    expect(nodes.serve.x).toBeLessThan(center.x);
    expect(nodes.studio.y).toBeCloseTo(nodes.serve.y, 1);
    expect(nodes.studio.y).toBeGreaterThan(center.y);
    expect(center.x - nodes.serve.x).toBeCloseTo(nodes.studio.x - center.x, 1);
  });

  it('runs clockwise, Ready to Studio to Serve and back, each arrowhead on the ring and clear of both steps', () => {
    const { center, radius, nodeRadius, nodes, arcs } = ring;
    expect(arcs.map((arc) => `${arc.from}>${arc.to}`)).toEqual(['ready>studio', 'studio>serve', 'serve>ready']);
    for (const arc of arcs) {
      for (const point of [arc.start, arc.end, arc.tip]) {
        expect(distance(point, center)).toBeCloseTo(radius, 1);
      }
      // Clockwise on a screen, where y runs down: the cross product of start and tip, from the centre, is positive.
      const cross = (arc.start.x - center.x) * (arc.tip.y - center.y) - (arc.start.y - center.y) * (arc.tip.x - center.x);
      expect(cross).toBeGreaterThan(0);
      // The stroke leaves its step with room, and the tip stops short of the next.
      expect(distance(arc.start, nodes[arc.from])).toBeGreaterThan(nodeRadius + 6);
      expect(distance(arc.tip, nodes[arc.to])).toBeGreaterThan(nodeRadius + 5);
      expect(distance(arc.tip, nodes[arc.to])).toBeLessThan(nodeRadius + 12);
      for (const corner of arc.head) {
        expect(distance(corner, nodes[arc.to])).toBeGreaterThan(nodeRadius + 5);
      }
      // The arrowhead is symmetric about its axis, and its axis is the ring's tangent half way along it.
      const [tip, left, right] = arc.head;
      expect(distance(tip, left)).toBeCloseTo(distance(tip, right), 1);
      const middle = { x: (arc.end.x + tip.x) / 2, y: (arc.end.y + tip.y) / 2 };
      const radial = { x: middle.x - center.x, y: middle.y - center.y };
      const axis = { x: tip.x - arc.end.x, y: tip.y - arc.end.y };
      expect(Math.abs(radial.x * axis.x + radial.y * axis.y) / (Math.hypot(radial.x, radial.y) * Math.hypot(axis.x, axis.y))).toBeLessThan(0.01);
      expect(arc.d).toMatch(/^M[\d.]+ [\d.]+ A148 148 0 0 1 [\d.]+ [\d.]+$/);
    }
  });

  for (const mode of ['light', 'dark'] as const) {
    const palette = getColorPalette('datalayer', mode);

    it(`draws, in ${mode}, one image with its three steps, their verbs, the agent and no ground`, () => {
      const markup = renderToStaticMarkup(<SvgAgentsRing palette={palette} />);
      expect(markup).toMatch(/^<svg[^>]* role="img"/);
      expect(markup).toContain(`viewBox="0 0 ${AGENTS_RING_WIDTH} ${AGENTS_RING_HEIGHT}"`);
      expect(markup).toContain('>Ready, Studio, Serve: one loop around your agent</title>');
      for (const word of ['>Ready<', '>Studio<', '>Serve<', '>MEASURE<', '>BUILD<', '>ANSWER<', '>AGENT<', '>with a policy<']) {
        expect(markup.split(word).length - 1).toBe(1);
      }
      expect(markup.match(/data-arc="/g)).toHaveLength(3);
      // The agent is a shield, and the drawing says so to who cannot see it.
      expect(markup.match(/data-agents-ring-shield/g)).toHaveLength(1);
      expect(markup).toContain('around the agent with a policy, with an arrow');
      // Transparent: no rectangle behind it, and never the page's background as a fill.
      expect(markup).not.toMatch(/<rect\b[^>]*width="480"/);
      expect(markup).not.toContain(`fill="${palette.bg}"`);
      // Each step in its own ink, the agent in the palette's glow.
      const ink = agentsRingInks(palette);
      for (const one of [ink.ready, ink.studio, ink.serve, ink.agent]) {
        expect(markup).toContain(one);
      }
      expect(new Set(Object.values(ink)).size).toBe(4);
      // Still by default: no marker.
      expect(markup).not.toContain('data-agents-ring-marker');
      expect(markup).not.toMatch(/class="[^"]*-glint"/);
      expect(markup).toContain('prefers-reduced-motion');
      expect(markup).not.toMatch(/<image\b/);
      expect(markup).not.toContain('<a ');
    });

    it(`is the still file of the ${mode} theme`, () => {
      const file = readFileSync(new URL(`../src/svg/images/agents-ring-${mode}.svg`, import.meta.url), 'utf8');
      // React's ids differ from a render to the next: compare without them.
      const plain = (text: string) => text.replace(/agents-ring-[A-Za-z0-9_]*?-(?=[a-z])/g, 'agents-ring-');
      expect(plain(file.trim())).toBe(plain(renderToStaticMarkup(<SvgAgentsRing palette={palette} />)));
    });
  }

  const palette = getColorPalette('datalayer', 'dark');

  it('emphasises the active step and the arc that leaves it', () => {
    const markup = renderToStaticMarkup(<SvgAgentsRing palette={palette} active="studio" />);
    expect(markup).toContain('data-agents-ring="studio"');
    expect(markup).toMatch(/<g opacity="1" data-arc="studio-serve">/);
    expect(markup).toMatch(/<g opacity="0.34" data-arc="ready-studio">/);
    expect(markup).toMatch(/<g opacity="0.34" data-arc="serve-ready">/);
    expect(markup).toMatch(/<g data-step="studio">.*?<g opacity="1">/);
    expect(markup).toMatch(/<g data-step="ready">.*?<g opacity="0.34">/);
  });

  it('moves only when asked, and stops under reduced motion', () => {
    const markup = renderToStaticMarkup(<SvgAgentsRing palette={palette} animated />);
    expect(markup).toContain('data-agents-ring-marker');
    expect(markup).toMatch(/class="[^"]*-glint"/);
    expect(markup).toMatch(/class="[^"]*-orbit"/);
    expect(markup).toMatch(/@media \(prefers-reduced-motion: reduce\)[^}]*\{[^}]*animation: none/);
  });

  it('takes other words, a title, a width, and links its steps', () => {
    const markup = renderToStaticMarkup(
      <SvgAgentsRing
        palette={palette}
        width={320}
        title="The loop"
        labels={{ serve: 'Server', agent: 'Your agent', policy: '' }}
        verbs={{ ready: '' }}
        hrefs={{ ready: '/agent-ready', studio: '/studio', serve: '/agent-server' }}
      />,
    );
    expect(markup).toContain('>The loop</title>');
    expect(markup).toContain('width:320px');
    expect(markup).toContain('>Server<');
    expect(markup).toContain('>YOUR AGENT<');
    expect(markup).not.toContain('with a policy');
    expect(markup).not.toContain('>MEASURE<');
    // With links it is a group to move through, not one image.
    expect(markup).toMatch(/^<svg[^>]* role="group"/);
    expect(markup).toContain('<a href="/agent-ready"');
    expect(markup).toContain('<a href="/studio"');
    expect(markup).toContain('<a href="/agent-server"');
    expect(markup).toContain('aria-label="Server: Answer"');
  });
});
