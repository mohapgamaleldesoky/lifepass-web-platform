import { useEffect, useState, type ReactNode } from 'react';
import type { Role } from '../../types';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface AppShellProps {
  role: Role;
  children: ReactNode;
  searchTarget: string;
}

export function AppShell({ role, children, searchTarget }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <div className="app-shell">
      <Sidebar role={role} open={menuOpen} onClose={() => setMenuOpen(false)} />
      {menuOpen && <button type="button" className="sidebar-overlay" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <div className="workspace">
        <Topbar role={role} onOpenMenu={() => setMenuOpen(true)} searchTarget={searchTarget} />
        <main className="workspace-main" id="main">
          {children}
        </main>
      </div>
    </div>
  );
}
