import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DataTable, type Column } from '../../components/ui/DataTable';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import type { PatientRecord, PatientRow } from '../../types';
import type { CheckInRow } from '../../api';

function useFilter<T>(rows: T[] | undefined, query: string, pick: (row: T) => string) {
  if (!query) return rows;
  return rows?.filter((row) => pick(row).toLowerCase().includes(query.toLowerCase()));
}

export function PatientRecordsPage() {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const { data, loading, error, reload } = useApi(() => api.staff.listRecords(), []);
  const rows = useFilter(data, query, (row) => `${row.patientName} ${row.title}`);

  const columns: Column<PatientRecord>[] = [
    { key: 'title', header: 'Record', render: (row) => <strong>{row.title}</strong> },
    {
      key: 'patientName',
      header: 'Patient',
      render: (row) => (
        <div className="person-cell">
          <Avatar name={row.patientName} small />
          <div>
            <strong>{row.patientName}</strong>
            <small>{row.updatedAt}</small>
          </div>
        </div>
      ),
    },
    { key: 'summary', header: 'Summary' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge tone={row.status === 'Review' ? 'warning' : 'success'}>{row.status}</Badge>,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="DOCTOR WORKSPACE"
        title="Patient records"
        description="Records you are authorised to read, with provenance on every entry."
        actions={<Button kind="secondary" onClick={reload} disabled={loading}>Refresh</Button>}
      />
      <Panel>
        <DataTable
          caption="Patient records"
          columns={columns}
          rows={rows}
          rowKey={(row) => row.id}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyTitle={query ? 'No record matches that search' : 'No records yet'}
          emptyHint={query ? 'Try a different patient or record name.' : 'Records appear as consultations are documented.'}
        />
      </Panel>
    </>
  );
}

export function VisitsPage() {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const { data, loading, error, reload } = useApi(() => api.staff.listVisits(), []);
  const rows = useFilter(data, query, (row) => `${row.name} ${row.id}`);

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
    { key: 'time', header: 'Appointment' },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={row.status === 'Waiting' ? 'warning' : 'neutral'}>{row.status}</Badge> },
    { key: 'flag', header: 'Flag', render: (row) => <span className={row.flag === 'Standard' ? 'muted' : 'risk'}>{row.flag}</span> },
  ];

  return (
    <>
      <PageHeader eyebrow="DOCTOR WORKSPACE" title="Visits" description="Today’s schedule across your clinics." />
      <Panel>
        <DataTable
          caption="Today's visits"
          columns={columns}
          rows={rows}
          rowKey={(row) => row.id}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyTitle="No visits scheduled today"
          emptyHint="The schedule refreshes when reception checks a patient in."
        />
      </Panel>
    </>
  );
}

export function AssignedPatientsPage() {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const { data, loading, error, reload } = useApi(() => api.staff.listAssignedPatients(), []);
  const rows = useFilter(data, query, (row) => `${row.name} ${row.id}`);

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
    { key: 'status', header: 'Status', render: (row) => <Badge tone={row.status === 'Waiting' ? 'warning' : 'neutral'}>{row.status}</Badge> },
    { key: 'time', header: 'Next task' },
    { key: 'flag', header: 'Flag', render: (row) => <span className={row.flag === 'Standard' ? 'muted' : 'risk'}>{row.flag}</span> },
  ];

  return (
    <>
      <PageHeader eyebrow="NURSE WORKSPACE" title="Assigned patients" description="Everyone on your shift, with the next task for each." />
      <Panel>
        <DataTable
          caption="Assigned patients"
          columns={columns}
          rows={rows}
          rowKey={(row) => row.id}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyTitle="No patients assigned"
          emptyHint="Assignments appear when the shift handover completes."
        />
      </Panel>
    </>
  );
}

export function CheckInsPage() {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const { data, loading, error, reload } = useApi(() => api.staff.listCheckIns(), []);
  const rows = useFilter(data, query, (row) => `${row.name} ${row.card}`);

  const columns: Column<CheckInRow>[] = [
    {
      key: 'name',
      header: 'Patient',
      render: (row) => (
        <div className="person-cell">
          <Avatar name={row.name} small />
          <div>
            <strong>{row.name}</strong>
            <small>{row.card}</small>
          </div>
        </div>
      ),
    },
    { key: 'desk', header: 'Desk' },
    { key: 'time', header: 'Check-in' },
    { key: 'state', header: 'State', render: (row) => <Badge tone={row.state === 'Waiting' ? 'warning' : 'success'}>{row.state}</Badge> },
  ];

  return (
    <>
      <PageHeader eyebrow="RECEPTION WORKSPACE" title="Recent check-ins" description="Today’s arrivals at your desk." />
      <Panel>
        <DataTable
          caption="Recent check-ins"
          columns={columns}
          rows={rows}
          rowKey={(row) => row.id}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyTitle="No check-ins yet today"
          emptyHint="Scan a card or register a patient to start the queue."
        />
      </Panel>
    </>
  );
}

export function DoctorVerificationPage() {
  const { data } = useApi(() => api.staff.listRecords(), []);
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <>
      <PageHeader eyebrow="DOCTOR WORKSPACE" title="Verification" description="Your professional verification status and the documents behind it." />
      <div className="detail-grid">
        <Panel className="detail-main">
          <div className="detail-header">
            <div>
              <span className="eyebrow">STATUS</span>
              <h1>Verified clinician</h1>
              <p>Cardiology · St. Joseph Medical Center</p>
            </div>
            <Badge tone="success">Renewal Mar 2027</Badge>
          </div>
          <dl className="detail-rows">
            <div className="detail-row-static">
              <dt>Licence</dt>
              <dd>Verified 04 Mar 2026</dd>
            </div>
            <div className="detail-row-static">
              <dt>Organization</dt>
              <dd>St. Joseph Medical Center</dd>
            </div>
            <div className="detail-row-static">
              <dt>Last audit</dt>
              <dd>{data?.length ? `${data.length} record accesses reviewed` : 'No access recorded yet'}</dd>
            </div>
          </dl>
          <div className="form-actions">
            <Button kind="secondary" onClick={() => setAcknowledged(true)}>
              Acknowledge policy
            </Button>
          </div>
          {acknowledged && <p className="inline-note note-success">Policy acknowledged. A copy is filed in your audit trail.</p>}
        </Panel>
        <aside className="panel detail-aside">
          <h3>Documents on file</h3>
          <div className="policy-item">
            <span aria-hidden="true">✓</span>
            <span>Medical licence</span>
          </div>
          <div className="policy-item">
            <span aria-hidden="true">✓</span>
            <span>Board certification</span>
          </div>
          <div className="policy-item">
            <span aria-hidden="true">✓</span>
            <span>Identity document</span>
          </div>
        </aside>
      </div>
    </>
  );
}

export function StaffProfilePage() {
  return (
    <>
      <PageHeader eyebrow="DOCTOR WORKSPACE" title="Profile" description="How your identity appears to colleagues and to patients you treat." />
      <Panel>
        <div className="detail-header">
          <div>
            <span className="eyebrow">CLINICIAN</span>
            <h1>Dr. Noah Williams</h1>
            <p>Cardiology · St. Joseph Medical Center · Verified</p>
          </div>
          <Badge tone="success">Access active</Badge>
        </div>
        <dl className="detail-rows">
          <div className="detail-row-static">
            <dt>Workspace email</dt>
            <dd>noah.williams@lifepass.health</dd>
          </div>
          <div className="detail-row-static">
            <dt>Role</dt>
            <dd>Doctor</dd>
          </div>
          <div className="detail-row-static">
            <dt>Access policy</dt>
            <dd>Full records for treated patients, every access logged</dd>
          </div>
        </dl>
      </Panel>
    </>
  );
}
