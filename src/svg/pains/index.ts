/*
 * Copyright (c) 2022-2026 Datalayer, Inc.
 *
 * CC BY 4.0 License
 */

/**
 * The twelve customer pains, one drawing each, in the order the decks and the
 * Features menu of datalayer.ai read them: the pain on the left, the answer
 * the feature brings on the right. They illustrate the blog posts and the
 * feature pages; the slug is the feature page's, at
 * `https://datalayer.ai/features/<slug>`.
 */

import type { ComponentType } from 'react';
import type { ColorPalette } from '@datalayer/primer-addons';
import { SvgPainStudio } from './SvgPainStudio';
import { SvgPainAgentTeams } from './SvgPainAgentTeams';
import { SvgPainChannels } from './SvgPainChannels';
import { SvgPainAgenticUi } from './SvgPainAgenticUi';
import { SvgPainObservability } from './SvgPainObservability';
import { SvgPainPlugins } from './SvgPainPlugins';
import { SvgPainSandboxes } from './SvgPainSandboxes';
import { SvgPainBenchmarks } from './SvgPainBenchmarks';
import { SvgPainLibrary } from './SvgPainLibrary';
import { SvgPainProtocols } from './SvgPainProtocols';
import { SvgPainSecurityGovernance } from './SvgPainSecurityGovernance';
import { SvgPainTrustCompliance } from './SvgPainTrustCompliance';

export {
  SvgPainStudio,
  SvgPainAgentTeams,
  SvgPainChannels,
  SvgPainAgenticUi,
  SvgPainObservability,
  SvgPainPlugins,
  SvgPainSandboxes,
  SvgPainBenchmarks,
  SvgPainLibrary,
  SvgPainProtocols,
  SvgPainSecurityGovernance,
  SvgPainTrustCompliance,
};

export type PainSvg = {
  /** Its place among the twelve, 1 to 12. */
  id: number;
  /** The feature page's slug on datalayer.ai. */
  slug: string;
  /** The pain, as the feature page names it. */
  pain: string;
  /** The feature that answers it. */
  feature: string;
  Component: ComponentType<{ palette?: ColorPalette }>;
};

export const PAIN_SVGS: readonly PainSvg[] = [
  { id: 1, slug: 'studio', pain: 'An agent takes a dev to build', feature: 'The Studio', Component: SvgPainStudio },
  { id: 2, slug: 'agent-teams', pain: 'The work stops when the chat does', feature: 'Agent Teams', Component: SvgPainAgentTeams },
  { id: 3, slug: 'channels', pain: 'One more bot for every channel', feature: 'Channels', Component: SvgPainChannels },
  { id: 4, slug: 'agentic-ui', pain: 'Answers nobody can act on', feature: 'Agentic UI', Component: SvgPainAgenticUi },
  { id: 5, slug: 'observability', pain: 'Nobody sees what the agent did', feature: 'Observability', Component: SvgPainObservability },
  { id: 6, slug: 'plugins', pain: 'The one step the product lacks', feature: 'Plugins', Component: SvgPainPlugins },
  { id: 7, slug: 'sandboxes-codemode', pain: 'Nowhere safe to run code', feature: 'Sandboxes & Codemode', Component: SvgPainSandboxes },
  { id: 8, slug: 'benchmarks', pain: 'Better or worse? Nobody knows', feature: 'Benchmarks & Evals', Component: SvgPainBenchmarks },
  { id: 9, slug: 'library', pain: 'A result nobody can check', feature: 'Library & Artifacts', Component: SvgPainLibrary },
  { id: 10, slug: 'protocols', pain: 'Agents that cannot work together', feature: 'Open Protocols', Component: SvgPainProtocols },
  { id: 11, slug: 'security-governance', pain: 'Rules nobody enforces', feature: 'Security & Governance', Component: SvgPainSecurityGovernance },
  { id: 12, slug: 'trust-compliance', pain: 'Blocked by security', feature: 'Trust & Compliance', Component: SvgPainTrustCompliance },
];
