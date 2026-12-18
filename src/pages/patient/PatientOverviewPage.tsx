import { Link } from 'react-router-dom';
import { api } from '../../api';
import { useApi } from '../../hooks/useApi';
import { useAuth } from '../../hooks/useAuth';
import { paths } from '../../routes/paths';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { Logo } from '../../components/ui/Logo';
import { MetricGrid } from '../../components/ui/MetricGrid';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { StateBlock } from '../../components/ui/StateBlock';
import { Timeline } from '../../components/ui/Timeline';

export function PatientOverviewPage() {
  const { session } = useAuth();
  const { data, loading, error, reload } = useApi(() => api.patient.getOverview(), []);
  const profile = data?.profile;

  return (
    <div className="dashboard-grid">
      <div className="main-column">
        <section className="hero-card">
          <div>
            <Badge tone="success">Emergency profile active</Badge>
            <h1>
              Your health identity,
              <br />
              <em>ready when it matters.</em>
            </h1>
            <p>Your LifePass gives trusted responders fast access to the information you choose.</p>
            <div className="button-row">
              <Link className="btn btn-primary" to={paths.app('patient', 'lifepass-card')}>
                <Icon name="card" size={17} /> View digital card
              </Link>
              <Link className="btn btn-secondary" to={paths.app('patient', 'medical-profile')}>
                <Icon name="heart" size={17} /> Update medical profile
              </Link>
            </div>
          </div>

          <div className="mini-pass">
            <div className="pass-top">
              <Logo compact />
              <Icon name="spark" />
            </div>
            <div className="pass-avatar">
              <Avatar name={session?.user.name ?? 'Maya Anderson'} />
            </div>
            <div>
              <small>LIFEPASS MEMBER</small>
              <strong>{session?.user.name ?? 'Maya Anderson'}</strong>
              <span>{profile ? `${profile.bloodType.replace('+', ' positive')} · ${profile.id}` : 'Loading card…'}</span>
            </div>
            <div className="wave-lines" aria-hidden="true" />
          </div>
        </section>

        <MetricGrid metrics={data?.metrics} loading={loading} />

        <Panel labelledBy="health-summary">
          <SectionTitle
            id="health-summary"
            eyebrow="HEALTH SUMMARY"
            title="Essential medical details"
            action={
              <Link className="text-action" to={paths.app('patient', 'medical-profile')}>
                Manage profile <Icon name="arrow" size={16} />
              </Link>
            }
          />
          {error ? (
            <StateBlock tone="error" title="We could not load your medical details" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
          ) : loading || !profile ? (
            <div className="health-grid" aria-busy="true">
              {[0, 1, 2, 3].map((index) => (
                <div className="health-item" key={index}>
                  <span className="skeleton skeleton-line" />
                  <span className="skeleton skeleton-line wide" />
                  <span className="skeleton skeleton-line" />
                </div>
              ))}
            </div>
          ) : (
            <div className="health-grid">
              <div className="health-item blood">
                <span>Blood type</span>
                <strong>{profile.bloodType}</strong>
                <small>Confirmed {profile.lastConfirmed}</small>
              </div>
              <div className="health-item">
                <span>
                  <Icon name="alert" size={17} /> Allergies
                </span>
                <strong>{profile.allergies.length ? profile.allergies.map((item) => item.name).join(', ') : 'None recorded'}</strong>
                <small>{profile.allergies.length} critical alert{profile.allergies.length === 1 ? '' : 's'}</small>
              </div>
              <div className="health-item">
                <span>
                  <Icon name="heart" size={17} /> Conditions
                </span>
                <strong>{profile.conditions.length ? profile.conditions.map((item) => item.name).join(', ') : 'None recorded'}</strong>
                <small>{profile.conditions[0]?.status ?? '—'}</small>
              </div>
              <div className="health-item">
                <span>
                  <Icon name="document" size={17} /> Medications
                </span>
                <strong>{profile.medications.length ? profile.medications.map((item) => item.name).join(', ') : 'None recorded'}</strong>
                <small>{profile.medications[0] ? `${profile.medications[0].schedule} · ${profile.medications[0].dose}` : '—'}</small>
              </div>
            </div>
          )}
        </Panel>
      </div>

      <aside className="side-column">
        <Panel className="emergency-panel">
          <div className="panel-icon danger">
            <Icon name="alert" />
          </div>
          <h3>Emergency contact</h3>
          {profile ? (
            <>
              <Avatar name={profile.contact.name} />
              <strong>{profile.contact.name}</strong>
              <span>{profile.contact.relation}</span>
              <Link className="btn btn-secondary" to={paths.app('patient', 'emergency-details')}>
                View details
              </Link>
            </>
          ) : (
            <p className="muted">Loading contact…</p>
          )}
        </Panel>

        <Panel className="activity-panel">
          <SectionTitle title="Recent activity" />
          {data?.activity ? (
            <Timeline items={data.activity.map((item) => ({ title: item.title, detail: item.detail }))} />
          ) : error ? (
            <StateBlock tone="error" title="Activity unavailable" hint={error.message} />
          ) : (
            <div aria-busy="true">
              {[0, 1, 2].map((index) => (
                <p className="skeleton skeleton-line wide" key={index} />
              ))}
            </div>
          )}
        </Panel>
      </aside>
    </div>
  );
}
