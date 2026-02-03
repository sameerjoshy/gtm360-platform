# @gtm360/ui

UI component library for GTM360 Workbench.

## Components

### Badges
- **ConfidenceBadge** - Shows Low/Medium/High confidence
- **RunStateBadge** - Shows Queued/Running/Completed/Failed

### Layout
- **PageHeader** - Standard page title + purpose
- **SystemNotice** - "What this system is/isn't" callouts
- **DomainTile** - Domain cards for overview page

## Design Tokens

All components use the design tokens from `tokens.ts`:
- **Typography**: Inter (sans), JetBrains Mono (mono)
- **Colors**: Neutral slate palette, minimal status colors
- **Spacing**: 4px base unit, generous whitespace
- **Shadows**: Minimal, subtle

## Usage

```tsx
import { PageHeader, ConfidenceBadge, tokens } from '@gtm360/ui';
import { ConfidenceLevel } from '@gtm360/canon';

function MyPage() {
  return (
    <>
      <PageHeader 
        title="Revenue Health"
        purpose="Surface the structural integrity of your revenue engine"
      />
      
      <ConfidenceBadge level={ConfidenceLevel.HIGH} />
    </>
  );
}
```

## Principles

1. **Calm, operator-grade** - No AI glow, no heavy animations
2. **Typography + spacing** - Let whitespace do the work
3. **Minimal icons** - Lucide only, used sparingly
4. **Neutral palette** - Slate grays, status colors only when needed
