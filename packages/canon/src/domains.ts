/**
 * Canonical Domain IDs (LOCKED)
 * These are the single source of truth for domain identification
 * across UI and backend. Do not hardcode these anywhere else.
 */
export const DOMAIN_IDS = {
    REVENUE_HEALTH: 'revenue_health',
    MARKET_FOCUS: 'market_focus',
    GROWTH_EXECUTION: 'growth_execution',
    CUSTOMER_MOMENTUM: 'customer_momentum',
    SYSTEM_GOVERNANCE: 'system_governance',
} as const;

export type DomainId = typeof DOMAIN_IDS[keyof typeof DOMAIN_IDS];

/**
 * Domain metadata
 */
export interface Domain {
    id: DomainId;
    name: string;
    purpose: string;
    description: string;
}

export const DOMAINS: Record<DomainId, Domain> = {
    [DOMAIN_IDS.REVENUE_HEALTH]: {
        id: DOMAIN_IDS.REVENUE_HEALTH,
        name: 'Revenue Health',
        purpose: 'Surface the structural integrity of your revenue engine',
        description: 'Monitors pipeline quality, conversion efficiency, and revenue predictability. Does not forecast. Surfaces state only.',
    },
    [DOMAIN_IDS.MARKET_FOCUS]: {
        id: DOMAIN_IDS.MARKET_FOCUS,
        name: 'Market Focus',
        purpose: 'Identify where your GTM motion has traction',
        description: 'Analyzes ICP fit, segment performance, and market signals. Does not recommend targets. Surfaces evidence of fit.',
    },
    [DOMAIN_IDS.GROWTH_EXECUTION]: {
        id: DOMAIN_IDS.GROWTH_EXECUTION,
        name: 'Growth Execution',
        purpose: 'Track execution velocity and capacity constraints',
        description: 'Measures outbound effectiveness, pipeline generation, and team capacity. Does not prescribe tactics. Surfaces execution state.',
    },
    [DOMAIN_IDS.CUSTOMER_MOMENTUM]: {
        id: DOMAIN_IDS.CUSTOMER_MOMENTUM,
        name: 'Customer Momentum',
        purpose: 'Understand retention patterns and expansion signals',
        description: 'Monitors customer health, expansion readiness, and churn risk. Does not predict churn. Surfaces momentum state.',
    },
    [DOMAIN_IDS.SYSTEM_GOVERNANCE]: {
        id: DOMAIN_IDS.SYSTEM_GOVERNANCE,
        name: 'System Governance',
        purpose: 'Ensure data integrity and process compliance',
        description: 'Audits data quality, process adherence, and system hygiene. Does not automate fixes. Surfaces integrity state.',
    },
};

/**
 * Get all domains as an array
 */
export function getAllDomains(): Domain[] {
    return Object.values(DOMAINS);
}

/**
 * Get domain by ID
 */
export function getDomainById(id: DomainId): Domain | undefined {
    return DOMAINS[id];
}
