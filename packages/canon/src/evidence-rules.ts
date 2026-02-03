import { DomainId } from './domains';
import { EvidenceType } from './vocabulary';

/**
 * Evidence Rules (LOCKED)
 * Defines what evidence is allowed/disallowed per domain
 */

export interface EvidenceRule {
    domain: DomainId;
    allowed: EvidenceType[];
    disallowed: EvidenceType[];
    requiredSources: string[];
    optionalSources: string[];
    minimumSignals: number;
}

export const EVIDENCE_RULES: Record<DomainId, EvidenceRule> = {
    revenue_health: {
        domain: 'revenue_health',
        allowed: [
            EvidenceType.CRM_SIGNAL,
            EvidenceType.FINANCIAL_SIGNAL,
            EvidenceType.PRODUCT_SIGNAL,
        ],
        disallowed: [EvidenceType.MARKET_SIGNAL],
        requiredSources: ['crm', 'billing'],
        optionalSources: ['product_usage'],
        minimumSignals: 3,
    },
    market_focus: {
        domain: 'market_focus',
        allowed: [
            EvidenceType.MARKET_SIGNAL,
            EvidenceType.CRM_SIGNAL,
            EvidenceType.ENGAGEMENT_SIGNAL,
        ],
        disallowed: [EvidenceType.FINANCIAL_SIGNAL],
        requiredSources: ['crm', 'market_data'],
        optionalSources: ['engagement_tracking'],
        minimumSignals: 5,
    },
    growth_execution: {
        domain: 'growth_execution',
        allowed: [
            EvidenceType.CRM_SIGNAL,
            EvidenceType.ENGAGEMENT_SIGNAL,
            EvidenceType.PRODUCT_SIGNAL,
        ],
        disallowed: [],
        requiredSources: ['crm', 'outbound_platform'],
        optionalSources: ['product_usage', 'engagement_tracking'],
        minimumSignals: 4,
    },
    customer_momentum: {
        domain: 'customer_momentum',
        allowed: [
            EvidenceType.PRODUCT_SIGNAL,
            EvidenceType.ENGAGEMENT_SIGNAL,
            EvidenceType.CRM_SIGNAL,
            EvidenceType.FINANCIAL_SIGNAL,
        ],
        disallowed: [EvidenceType.MARKET_SIGNAL],
        requiredSources: ['product_usage', 'crm'],
        optionalSources: ['support_tickets', 'nps'],
        minimumSignals: 3,
    },
    system_governance: {
        domain: 'system_governance',
        allowed: [
            EvidenceType.CRM_SIGNAL,
            EvidenceType.PRODUCT_SIGNAL,
            EvidenceType.FINANCIAL_SIGNAL,
        ],
        disallowed: [],
        requiredSources: ['crm', 'data_warehouse'],
        optionalSources: [],
        minimumSignals: 2,
    },
};

/**
 * Get evidence rules for a domain
 */
export function getEvidenceRules(domainId: DomainId): EvidenceRule {
    return EVIDENCE_RULES[domainId];
}

/**
 * Check if evidence type is allowed for domain
 */
export function isEvidenceAllowed(
    domainId: DomainId,
    evidenceType: EvidenceType
): boolean {
    const rules = EVIDENCE_RULES[domainId];
    return rules.allowed.includes(evidenceType);
}
