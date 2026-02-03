import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
// Import UI styles
import '@gtm360/ui/dist/index.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
    title: 'RevOS Workbench',
    description: 'Revenue Operating System',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${mono.variable} font-sans bg-slate-50 text-slate-900 antialiased`}>
                {children}
            </body>
        </html>
    );
}
