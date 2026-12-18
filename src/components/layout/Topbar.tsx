import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROLES, type Role } from '../../types';
import { roleConfig } from '../../config/roles';
import { paths } from '../../routes/paths';
import { useAuth } from '../../hooks/useAuth';
import { Avatar } from '../ui/Avatar';
import { Icon } from '../ui/Icon';

interface TopbarProps {
  role: Role;
  onOpenMenu: () => void;
  searchTarget: string;
}

export function Topbar({ role, onOpenMenu, searchTarget }: TopbarProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { session, switchRole, canSwitchRole } = useAuth();
  const cfg = roleConfig[role];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `${searchTarget}?q=${encodeURIComponent(term)}` : searchTarget);
  };

  const handleRoleChange = async (next: Role) => {
    if (next === role) return;
    if (canSwitchRole) {
      await switchRole(next);
      navigate(paths.app(next), { replace: true });
      return;
    }
    navigate(paths.app(next), { replace: true });
  };

  return (
    <header className="topbar">
      <button type="button" className="menu-button" onClick={onOpenMenu} aria-label="Open navigation">
        <Icon name="menu" />
      </button>

      <form className="global-search" role="search" onSubmit={submit}>
        <Icon name="search" size={18} />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search patients, records, or actions"
          aria-label="Search this workspace"
        />
        <kbd aria-hidden="true">⌘ K</kbd>
      </form>

      {canSwitchRole && (
        <div className="role-switch">
          <label htmlFor="role-switch">View as</label>
          <select id="role-switch" value={role} onChange={(event) => handleRoleChange(event.target.value as Role)}>
            {ROLES.map((key) => (
              <option value={key} key={key}>
                {roleConfig[key].label}
              </option>
            ))}
          </select>
        </div>
      )}

      <button type="button" className="icon-button notification" onClick={() => navigate(searchTarget)} aria-label="Notifications">
        <Icon name="bell" />
        <span aria-hidden="true" />
      </button>

      <span title={session?.user.email ?? cfg.email}>
        <Avatar name={cfg.name} small />
      </span>
    </header>
  );
}
