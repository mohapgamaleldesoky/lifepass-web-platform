import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { Icon } from '../ui/Icon';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../hooks/useAuth';
import { paths } from '../../routes/paths';

/**
 * Demo switcher: jumps between the signed-in workspace and the two public
 * responder screens. It is the only place that leaves the app shell.
 */
export function ProductSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const { session, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const onEmergency = location.pathname.startsWith('/emergency');
  const onFallAlert = location.pathname.startsWith('/alert');

  const handleSignOut = async () => {
    await signOut();
    navigate(paths.login, { replace: true });
  };

  return (
    <div className="product-switcher">
      <Logo />
      <nav aria-label="Demo screens">
        <Link className={`public-toggle ${onEmergency ? 'active' : ''}`} to={paths.emergency()}>
          <Icon name="spark" size={16} /> Public emergency view
        </Link>
        <Link className={`public-toggle ${onFallAlert ? 'active' : ''}`} to={paths.fallAlert()}>
          <Icon name="alert" size={16} /> Fall alert page
        </Link>
      </nav>
      <div className="switcher-actions">
        <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
        {session ? (
          <button type="button" className="public-toggle" onClick={handleSignOut}>
            Sign out
          </button>
        ) : (
          <Link className="public-toggle" to={paths.login}>
            Sign in
          </Link>
        )}
      </div>
    </div>
  );
}
