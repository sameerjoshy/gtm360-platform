/**
 * RevOS Logo
 * Sibling to GTM-360, feels like a platform mark.
 * Clean, modern, enterprise-grade. No AI clichés.
 */
import React from 'react';
import { tokens } from '../tokens';

export const RevOSLogo = ({ className = "h-8" }: { className?: string }) => {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            {/* Structural symbol - abstract system node */}
            <svg viewBox="0 0 24 24" fill="none" className="w-auto h-full text-slate-800" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
                <path d="M10 6.5h7.5a1.5 1.5 0 0 1 1.5 1.5v6" className="text-slate-400" strokeWidth="2" />
                <path d="M14 17.5H6.5a1.5 1.5 0 0 1-1.5-1.5v-6" className="text-slate-400" strokeWidth="2" />
            </svg>

            {/* Wordmark */}
            <span className="font-sans font-bold text-slate-900 tracking-tight text-xl">
                RevOS
            </span>
        </div>
    );
};
