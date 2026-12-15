/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { getColorPalette } from '@datalayer/primer-addons';
import * as Design from '../src';
import { PAIN_SVGS } from '../src/svg/pains';
import { AGENTS_SVG_NAMES, SvgAgents1, SvgAgents2, SvgAgents3 } from '../src/svg/agents';
import { DATALAYER_SVG_GALLERY } from '../src/svg/gallery';

const ORDER: [string, string, string, string][] = [
  ['SvgPainStudio', 'studio', 'An agent takes a dev to build', 'The Studio'],
  ['SvgPainAgentTeams', 'agent-teams', 'The work stops when the chat does', 'Agent Teams'],
  ['SvgPainChannels', 'channels', 'One more bot for every channel', 'Channels'],
  ['SvgPainAgenticUi', 'agentic-ui', 'Answers nobody can act on', 'Agentic UI'],
  ['SvgPainObservability', 'observability', 'Nobody sees what the agent did', 'Observability'],
  ['SvgPainPlugins', 'plugins', 'The one step the product lacks', 'Plugins'],
  ['SvgPainSandboxes', 'sandboxes-codemode', 'Nowhere safe to run code', 'Sandboxes & Codemode'],
  ['SvgPainBenchmarks', 'benchmarks', 'Better or worse? Nobody knows', 'Benchmarks & Evals'],
  ['SvgPainLibrary', 'library', 'A result nobody can check', 'Library & Artifacts'],
  ['SvgPainProtocols', 'protocols', 'Agents that cannot work together', 'Open Protocols'],
  ['SvgPainSecurityGovernance', 'security-governance', 'Rules nobody enforces', 'Security & Governance'],
  ['SvgPainTrustCompliance', 'trust-compliance', 'Blocked by security', 'Trust & Compliance'],
];

const escape = (text: string) => text.replace(/&/g, '&amp;');

describe('PAIN_SVGS', () => {
  it('holds the twelve pains in order, each with its component', () => {
    expect(PAIN_SVGS.map((one) => one.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    PAIN_SVGS.forEach((one, i) => {
      const [name, slug, pain, feature] = ORDER[i];
      expect(one.slug).toBe(slug);
      expect(one.pain).toBe(pain);
      expect(one.feature).toBe(feature);
      expect(one.Component).toBe((Design as Record<string, unknown>)[name]);
    });
  });

  it('is exported from the package, with every component', () => {
    expect(Design.PAIN_SVGS).toBe(PAIN_SVGS);
  });

  for (const mode of ['light', 'dark'] as const) {
    it(`renders each, in ${mode}, as an image titled with its pain`, () => {
      const palette = getColorPalette('datalayer', mode);
      for (const { Component, pain, feature } of PAIN_SVGS) {
        const markup = renderToStaticMarkup(<Component palette={palette} />);
        expect(markup).toMatch(/^<svg[^>]* role="img"/);
        expect(markup).toContain(`<title id="`);
        expect(markup).toContain(`>${escape(pain)}</title>`);
        expect(markup).toContain(escape(feature.toUpperCase()));
        expect(markup).toContain(palette.bg);
        expect(markup).toContain('prefers-reduced-motion');
        expect(markup).not.toMatch(/<image\b/);
      }
    });
  }
});

describe('the web moving to agents', () => {
  it('is three Agents drawings of the package, after the ring, and none of the twelve pains', () => {
    expect(AGENTS_SVG_NAMES).toEqual(['SvgAgentsRing', 'SvgAgents1', 'SvgAgents2', 'SvgAgents3']);
    for (const name of AGENTS_SVG_NAMES) {
      expect(DATALAYER_SVG_GALLERY).toContain(name);
      expect(typeof (Design as Record<string, unknown>)[name]).toBe('function');
    }
    expect(Design.SvgAgents2).toBe(SvgAgents2);
    expect(Design.SvgAgents1).toBe(SvgAgents1);
    expect(Design.SvgAgents3).toBe(SvgAgents3);
    expect(PAIN_SVGS).toHaveLength(12);
    for (const Component of [SvgAgents2, SvgAgents1, SvgAgents3]) {
      expect(PAIN_SVGS.some((one) => one.Component === Component)).toBe(false);
    }
  });

  for (const mode of ['light', 'dark'] as const) {
    it(`draws, in ${mode}, across the whole width, the person, their agent and two Company Agents, with no pain number`, () => {
      const palette = getColorPalette('datalayer', mode);
      const markup = renderToStaticMarkup(<SvgAgents2 palette={palette} />);
      expect(markup).toMatch(/^<svg[^>]* role="img"/);
      expect(markup).toContain(`>The web&#x27;s traffic is moving to agents</title>`);
      for (const label of ['PERSONAL', 'WEBSITE', 'SAAS', 'AGENTS ASK AGENTS']) {
        expect(markup).toContain(label);
      }
      // No "from" half: no person visiting every site, no seam.
      for (const absent of ['FROM · PEOPLE VISIT EVERY SITE', 'WEBSITES', '×5']) {
        expect(markup).not.toContain(absent);
      }
      expect(markup).not.toContain('stroke-dasharray="2 4"');
      expect(markup).not.toMatch(/>0\d<\/text>/);
      // Two Company Agents, one above the other: a website for the first, a website and two SaaS for the second.
      expect(markup.match(/>COMPANY</g)).toHaveLength(2);
      expect(markup).not.toContain('>SERVICE<');
      expect(markup).not.toContain('>SERVER<');
      expect(markup.match(/>WEBSITE</g)).toHaveLength(2);
      // The two Company Agents ask each other.
      expect(markup).toContain('>A2A<');
      expect(markup.split('>POPPY<').length - 1).toBe(2);
      expect(markup).toContain('prefers-reduced-motion');
      expect(markup).not.toMatch(/<image\b/);
    });

    it(`draws, in ${mode}, the Personal Agent reaching each system in its own protocol`, () => {
      const markup = renderToStaticMarkup(<SvgAgents1 palette={getColorPalette('datalayer', mode)} />);
      expect(markup).toMatch(/^<svg[^>]* role="img"/);
      for (const label of ['PERSONAL', 'WEBSITES', 'SAAS', 'FROM · PEOPLE VISIT EVERY SITE', 'TO · YOUR AGENT CALLS EACH SYSTEM']) {
        expect(markup).toContain(label);
      }
      // The website over HTTP, the SaaS over MCP, a Company Agent over Poppy.
      for (const protocol of ['>HTTP<', '>MCP<', '>POPPY<']) {
        expect(markup.split(protocol).length - 1).toBe(1);
      }
      expect(markup.match(/>COMPANY</g)).toHaveLength(1);
      expect(markup).not.toContain('>A2A<');
      expect(markup).not.toMatch(/>0\d<\/text>/);
    });

    it(`draws, in ${mode}, one Agent Server in its Shield, its clients, its Administrator and its Assets`, () => {
      const markup = renderToStaticMarkup(<SvgAgents3 palette={getColorPalette('datalayer', mode)} />);
      expect(markup).toMatch(/^<svg[^>]* role="img"/);
      expect(markup).toContain('>One Agent Server, behind its Shield, reached every way</title>');
      // The centre names itself an Agent Server (the user, 12 December 2026), no longer a service.
      expect(markup).toContain('>SERVER<');
      expect(markup).not.toContain('>SERVICE<');
      for (const protocol of ['WEB', 'API', 'MCP', 'POPPY', 'A2A']) {
        expect(markup).toContain(`>${protocol}<`);
      }
      for (const label of ['SHIELD', 'ADMINISTRATOR', 'ASSETS', 'REACT.JS', 'WORDPRESS', 'DOCS', 'ARTIFACTS', 'LOGIC', 'COMPUTE']) {
        expect(markup).toContain(`>${label}<`);
      }
      expect(markup).not.toContain('COMPANY ASSETS');
      // No seam: the drawing is a star, not read left to right.
      expect(markup).not.toContain('stroke-dasharray="2 4"');
      expect(markup).not.toMatch(/>0\d<\/text>/);
    });
  }
});

describe('the pain frame', () => {
  const palette = getColorPalette('datalayer', 'dark');
  const { Component } = PAIN_SVGS[0];
  const markup = renderToStaticMarkup(<Component palette={palette} />);

  it('paints the seam in the drawing’s own units, so a vertical line shows', () => {
    expect(markup).toMatch(/<linearGradient[^>]*gradientUnits="userSpaceOnUse"[^>]*x1="[^"]+"[^>]*y2="356"/);
  });

  it('leaves the travelling dots’ opacity to their keyframes, so a frozen GIF keeps them', () => {
    expect(markup).not.toMatch(/\{ opacity: 0; animation:/);
  });
});
