import { notFound } from 'next/navigation';
import { DOMAINS, DomainId, ConfidenceLevel, RunState } from '@gtm360/canon';
import {
    PageHeader,
    ConfidenceBadge,
    RunStateBadge
} from '@gtm360/ui';
import Link from 'next/link';

// Mock data specific to domain page requirements
// In real app, this would come from the backend/canon
const DOMAIN_DATA = {
    revenue_health: {
        state: 'Stable',
        interpretation: 'Revenue operating within integrity baselines. Pipeline coverage sufficient for Q1; early-stage conversion shows expected variance.',
        swarms: ['Pipeline State Monitoring', 'Forecast Inputs'],
        runs: [
            { name: 'Daily Pulse Check', status: RunState.COMPLETED, confidence: ConfidenceLevel.HIGH },
            { name: 'Gap Analysis', status: RunState.COMPLETED, confidence: ConfidenceLevel.HIGH },
        ],
        governance: { overrides: 0, weakEvidence: 0 }
    },
    market_focus: {
        state: 'Drifting',
        interpretation: 'Market signal detection diverged from ICP. High intent clusters detected in adjacent industries not currently prioritized.',
        swarms: ['Account Identification', 'ICP & Segment Signals', 'Market Intelligence'],
        runs: [
            { name: 'ICP Refresh', status: RunState.COMPLETED, confidence: ConfidenceLevel.LOW },
            { name: 'Signal Calibration', status: RunState.RUNNING, confidence: ConfidenceLevel.MEDIUM },
        ],
        governance: { overrides: 2, weakEvidence: 4 } // Show signals here
    },
    growth_execution: {
        state: 'Uneven',
        interpretation: 'Outbound velocity high; resonance inconsistent. Engagement is strong but meeting conversion lags behind targets.',
        swarms: ['Messaging & Pitch Drafts', 'Outreach Preparation'],
        runs: [
            { name: 'Outbound Audit', status: RunState.COMPLETED, confidence: ConfidenceLevel.MEDIUM },
            { name: 'Sequence Optimization', status: RunState.FAILED, confidence: ConfidenceLevel.LOW },
        ],
        governance: { overrides: 0, weakEvidence: 1 }
    },
    customer_momentum: {
        state: 'Stable',
        interpretation: 'Expansion signals strong in Enterprise segment. Usage patterns indicate readiness for cross-sell in 3 key accounts.',
        swarms: ['Expansion Opportunity Detection', 'Account Health Patterns'],
        runs: [
            { name: 'Churn Risk Scan', status: RunState.COMPLETED, confidence: ConfidenceLevel.HIGH },
            { name: 'Expansion Scout', status: RunState.COMPLETED, confidence: ConfidenceLevel.HIGH },
        ],
        governance: { overrides: 0, weakEvidence: 0 }
    },
    system_governance: {
        state: 'Improving',
        interpretation: 'CRM data integrity improving. Duplicate detection rate improved 15% following last hygiene run.',
        swarms: ['Data Enrichment', 'Deal Summaries'],
        runs: [
            { name: 'Hygiene Sweep', status: RunState.COMPLETED, confidence: ConfidenceLevel.HIGH },
            { name: 'Field Validation', status: RunState.COMPLETED, confidence: ConfidenceLevel.MEDIUM },
        ],
        governance: { overrides: 0, weakEvidence: 0 }
    }
};

export default function DomainPage({ params }: { params: { domainId: string } }) {
    const domain = DOMAINS[params.domainId as DomainId];
    if (!domain) return notFound();

    // @ts-ignore
    const data = DOMAIN_DATA[params.domainId] || DOMAIN_DATA.revenue_health;
    const hasGovernanceSignals = (data.governance.overrides > 0 || data.governance.weakEvidence > 0);

    return (
        <main className="max-w-4xl mx-auto py-12 px-4">
            {/* 1. Domain Header */}
            <div className="mb-12 border-b border-data-200 pb-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">{domain.name}</h1>
                <p className="text-xl text-slate-600 font-medium leading-relaxed">
                    {domain.purpose}
                </p>
            </div>

            {/* 2. Domain State (Primary Element) */}
            <div className="bg-white border border-slate-200 rounded-lg p-8 mb-8 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Current State</span>
                        <div className="flex items-center gap-3">
                            <span className={`w-3 h-3 rounded-full ${data.state === 'Stable' ? 'bg-emerald-500' :
                                data.state === 'Improving' ? 'bg-blue-500' :
                                    'bg-amber-500'
                                }`}></span>
                            <span className="text-3xl font-bold text-slate-900">{data.state}</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Confidence</span>
                        <ConfidenceBadge level={ConfidenceLevel.HIGH} />
                        <p className="text-xs text-slate-400 mt-2 font-mono">Updated: Just now</p>
                    </div>
                </div>
            </div>

            {/* 3. System Interpretation */}
            <div className="mb-12">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-l-4 border-slate-900 pl-3">
                    System Interpretation
                </h3>
                <p className="text-lg text-slate-700 leading-relaxed font-medium">
                    {data.interpretation}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                {/* 4. Contributing Agent Swarms */}
                <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
                        Contributing Swarms
                    </h3>
                    <ul className="space-y-3">
                        {data.swarms.map((swarm: string) => (
                            <li key={swarm} className="group">
                                <Link href="#" className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded hover:border-slate-300 transition-colors">
                                    <div className="w-8 h-8 rounded bg-white border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-slate-600">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="3"></circle>
                                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                                        </svg>
                                    </div>
                                    <span className="font-medium text-slate-700">{swarm}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 5. Recent System Runs */}
                <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
                        Recent System Runs
                    </h3>
                    <div className="space-y-0 text-sm">
                        {data.runs.map((run: any, i: number) => (
                            <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                                <span className="font-medium text-slate-700">{run.name}</span>
                                <div className="flex items-center gap-3">
                                    <RunStateBadge state={run.status} />
                                    <div className={`w-1.5 h-1.5 rounded-full ${run.confidence === ConfidenceLevel.HIGH ? 'bg-emerald-400' :
                                        run.confidence === ConfidenceLevel.MEDIUM ? 'bg-blue-400' :
                                            'bg-amber-400'
                                        }`}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 6. Governance Signals - Only show if present */}
            {hasGovernanceSignals && (
                <div className="bg-slate-50 border border-slate-200 rounded p-6">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Governance Signals</h3>
                    <div className="flex gap-8 text-sm text-slate-600">
                        {data.governance.overrides > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="text-slate-400">Overrides Applied:</span>
                                <span className="font-mono font-bold text-slate-900">{data.governance.overrides}</span>
                            </div>
                        )}
                        {data.governance.weakEvidence > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="text-slate-400">Weak Evidence:</span>
                                <span className="font-mono font-bold text-slate-900">{data.governance.weakEvidence}</span>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </main>
    );
}
