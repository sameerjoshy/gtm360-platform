/**
 * Design Tokens for GTM360 Workbench
 * Enforces "calm, operator-grade" aesthetic
 * 
 * Rules:
 * - Typography + spacing do the heavy lifting
 * - No heavy card grids
 * - Minimal icons (Lucide only)
 * - Neutral palette, no "AI glow"
 */

export const tokens = {
    // Typography
    fonts: {
        sans: 'Inter, system-ui, -apple-system, sans-serif',
        mono: 'JetBrains Mono, Consolas, monospace',
    },

    fontWeights: {
        normal: '400',
        semibold: '600',
    },

    fontSizes: {
        xs: '0.75rem',    // 12px
        sm: '0.875rem',   // 14px
        base: '1rem',     // 16px
        lg: '1.125rem',   // 18px
        xl: '1.25rem',    // 20px
        '2xl': '1.5rem',  // 24px
        '3xl': '1.875rem', // 30px
    },

    // Colors (neutral, restrained)
    colors: {
        // Base grays
        slate: {
            50: '#f8fafc',
            100: '#f1f5f9',
            200: '#e2e8f0',
            300: '#cbd5e1',
            400: '#94a3b8',
            500: '#64748b',
            600: '#475569',
            700: '#334155',
            800: '#1e293b',
            900: '#0f172a',
        },

        // Status colors (minimal use)
        status: {
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444',
            neutral: '#64748b',
        },

        // Confidence indicators
        confidence: {
            low: '#f59e0b',      // amber
            medium: '#3b82f6',   // blue
            high: '#10b981',     // green
        },

        // Run states
        runState: {
            queued: '#94a3b8',   // slate-400
            running: '#3b82f6',  // blue
            completed: '#10b981', // green
            failed: '#ef4444',   // red
        },
    },

    // Spacing (4px base unit)
    spacing: {
        0: '0',
        1: '0.25rem',  // 4px
        2: '0.5rem',   // 8px
        3: '0.75rem',  // 12px
        4: '1rem',     // 16px
        5: '1.25rem',  // 20px
        6: '1.5rem',   // 24px
        8: '2rem',     // 32px
        10: '2.5rem',  // 40px
        12: '3rem',    // 48px
        16: '4rem',    // 64px
    },

    // Border radius
    radii: {
        none: '0',
        sm: '0.25rem',   // 4px
        md: '0.5rem',    // 8px
        lg: '0.75rem',   // 12px
        xl: '1rem',      // 16px
        full: '9999px',
    },

    // Shadows (minimal)
    shadows: {
        none: 'none',
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    },

    // Borders
    borders: {
        width: {
            0: '0',
            1: '1px',
            2: '2px',
        },
        color: {
            light: '#e2e8f0',  // slate-200
            medium: '#cbd5e1', // slate-300
            dark: '#94a3b8',   // slate-400
        },
    },
};

export default tokens;
