/**
 * Domain Snapshot Component
 * Small tile for the home page strip: Name, State, Confidence.
 */
import React from 'react';
import { ConfidenceLevel, Domain, RunState } from '@gtm360/canon';
import { ConfidenceBadge } from './ConfidenceBadge';

interface DomainSnapshotProps {
    domain: Domain;
    state: string; // e.g. "Stable", "Drifting"
    confidence: ConfidenceLevel;
}

export const DomainSnapshot = ({ domain, state, confidence }: DomainSnapshotProps) => {
    return (
        <div className="p-4 bg-white border border-slate-200 rounded shadow-sm hover:border-slate-300 transition-colors cursor-pointer block text-left">
            <h4 className="text-sm font-bold text-slate-700 mb-2 truncate">{domain.name}</h4>

            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${state === 'Stable' ? 'bg-emerald-500' :
                            state === 'Improving' ? 'bg-blue-500' :
                                state === 'Uneven' ? 'bg-amber-500' :
                                    'bg-red-500'
                        }`}></span>
                    <span className="text-xs font-medium text-slate-900">{state}</span>
                </div>

                <ConfidenceBadge level={confidence} showLabel={true} />
            </div>
        </div>
    );
};
