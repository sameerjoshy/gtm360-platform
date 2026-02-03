import {
    PageHeader,
    SystemNotice,
    ConfidenceBadge,
    tokens
} from '@gtm360/ui';
import { ConfidenceLevel, DOMAINS, getAllDomains } from '@gtm360/canon';

export default function WorkbenchHome() {
    const domains = getAllDomains();

    return (
        <main>
            <PageHeader
                title="GTM360 Workbench"
                purpose="Operator-led autonomous revenue system"
            />

            <SystemNotice title="System Status: Online">
                <p>
                    The workbench allows you to inspect, audit, and guide the autonomous agents
                    running your revenue system. This is an <strong>operator-first</strong> interface:
                    agents propose, you decide.
                </p>
            </SystemNotice>

            <div className="mb-12">
                <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
                    Active Domains
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {domains.map(domain => (
                        <div key={domain.id} className="p-6 bg-white border border-slate-200 rounded-lg">
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">{domain.name}</h3>
                            <p className="text-sm text-slate-600 mb-4 h-10">{domain.purpose}</p>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                <span className="text-xs font-medium text-slate-500">Active</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
