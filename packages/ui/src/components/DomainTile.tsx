/**
 * DomainTile Component
 * Displays a domain card for the swarm overview page
 * Uses canon Domain type
 */

import React from 'react';
import { Domain } from '@gtm360/canon';
import { ArrowRight } from 'lucide-react';

interface DomainTileProps {
    domain: Domain;
    onClick?: () => void;
}

export const DomainTile: React.FC<DomainTileProps> = ({ domain, onClick }) => {
    return (
        <button
            onClick={onClick}
            className="group w-full text-left p-6 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:shadow-md transition-all duration-200"
        >
            <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-slate-700">
                    {domain.name}
                </h3>
                <ArrowRight
                    size={20}
                    className="text-slate-400 group-hover:text-slate-600 group-hover:translate-x-1 transition-all"
                />
            </div>

            <p className="text-sm text-slate-600 mb-2">
                {domain.purpose}
            </p>

            <p className="text-xs text-slate-500 leading-relaxed">
                {domain.description}
            </p>
        </button>
    );
};

export default DomainTile;
