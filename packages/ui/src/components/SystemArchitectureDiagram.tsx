/**
 * System Architecture Diagram
 * Visualizes RevOS: One system, continuous operation, governed agent swarms.
 * NOT a dashboard. Structural, neutral, diagrammatic.
 */
import React from 'react';

const Motions = [
    {
        title: 'Market',
        caption: 'Where we focus',
        swarms: [
            'Account Identification',
            'Market Intelligence',
            'ICP Signals'
        ]
    },
    {
        title: 'Sell',
        caption: 'How we engage',
        swarms: [
            'Buying Group Mapping',
            'Signal Detection',
            'Outreach Prep'
        ]
    },
    {
        title: 'Close',
        caption: 'How we convert',
        swarms: [
            'Deal Risk Detection',
            'Forecast Inputs',
            'Pipeline Hygiene'
        ]
    },
    {
        title: 'Expand',
        caption: 'How value compounds',
        swarms: [
            'Expansion Signals',
            'Account Health',
            'Renewal Risk'
        ]
    }
];

export const SystemArchitectureDiagram = () => {
    return (
        <div className="w-full bg-white border border-slate-200 rounded-lg p-8 shadow-sm">
            {/* Top System Layer */}
            <div className="w-full bg-slate-100 border border-slate-300 rounded-md py-3 px-6 mb-8 flex justify-between items-center">
                <span className="font-bold text-slate-800 uppercase tracking-widest text-sm">RevOS</span>
                <div className="flex gap-4 text-xs font-medium text-slate-500 uppercase tracking-wide">
                    <span>Visibility</span>
                    <span className="text-slate-300">•</span>
                    <span>Execution</span>
                    <span className="text-slate-300">•</span>
                    <span>Governance</span>
                </div>
            </div>

            {/* Middle Layer - Revenue Motions */}
            <div className="grid grid-cols-4 gap-4 mb-8">
                {Motions.map((motion) => (
                    <div key={motion.title} className="text-center">
                        <div className="border-b-2 border-slate-200 pb-4 mb-4">
                            <h3 className="text-lg font-bold text-slate-900">{motion.title}</h3>
                            <p className="text-xs text-slate-500 uppercase tracking-wide mt-1">{motion.caption}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Layer - AI Agent Swarms */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                {Motions.map((motion) => (
                    <div key={motion.title + '-swarms'} className="space-y-4">
                        <div className="text-center">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50 px-2 py-1 rounded">
                                AI Agent Swarms
                            </span>
                        </div>

                        <div className="space-y-2">
                            {motion.swarms.map((swarm) => (
                                <div key={swarm} className="flex items-center gap-2 p-2 bg-slate-50 rounded border border-slate-100">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                                    <span className="text-xs font-medium text-slate-600 leading-tight text-left">
                                        {swarm}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Caption */}
            <div className="text-center border-t border-slate-100 pt-6">
                <p className="text-sm text-slate-500 italic">
                    RevOS coordinates specialized AI agent swarms across the revenue lifecycle, providing continuous visibility, disciplined execution, and governed control.
                </p>
            </div>
        </div>
    );
};
