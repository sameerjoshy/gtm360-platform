import {
    SystemArchitectureDiagram,
    DomainSnapshot,
    RevOSLogo
} from '@gtm360/ui';
import { ConfidenceLevel, DOMAINS, getAllDomains } from '@gtm360/canon';
import Link from 'next/link';

export default function RevOSHome() {
    const domains = getAllDomains();

    // Mock states for the snapshot strip (as per spec example)
    // TODO: replace with system_state table
    const domainStates = {
        revenue_health: { state: 'Stable', confidence: ConfidenceLevel.HIGH },
        market_focus: { state: 'Drifting', confidence: ConfidenceLevel.MEDIUM },
        growth_execution: { state: 'Uneven', confidence: ConfidenceLevel.MEDIUM },
        customer_momentum: { state: 'Stable', confidence: ConfidenceLevel.HIGH },
        system_governance: { state: 'Improving', confidence: ConfidenceLevel.HIGH },
    };

    return (
        <main className="max-w-6xl mx-auto py-12 px-4">
            {/* 1. Header & Hero */}
            <div className="mb-16 text-center">
                <div className="flex justify-center mb-6">
                    <RevOSLogo className="h-10 scale-125" />
                </div>

                <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-3">
                    RevOS — a 24×7 revenue system for structured, scalable growth.
                </h1>

                <p className="text-xl text-slate-500 font-medium max-w-3xl mx-auto">
                    Powered by AI agents that keep clarity, consistency, and execution discipline intact across the revenue engine.
                </p>
            </div>

            {/* 2. Primary Graphic - System Architecture */}
            <div className="mb-16">
                <SystemArchitectureDiagram />
            </div>

            {/* 3. Domain Snapshot Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {domains.map((domain) => {
                    // @ts-ignore - using mock map above
                    const status = domainStates[domain.id] || { state: 'Stable', confidence: ConfidenceLevel.MEDIUM };

                    return (
                        <Link key={domain.id} href={`/workbench/swarms/${domain.id}`} className="block">
                            <DomainSnapshot
                                domain={domain}
                                state={status.state}
                                confidence={status.confidence}
                            />
                        </Link>
                    );
                })}
            </div>
        </main>
    );
}
