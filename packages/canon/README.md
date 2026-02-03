# @gtm360/canon

Canonical source of truth for GTM360 platform.

## Purpose

This package contains:
- **Domain definitions** (5 locked domains with IDs)
- **Vocabulary** (locked terms like "state" not "score")
- **Evidence rules** (what's allowed/disallowed per domain)

## Rules

1. **Both UI and backend MUST import from this package**
2. **No hardcoded domain labels or IDs anywhere else**
3. **Canonical domain IDs are LOCKED**:
   - `revenue_health`
   - `market_focus`
   - `growth_execution`
   - `customer_momentum`
   - `system_governance`

## Usage

```typescript
import { DOMAINS, DOMAIN_IDS, ConfidenceLevel } from '@gtm360/canon';

// Get all domains
const domains = getAllDomains();

// Get specific domain
const domain = getDomainById(DOMAIN_IDS.REVENUE_HEALTH);

// Use confidence levels
const confidence = ConfidenceLevel.HIGH;
```

## Development

```bash
npm run build    # Compile TypeScript
npm run dev      # Watch mode
```
