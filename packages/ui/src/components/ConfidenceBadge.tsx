/**
 * ConfidenceBadge Component
 * Displays confidence level (Low/Medium/High) with appropriate styling
 * Uses canon ConfidenceLevel enum
 */

import React from 'react';
import { ConfidenceLevel } from '@gtm360/canon';
import { tokens } from '../tokens';

interface ConfidenceBadgeProps {
    level: ConfidenceLevel;
    showLabel?: boolean;
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({
    level,
    showLabel = true
}) => {
    const styles = {
        [ConfidenceLevel.LOW]: {
            bg: 'bg-amber-50',
            text: 'text-amber-700',
            border: 'border-amber-200',
            dot: 'bg-amber-500',
        },
        [ConfidenceLevel.MEDIUM]: {
            bg: 'bg-blue-50',
            text: 'text-blue-700',
            border: 'border-blue-200',
            dot: 'bg-blue-500',
        },
        [ConfidenceLevel.HIGH]: {
            bg: 'bg-green-50',
            text: 'text-green-700',
            border: 'border-green-200',
            dot: 'bg-green-500',
        },
    };

    const style = styles[level];

    return (
        <span
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold ${style.bg} ${style.text} ${style.border}`}
        >
            <span className={`w-2 h-2 rounded-full ${style.dot}`} />
            {showLabel && (
                <span>
                    {level === ConfidenceLevel.LOW && 'Low Confidence'}
                    {level === ConfidenceLevel.MEDIUM && 'Medium Confidence'}
                    {level === ConfidenceLevel.HIGH && 'High Confidence'}
                </span>
            )}
        </span>
    );
};

export default ConfidenceBadge;
