/**
 * PageHeader Component
 * Standard header for all workbench pages
 * Title + one-line purpose
 */

import React from 'react';

interface PageHeaderProps {
    title: string;
    purpose: string;
    children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
    title,
    purpose,
    children
}) => {
    return (
        <div className="mb-8">
            <h1 className="text-3xl font-semibold text-slate-900 mb-2">
                {title}
            </h1>
            <p className="text-slate-600 text-base mb-4">
                {purpose}
            </p>
            {children}
        </div>
    );
};

export default PageHeader;
