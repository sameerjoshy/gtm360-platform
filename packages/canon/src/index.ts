/**
 * @gtm360/canon
 * 
 * Canonical source of truth for GTM360 platform
 * - Domain definitions (LOCKED IDs)
 * - Vocabulary (LOCKED terms)
 * - Evidence rules (LOCKED per domain)
 * 
 * Both UI and backend MUST import from this package.
 * No hardcoded domain labels or IDs allowed elsewhere.
 */

export * from './domains';
export * from './vocabulary';
export * from './evidence-rules';

// Re-export commonly used types
export type {
    Domain,
    DomainId,
} from './domains';

export type {
    VocabularyTerm,
} from './vocabulary';

export type {
    EvidenceRule,
} from './evidence-rules';

export {
    ConfidenceLevel,
    RunState,
    EvidenceType,
} from './vocabulary';
