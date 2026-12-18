import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { paths } from '../routes/paths';
import { Icon } from '../components/ui/Icon';
import { Logo } from '../components/ui/Logo';

export function NotFoundPage() {
  const { session } = useAuth();
  const home = session ? paths.app(session.user.role) : paths.login;

  return (
    <div className="public-page not-found">
      <header className="public-header">
        <Logo />
        <div>
          <Icon name="shield" size={17} /> LifePass
        </div>
      </header>
      <main className="public-content">
        <section className="public-card not-found-card">
          <span className="eyebrow">404</span>
          <h1>This page is not part of the workspace</h1>
          <p>The link may be out of date, or the screen may belong to a different role.</p>
          <div className="button-row">
            <Link className="btn btn-primary" to={home}>
              Go back to the workspace
            </Link>
            <Link className="btn btn-secondary" to={paths.emergency()}>
              Open the public emergency view
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
