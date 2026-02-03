/**
 * Component Inventory - Harvested from Vite Frontend
 * 
 * These components are reusable and align with the canon principles.
 * They will be adapted for the Next.js workbench.
 */

export const HARVESTED_COMPONENTS = {
  // Status & Indicators
  badges: {
    StatusBadge: {
      path: 'GTM_360/src/components/agents/StatusBadge.jsx',
      purpose: 'Shows agent/system status (ACTIVE, IDLE, ERROR, RUNNING)',
      reusable: true,
      notes: 'Adapt for RunState enum from canon',
    },
    LastRunBadge: {
      path: 'GTM_360/src/components/agents/LastRunBadge.jsx',
      purpose: 'Shows time since last run',
      reusable: true,
      notes: 'Good pattern for timestamp display',
    },
  },

  // Visualizations
  maps: {
    SwarmMap: {
      path: 'GTM_360/src/components/agents/SwarmMap.jsx',
      purpose: 'Visual map of agent swarms',
      reusable: true,
      notes: 'Adapt for 5 canonical domains, remove animations for v1',
    },
  },

  // Error Handling
  errors: {
    ErrorState: {
      path: 'GTM_360/src/components/agents/ErrorState.jsx',
      purpose: 'Error display with retry button',
      reusable: true,
      notes: 'Adapt to use retryable flag from run model',
    },
  },

  // Documentation
  transparency: {
    AgentTransparency: {
      path: 'GTM_360/src/components/agents/AgentTransparency.jsx',
      purpose: 'Agent contract/transparency documentation',
      reusable: true,
      notes: 'Good pattern for "How it works" sections',
    },
  },

  // Layout (to review)
  layout: {
    Header: {
      path: 'GTM_360/src/components/Header.jsx',
      purpose: 'Top navigation',
      reusable: 'partial',
      notes: 'Need to add workspace selector',
    },
    Footer: {
      path: 'GTM_360/src/components/Footer.jsx',
      purpose: 'Footer',
      reusable: true,
      notes: 'Can reuse as-is',
    },
  },
};

/**
 * Components to CREATE (not in Vite)
 * These are needed for the canonical workbench
 */
export const NEW_COMPONENTS_NEEDED = [
  'PageHeader',        // Title + purpose one-liner
  'SystemNotice',      // What it does/doesn't do
  'DomainTile',        // Domain card for overview
  'CalloutCard',       // For surfaced callouts
  'EvidenceList',      // List of evidence sources
  'ConfidenceBadge',   // Low/Medium/High indicator
  'ContractSection',   // Inputs/Outputs/Forbidden/Failures
  'RunRow',            // Run list item
  'RunSummary',        // Run details display
  'WorkspaceSelector', // Header dropdown
];

export default { HARVESTED_COMPONENTS, NEW_COMPONENTS_NEEDED };
