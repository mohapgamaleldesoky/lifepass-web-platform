import { NavLink } from 'react-router-dom';
import { navByRole, roleConfig } from '../../config/roles';
import type { Role } from '../../types';
import { paths } from '../../routes/paths';
import { Avatar } from '../ui/Avatar';
import { Icon } from '../ui/Icon';
import { Logo } from '../ui/Logo';
import { useTheme } from '../../hooks/useTheme';

interface SidebarProps {
  role: Role;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ role, open, onClose }: SidebarProps) {
  const cfg = roleConfig[role];
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Workspace navigation" aria-hidden={undefined}>
      <div className="sidebar-head">
        <Logo />
        <button type="button" className="mobile-close" onClick={onClose} aria-label="Close navigation">
          ×
        </button>
      </div>

      <div className="role-pill">
        <Avatar name={cfg.name} small />
        <div>
          <strong>{cfg.name}</strong>
          <span>{cfg.detail}</span>
        </div>
        <Icon name="chevron" size={15} />
      </div>

      <nav className="side-nav">
        <span className="nav-label">WORKSPACE</span>
        {navByRole[role].map((item) => (
          <NavLink
            key={item.slug}
            to={paths.app(role, item.slug)}
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={onClose}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
            {item.badge && <b>{item.badge}</b>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-foot">
        <div>
          <Icon name="shield" />
          <span>
            <strong>Protected workspace</strong>
            <small>Access controls active</small>
          </span>
        </div>
        <button type="button" onClick={toggleTheme}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>
      </div>
    </aside>
  );
}
