import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../../api';
import { useApi } from '../../hooks/useApi';
import { paths } from '../../routes/paths';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { Logo } from '../../components/ui/Logo';
import { StateBlock } from '../../components/ui/StateBlock';

export function FallAlertPage() {
  const { alertId = 'alert-4471' } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = useApi(() => api.public.getFallAlert(alertId), [alertId]);

  return (
    <div className="public-page">
      <header className="public-header">
        <Logo />
        <div>
          <Icon name="shield" size={17} /> Secure alert link
        </div>
      </header>

      <main className="public-content">
        {error ? (
          <section className="public-card">
            <StateBlock tone="error" title="This alert could not be opened" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
          </section>
        ) : loading || !data ? (
          <section className="emergency-identity lp-fall-hero" aria-busy="true">
            <p className="skeleton skeleton-line wide" />
            <p className="skeleton skeleton-line" />
          </section>
        ) : (
          <>
            <section className="emergency-identity lp-fall-hero">
              <div className="emergency-label">
                <span className="lp-fall-pulse" /> Fall detected
              </div>
              <div className="lp-fall-head">
                <div>
                  <small>PATIENT</small>
                  <h1>{data.patient.name}</h1>
                  <p>
                    Born {data.patient.birthDate} · {data.patient.sex} · {data.patient.bloodType}
                  </p>
                </div>
                <div className="lp-fall-time">
                  <small>ALERT FIRED</small>
                  <strong>{data.firedAt}</strong>
                  <span>{data.firedLabel}</span>
                </div>
              </div>
            </section>

            <div className="public-grid">
              <section className="public-card critical">
                <div className="public-card-title">
                  <span>
                    <Icon name="alert" size={18} /> Last known location
                  </span>
                  <Badge tone="danger">Live</Badge>
                </div>
                <div className="lp-map" role="img" aria-label={`Map preview of the last known location, ${data.address}`}>
                  <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
                    <rect width="400" height="220" fill="#eceaf5" />
                    <path d="M0 150 L400 120 M0 60 L400 90 M120 0 L150 220 M280 0 L250 220" stroke="#fff" strokeWidth="14" fill="none" />
                    <path d="M0 150 L400 120 M0 60 L400 90 M120 0 L150 220 M280 0 L250 220" stroke="#d9d5ea" strokeWidth="1" fill="none" />
                    <rect x="165" y="20" width="70" height="40" rx="8" fill="#dfeadf" />
                    <circle cx="205" cy="108" r="34" fill="#f16d7826" />
                    <circle cx="205" cy="108" r="12" fill="#f16d78" stroke="#fff" strokeWidth="4" />
                  </svg>
                </div>
                <div className="lp-fall-rows">
                  <div>
                    <span>Address</span>
                    <strong>{data.address}</strong>
                  </div>
                  <div>
                    <span>Coordinates</span>
                    <strong>
                      {data.coordinates} · accuracy {data.accuracy}
                    </strong>
                  </div>
                  <div>
                    <span>Source</span>
                    <strong>{data.source}</strong>
                  </div>
                </div>
                <a className="lp-fall-btn lp-fall-btn-danger" href={data.mapsUrl} target="_blank" rel="noreferrer">
                  Open in maps
                </a>
              </section>

              <section className="public-card">
                <div className="public-card-title">
                  <span>
                    <Icon name="clock" size={18} /> Alert timeline
                  </span>
                </div>
                <ol className="lp-fall-timeline">
                  {data.timeline.map((entry, index) => (
                    <li className={entry.done ? 'done' : undefined} key={`${entry.label}-${index}`}>
                      <strong>{entry.label}</strong>
                      <span>{entry.detail}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="public-card contact-card">
                <div className="public-card-title">
                  <span>
                    <Icon name="user" size={18} /> Alerted contact
                  </span>
                </div>
                <Avatar name={data.contact.name} small />
                <div>
                  <strong>{data.contact.name}</strong>
                  <span>{data.contact.relation}</span>
                </div>
                <div>
                  <p>{data.contact.notifiedAt}</p>
                </div>
              </section>

              <section className="public-card lp-fall-profile">
                <div className="public-card-title">
                  <span>
                    <Icon name="heart" size={18} /> Emergency profile
                  </span>
                </div>
                <p>Blood type, critical allergies and conditions for responders.</p>
                <button type="button" className="lp-fall-btn" onClick={() => navigate(paths.emergency(data.patient.id))}>
                  View {data.patient.name.split(' ')[0]}'s emergency profile
                </button>
              </section>

              <section className="public-card privacy-card lp-fall-backend">
                <Icon name="lock" size={22} />
                <div>
                  <strong>Enforced by the backend</strong>
                  <p>
                    What a responder sees on this page is decided by the LifePass backend, not by the page. Access is checked on every request and every view is logged. This
                    screen shows mock data.
                  </p>
                </div>
              </section>
            </div>

            <footer>
              <Icon name="shield" size={16} /> Opened from an emergency contact link · no sign-in required
            </footer>

            <p className="public-foot-link">
              <Link to={paths.login}>Staff sign in</Link>
            </p>
          </>
        )}
      </main>
    </div>
  );
}
