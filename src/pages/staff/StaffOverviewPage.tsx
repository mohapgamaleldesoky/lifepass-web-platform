import { Link } from 'react-router-dom';
import { api } from '../../api';
import { useApi } from '../../hooks/useApi';
import { paths } from '../../routes/paths';
import type { Role } from '../../types';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DataTable, type Column } from '../../components/ui/DataTable';
import { Icon } from '../../components/ui/Icon';
import { MetricGrid } from '../../components/ui/MetricGrid';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { StateBlock } from '../../components/ui/StateBlock';
import type { PatientRow } from '../../types';

const copy: Record<'doctor' | 'nurse' | 'receptionist', { title: string; subtitle: string; button: string; cta: string; queue: string }> = {
  doctor: {
    title: 'Clinical workspace',
    subtitle: 'Review today’s patients and complete care documentation.',
    button: 'Find a patient',
    cta: 'patient-search',
    queue: 'TODAY’S SCHEDULE',
  },
  nurse: {
    title: 'Care coordination',
    subtitle: 'Your assigned patients, vitals, and handover priorities.',
    button: 'Record vital signs',
    cta: 'record-vitals',
    queue: 'ASSIGNED CARE',
  },
  receptionist: {
    title: 'Front desk overview',
    subtitle: 'Coordinate check-ins while keeping medical records private.',
    button: 'Identify patient',
    cta: 'identify-patient',
    queue: 'TODAY’S ARRIVALS',
  },
};

export function StaffOverviewPage({ role }: { role: 'doctor' | 'nurse' | 'receptionist' }) {
  const { data, loading, error, reload } = useApi(() => api.staff.getOverview(role), [role]);
  const text = copy[role];

  const columns: Column<PatientRow>[] = [
    {
      key: 'name',
      header: 'Patient',
      render: (row) => (
        <div className="person-cell">
          <Avatar name={row.name} small />
          <div>
            <strong>{row.name}</strong>
            <small>{row.id}</small>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge tone={row.status === 'Waiting' ? 'warning' : 'neutral'}>{row.status}</Badge>,
    },
    { key: 'time', header: role === 'receptionist' ? 'Check-in' : 'Appointment' },
    {
      key: 'flag',
      header: 'Flag',
      render: (row) => <span className={row.flag === 'Standard' ? 'muted' : 'risk'}>{row.flag}</span>,
    },
  ];

  return (
    <div className="main-column full">
      <section className="welcome-strip">
        <div>
          <Badge tone={role === 'doctor' ? 'success' : 'purple'}>
            {role === 'doctor' ? 'Identity verified' : role === 'nurse' ? 'Shift · 07:00–19:00' : 'North Wing · Online'}
          </Badge>
          <h1>{text.title}</h1>
          <p>{text.subtitle}</p>
        </div>
        <Link className="btn btn-primary" to={paths.app(role as Role, text.cta)}>
          <Icon name={role === 'nurse' ? 'activity' : 'search'} size={17} /> {text.button}
        </Link>
      </section>

      <MetricGrid metrics={data?.metrics} loading={loading} />

      <div className="split-panels">
        <Panel className="grow">
          <SectionTitle
            eyebrow={text.queue}
            title={role === 'nurse' ? 'Patients requiring attention' : 'Patient queue'}
            action={
              <Link className="text-action" to={paths.app(role as Role, role === 'nurse' ? 'assigned-patients' : role === 'receptionist' ? 'recent-check-ins' : 'visits')}>
                View all <Icon name="arrow" size={16} />
              </Link>
            }
          />
          <DataTable
            caption="Patient queue"
            columns={columns}
            rows={data?.queue}
            rowKey={(row) => row.id}
            loading={loading}
            error={error ?? undefined}
            onRetry={reload}
            emptyTitle="No patients in the queue"
            emptyHint="New check-ins appear here as reception registers them."
          />
        </Panel>

        <Panel className="focus-panel">
          <SectionTitle title={role === 'receptionist' ? 'Privacy boundary' : 'Care priorities'} />
          {error ? (
            <StateBlock tone="error" title="Priorities unavailable" hint={error.message} />
          ) : role === 'receptionist' ? (
            <div className="privacy-note">
              <Icon name="lock" />
              <strong>Basic identity only</strong>
              <p>Your role can access contact and registration details. Medical records remain restricted.</p>
              <Badge tone="success">Access policy active</Badge>
            </div>
          ) : loading || !data ? (
            <div aria-busy="true">
              {[0, 1, 2].map((index) => (
                <p className="skeleton skeleton-line wide" key={index} />
              ))}
            </div>
          ) : data.priorities.length === 0 ? (
            <StateBlock title="Nothing urgent right now" hint="New priorities appear as patients are triaged." />
          ) : (
            <div className="priority-list">
              {data.priorities.map((item) => (
                <div className="priority" key={item.id}>
                  <span className={item.urgent ? 'urgent' : ''}>{item.time}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <small>{item.detail}</small>
                  </div>
                  <Icon name="chevron" size={16} />
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
