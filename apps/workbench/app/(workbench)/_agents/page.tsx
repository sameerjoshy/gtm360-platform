import {
    PageHeader,
    ConfidenceBadge,
    SystemNotice
} from '@gtm360/ui';
import { ConfidenceLevel } from '@gtm360/canon';
import Link from 'next/link';

// Mock Agent Data
const SWARMS = [
    {
        name: "Market Focus",
        agents: [
            { id: "a1", name: "Account Identification", status: "Active", accuracy: ConfidenceLevel.HIGH, lastRun: "10m ago" },
            { id: "a2", name: "Market Intelligence", status: "Active", accuracy: ConfidenceLevel.MEDIUM, lastRun: "2h ago" },
            { id: "a3", name: "ICP Signals", status: "Learning", accuracy: ConfidenceLevel.LOW, lastRun: "1d ago" }
        ]
    },
    {
        name: "Sell Execution",
        agents: [
            { id: "a4", name: "Buying Group Mapping", status: "Active", accuracy: ConfidenceLevel.HIGH, lastRun: "5m ago" },
            { id: "a5", name: "Outreach Prep", status: "Active", accuracy: ConfidenceLevel.HIGH, lastRun: "30m ago" },
        ]
    },
    {
        name: "Close Discipline",
        agents: [
            { id: "a6", name: "Deal Risk Detection", status: "Active", accuracy: ConfidenceLevel.HIGH, lastRun: "1h ago" },
            { id: "a7", name: "Forecast Inputs", status: "Calibration", accuracy: ConfidenceLevel.MEDIUM, lastRun: "4h ago" },
        ]
    }
];

export default function AgentDirectoryPage() {
    return (
        <main className="max-w-5xl mx-auto py-12 px-4">
            <PageHeader
                title="Agent Directory"
                purpose="Registry of all active specialized agents across the revenue lifecycle."
            />

            <SystemNotice title="governance protocol">
                <p>
                    Agents operate within strictly defined permission scopes.
                    Performance is monitored continuously against the canonical evidence rules.
                </p>
            </SystemNotice>

            <div className="mt-12 space-y-12">
                {SWARMS.map((swarm) => (
                    <div key={swarm.name}>
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">
                            {swarm.name} Swarm
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {swarm.agents.map((agent) => (
                                <Link key={agent.id} href="#" className="block group">
                                    <div className="bg-white border border-slate-200 rounded-lg p-6 hover:border-slate-300 transition-all shadow-sm group-hover:shadow-md">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="w-10 h-10 rounded bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="3"></circle>
                                                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                                                </svg>
                                            </div>
                                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${agent.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                                                }`}>
                                                {agent.status}
                                            </span>
                                        </div>

                                        <h4 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                                            {agent.name}
                                        </h4>
                                        <p className="text-xs text-slate-500 mb-6">Last run: {agent.lastRun}</p>

                                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                            <span className="text-xs font-medium text-slate-400">Accuracy</span>
                                            <ConfidenceBadge level={agent.accuracy} showLabel={true} />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
