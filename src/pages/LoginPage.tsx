import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { toApiError, usingMockApi, type ApiError } from '../api';
import { roleConfig } from '../config/roles';
import { useAuth } from '../hooks/useAuth';
import { paths } from '../routes/paths';
import { ROLES, type Role } from '../types';
import { Button } from '../components/ui/Button';
import { Field, TextInput } from '../components/ui/Field';
import { Icon } from '../components/ui/Icon';
import { InlineNote } from '../components/ui/InlineNote';
import { Logo } from '../components/ui/Logo';

export function LoginPage() {
  const { session, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState<Role>('patient');
  const [email, setEmail] = useState(roleConfig.patient.email);
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<ApiError | null>(null);

  if (session) return <Navigate to={paths.app(session.user.role)} replace />;

  const pickRole = (next: Role) => {
    setRole(next);
    setEmail(roleConfig[next].email);
    setFailure(null);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setFailure(null);
    try {
      const next = await signIn({ email, password, role });
      const from = (location.state as { from?: string } | null)?.from;
      navigate(from && from.startsWith('/app/') ? from : paths.app(next.user.role), { replace: true });
    } catch (error) {
      setFailure(toApiError(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="lp-login">
      <aside className="lp-login-hero">
        <Logo />
        <div className="lp-login-copy">
          <span className="eyebrow">EMERGENCY HEALTH IDENTITY</span>
          <h1>
            Your health identity,
            <br />
            ready when it matters.
          </h1>
          <p>LifePass gives trusted responders fast access to the information you choose, and keeps every access on the record.</p>
          <ul>
            <li>
              <Icon name="shield" size={18} />
              <span>Protected workspace with role-based access</span>
            </li>
            <li>
              <Icon name="card" size={18} />
              <span>NFC card opens a private emergency profile</span>
            </li>
            <li>
              <Icon name="activity" size={18} />
              <span>Every scan and view is logged in the audit trail</span>
            </li>
          </ul>
        </div>
        <small>Protected workspace · Access controls active</small>
      </aside>

      <main className="lp-login-panel">
        <form className="lp-login-card" onSubmit={submit} noValidate aria-busy={busy}>
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to LifePass</h2>
          <p className="lp-login-sub">Choose your workspace and sign in with your account.</p>

          <div className="lp-role-grid" role="radiogroup" aria-label="Sign in as">
            {ROLES.map((key) => (
              <button
                type="button"
                key={key}
                role="radio"
                aria-checked={role === key}
                className={role === key ? 'active' : ''}
                onClick={() => pickRole(key)}
              >
                {roleConfig[key].label}
              </button>
            ))}
          </div>

          <Field label="Email" icon="user" error={failure?.fieldErrors?.email}>
            {({ id, describedBy }) => (
              <TextInput
                id={id}
                describedBy={describedBy}
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@hospital.org"
                autoComplete="username"
                invalid={Boolean(failure?.fieldErrors?.email)}
              />
            )}
          </Field>

          <Field label="Password" icon="lock" error={failure?.fieldErrors?.password}>
            {({ id, describedBy }) => (
              <TextInput
                id={id}
                describedBy={describedBy}
                type={show ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                invalid={Boolean(failure?.fieldErrors?.password)}
                trailing={
                  <button type="button" className="lp-show" onClick={() => setShow(!show)} aria-pressed={show}>
                    {show ? 'Hide' : 'Show'}
                  </button>
                }
              />
            )}
          </Field>

          <div className="lp-login-row">
            <span>{usingMockApi ? 'Demo workspace: any password works' : 'Accounts are managed by your organization'}</span>
            <button type="button" className="lp-link">
              Forgot password?
            </button>
          </div>

          {failure && !failure.fieldErrors && <InlineNote tone="error">{failure.message}</InlineNote>}

          <Button type="submit" className="lp-submit" loading={busy} block>
            {busy ? 'Signing in…' : 'Sign in'}
          </Button>

          <div className="lp-divider">
            <span>or</span>
          </div>

          <Link className="btn btn-secondary lp-submit" to={paths.emergency()}>
            <Icon name="spark" size={17} /> Open public emergency view
          </Link>
          <Link className="btn btn-secondary lp-submit lp-gap" to={paths.fallAlert()}>
            <Icon name="alert" size={17} /> Open fall alert page
          </Link>

          <small className="lp-login-foot">Responders do not need an account. Scanning a LifePass card opens the emergency view.</small>
        </form>
      </main>
    </div>
  );
}
