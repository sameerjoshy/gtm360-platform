/**
 * RunStateBadge Component
 * Displays run state (Queued/Running/Completed/Failed)
 * Uses canon RunState enum
 */

import React from 'react';
import { RunState } from '@gtm360/canon';

interface RunStateBadgeProps {
    state: RunState;
}

export const RunStateBadge: React.FC<RunStateBadgeProps> = ({ state }) => {
    const styles = {
        [RunState.QUEUED]: {
            bg: 'bg-slate-100',
            text: 'text-slate-600',
            border: 'border-slate-200',
            label: 'Queued',
        },
        [RunState.RUNNING]: {
            bg: 'bg-blue-100',
            text: 'text-blue-700',
            border: 'border-blue-200',
            label: 'Running',
        },
        [RunState.COMPLETED]: {
            bg: 'bg-green-100',
            text: 'text-green-700',
            border: 'border-green-200',
            label: 'Completed',
        },
        [RunState.FAILED]: {
            bg: 'bg-red-100',
            text: 'text-red-700',
            border: 'border-red-200',
            label: 'Failed',
        },
    };

    const style = styles[state];

    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold uppercase ${style.bg} ${style.text} ${style.border}`}
        >
            {style.label}
        </span>
    );
};

export default RunStateBadge;
