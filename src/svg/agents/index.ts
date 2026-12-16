/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Drawings of agents at work on the web: who asks whom, and who goes where,
 * and the ring of the three steps around an agent (Ready, Studio, Serve).
 * The gallery lists them under Agents.
 */

import { SvgAgents1 } from './SvgAgents1';
import { SvgAgents2 } from './SvgAgents2';
import { SvgAgents3 } from './SvgAgents3';
import { SvgAgentsRing } from './SvgAgentsRing';

export { SvgAgents1, SvgAgents2, SvgAgents3, SvgAgentsRing };
export {
  AGENTS_RING_HEIGHT,
  AGENTS_RING_LABELS,
  AGENTS_RING_STEPS,
  AGENTS_RING_VERBS,
  AGENTS_RING_WIDTH,
  agentsRingGeometry,
  agentsRingInks,
  type AgentsRingArc,
  type AgentsRingGeometry,
  type AgentsRingLabel,
  type AgentsRingStep,
  type SvgAgentsRingProps,
} from './SvgAgentsRing';

/** The names the gallery lists under Agents. */
export const AGENTS_SVG_NAMES: readonly string[] = ['SvgAgentsRing', 'SvgAgents1', 'SvgAgents2', 'SvgAgents3'];
