import { Link, useParams } from 'react-router-dom';
import { api } from '../../api';
import { useApi } from '../../hooks/useApi';
import { paths } from '../../routes/paths';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { Logo } from '../../components/ui/Logo';
import { StateBlock } from '../../components/ui/StateBlock';

export function PublicEmergencyPage() {
  const { cardId = 'LP-2048-91' } = useParams();
  const { data, loading, error, reload } = useApi(() => api.public.getEmergencyProfile(cardId), [cardId]);

  return (
    <div className="public-page">
      <header className="public-header">
        <Logo />
        <div>
          <Icon name="shield" size={17} /> Verified LifePass profile
        </div>
      </header>

      <main className="public-content">
        {error ? (
          <section className="public-card">
            <StateBlock tone="error" title="This profile could not be opened" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
          </section>
        ) : loading || !data ? (
          <section className="emergency-identity" aria-busy="true">
            <p className="skeleton skeleton-line wide" />
            <p className="skeleton skeleton-line" />
          </section>
        ) : (
          <>
            <section className="emergency-identity">
              <div className="emergency-label">
                <span />
                <strong>Emergency medical information</strong>
                <small>Last confirmed {data.lastConfirmed}</small>
              </div>
              <div className="identity-row">
                <Avatar name={data.name} />
                <div>
                  <span>PATIENT</span>
                  <h1>{data.name}</h1>
                  <p>
                    Born {data.birthDate} · {data.sex}
                  </p>
                </div>
                <div className="blood-large">
                  <span>BLOOD TYPE</span>
                  <strong>{data.bloodType}</strong>
                </div>
              </div>
            </section>

            <div className="public-grid">
              <section className="public-card critical">
                <div className="public-card-title">
                  <span>
                    <Icon name="alert" /> Critical allergies
                  </span>
                  <Badge tone="danger">{data.allergies.length} alerts</Badge>
                </div>
                {data.allergies.length === 0 ? (
                  <p className="muted">No critical allergies recorded.</p>
                ) : (
                  data.allergies.map((allergy) => (
                    <div className="allergy" key={allergy.name}>
                      <strong>{allergy.name}</strong>
                      <span>{allergy.severity}</span>
                    </div>
                  ))
                )}
              </section>

              <section className="public-card">
                <div className="public-card-title">
                  <span>
                    <Icon name="heart" /> Medical conditions
                  </span>
                </div>
                {data.conditions.length === 0 ? (
                  <p className="muted">No conditions recorded.</p>
                ) : (
                  data.conditions.map((condition) => (
                    <div className="condition" key={condition.name}>
                      <strong>{condition.name}</strong>
                      <Badge tone="success">{condition.status}</Badge>
                      <span>{condition.note}</span>
                    </div>
                  ))
                )}
              </section>

              <section className="public-card contact-card">
                <div className="public-card-title">
                  <span>
                    <Icon name="user" /> Emergency contact
                  </span>
                </div>
                <Avatar name={data.contact.name} />
                <div>
                  <strong>{data.contact.name}</strong>
                  <span>{data.contact.relation}</span>
                  <p>{data.contact.phone}</p>
                </div>
                <a className="btn btn-primary" href={`tel:${data.contact.phone.replace(/[^\d+]/g, '')}`}>
                  Call contact
                </a>
              </section>

              <section className="public-card privacy-card">
                <Icon name="lock" />
                <div>
                  <strong>Private by design</strong>
                  <p>
                    Only emergency information approved by {data.name.split(' ')[0]} is shown. Full medical records require verified professional access.
                  </p>
                </div>
              </section>
            </div>

            <footer>
              <Icon name="shield" size={16} /> This public page is not authentication. Access is logged and protected by LifePass.
            </footer>

            <p className="public-foot-link">
              <Link to={paths.fallAlert()}>Open the fall alert page</Link>
            </p>
          </>
        )}
      </main>
    </div>
  );
}
