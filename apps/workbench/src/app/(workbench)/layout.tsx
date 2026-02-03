import { ReactNode } from 'react';

/**
 * Workbench Layout
 * - Adds standard padding/margins
 * - Will eventually include Sidebar/Header
 */
export default function WorkbenchLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen p-8 max-w-7xl mx-auto">
            {children}
        </div>
    );
}
