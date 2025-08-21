'use client';

import { type ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'glass';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className={`
      flex flex-col min-h-screen font-sans
      ${variant === 'glass' 
        ? 'bg-gradient-to-br from-bg/80 to-surface/80 backdrop-blur-sm' 
        : 'bg-bg'
      }
    `}>
      {children}
    </div>
  );
}
