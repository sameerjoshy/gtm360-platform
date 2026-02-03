/**
 * Canonical Vocabulary (LOCKED)
 * This defines the language used throughout the system.
 * Do not use alternative terms in UI or backend.
 */

export const VOCABULARY = {
    // Core concepts
    STATE: 'state', // NOT "score" or "health"
    CALLOUT: 'callout', // NOT "insight" or "recommendation"
    EVIDENCE: 'evidence', // NOT "data point" or "signal"
    CONFIDENCE: 'confidence', // NOT "certainty" or "probability"
    UNCERTAINTY: 'uncertainty', // NOT "risk" or "doubt"
    TRAJECTORY: 'trajectory', // NOT "prediction" or "forecast"
    INTEGRITY: 'integrity', // NOT "quality" or "accuracy"
    OVERRIDE: 'override', // NOT "edit" or "change"

    // Agent behavior
    SURFACE: 'surface', // Agents surface truth
    REFUSE: 'refuse', // Agents refuse to act
    AUDIT: 'audit', // All actions are auditable
    FAIL_LOUDLY: 'fail_loudly', // Low confidence is valid output

    // System principles
    NO_RECOMMENDATIONS: 'no_recommendations',
    NO_AUTONOMOUS_ACTIONS: 'no_autonomous_actions',
    EVIDENCE_WEIGHTED: 'evidence_weighted',
    TRACEABLE: 'traceable',
} as const;

export type VocabularyTerm = typeof VOCABULARY[keyof typeof VOCABULARY];

/**
 * Confidence levels (LOCKED)
 */
export enum ConfidenceLevel {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
}

/**
 * Run states (LOCKED)
 */
export enum RunState {
    QUEUED = 'queued',
    RUNNING = 'running',
    COMPLETED = 'completed',
    FAILED = 'failed',
}

/**
 * Evidence types
 */
export enum EvidenceType {
    CRM_SIGNAL = 'crm_signal',
    MARKET_SIGNAL = 'market_signal',
    PRODUCT_SIGNAL = 'product_signal',
    ENGAGEMENT_SIGNAL = 'engagement_signal',
    FINANCIAL_SIGNAL = 'financial_signal',
}

/**
 * Helper: Get human-readable confidence label
 */
export function getConfidenceLabel(level: ConfidenceLevel): string {
    const labels: Record<ConfidenceLevel, string> = {
        [ConfidenceLevel.LOW]: 'Low Confidence',
        [ConfidenceLevel.MEDIUM]: 'Medium Confidence',
        [ConfidenceLevel.HIGH]: 'High Confidence',
    };
    return labels[level];
}

/**
 * Helper: Get run state label
 */
export function getRunStateLabel(state: RunState): string {
    const labels: Record<RunState, string> = {
        [RunState.QUEUED]: 'Queued',
        [RunState.RUNNING]: 'Running',
        [RunState.COMPLETED]: 'Completed',
        [RunState.FAILED]: 'Failed',
    };
    return labels[state];
}
