/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * Drawings of agents at work on the web: who asks whom, and who goes where.
 * The gallery lists them under Agents.
 */

import { SvgServiceAgents } from './SvgServiceAgents';
import { SvgWebToAgents } from './SvgWebToAgents';
import { SvgWebToAgentsMCP } from './SvgWebToAgentsMCP';

export { SvgServiceAgents, SvgWebToAgents, SvgWebToAgentsMCP };

/** The names the gallery lists under Agents. */
export const AGENTS_SVG_NAMES: readonly string[] = ['SvgWebToAgents', 'SvgWebToAgentsMCP', 'SvgServiceAgents'];
