/**
 * SystemNotice Component
 * Displays what the system does/doesn't do
 * Used on App Home and domain pages
 */

import React from 'react';

interface SystemNoticeProps {
    title?: string;
    children: React.ReactNode;
}

export const SystemNotice: React.FC<SystemNoticeProps> = ({
    title = "What this system is",
    children
}) => {
    return (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 mb-8">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3">
                {title}
            </h3>
            <div className="text-slate-700 text-sm leading-relaxed space-y-2">
                {children}
            </div>
        </div>
    );
};

export default SystemNotice;
