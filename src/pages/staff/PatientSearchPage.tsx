import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api, toApiError, type ApiError } from '../../api';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DataTable, type Column } from '../../components/ui/DataTable';
import { Field, TextInput } from '../../components/ui/Field';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { StateBlock } from '../../components/ui/StateBlock';
import type { PatientProfile, PatientRow } from '../../types';

interface SearchState {
  loading: boolean;
  error?: ApiError;
  rows?: PatientRow[];
}

export function PatientSearchPage({ role }: { role: 'doctor' | 'nurse' | 'receptionist' }) {
  const [params] = useSearchParams();
  const [term, setTerm] = useState(params.get('q') ?? '');
  const [state, setState] = useState<SearchState>({ loading: false });
  const [selected, setSelected] = useState<PatientProfile | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<ApiError | null>(null);

  const search = async (event?: FormEvent) => {
    event?.preventDefault();
    setState({ loading: true });
    setSelected(null);
    try {
      const rows = await api.staff.searchPatients(term);
      setState({ loading: false, rows });
    } catch (error) {
      setState({ loading: false, error: toApiError(error) });
    }
  };

  const openPatient = async (row: PatientRow) => {
    setDetailLoading(true);
    setDetailError(null);
    setSelected(null);
    try {
      setSelected(await api.staff.getPatient(row.id));
    } catch (error) {
      setDetailError(toApiError(error));
    } finally {
      setDetailLoading(false);
    }
  };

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
    { key: 'time', header: 'Appointment' },
    { key: 'flag', header: 'Flag', render: (row) => <span className={row.flag === 'Standard' ? 'muted' : 'risk'}>{row.flag}</span> },
  ];

  return (
    <>
      <PageHeader
        eyebrow={`${role.toUpperCase()} WORKSPACE`}
        title={role === 'receptionist' ? 'Identify patient' : 'Patient search'}
        description={
          role === 'receptionist'
            ? 'Find a patient to check them in. Contact details only; medical records stay closed to this role.'
            : 'Search by name or LifePass ID, then open the record you are authorised to view.'
        }
      />

      <Panel>
        <form className="toolbar" onSubmit={search} role="search">
          <Field label="Search patients">
            {({ id }) => (
              <TextInput
                id={id}
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Name or LP-0000-00"
                autoFocus
              />
            )}
          </Field>
          <Button type="submit" icon="search" loading={state.loading}>
            Search
          </Button>
        </form>

        {state.error ? (
          <StateBlock tone="error" title="Search failed" hint={state.error.message} action={<Button kind="secondary" onClick={() => search()}>Try again</Button>} />
        ) : state.rows === undefined ? (
          <StateBlock title="Start with a name or a LifePass ID" hint="Results appear here. Nothing is searched until you submit." />
        ) : (
          <DataTable
            caption="Search results"
            columns={columns}
            rows={state.rows}
            rowKey={(row) => row.id}
            onRowClick={openPatient}
            emptyTitle="No patient matches that search"
            emptyHint="Check the spelling, or search by the LifePass ID on the card."
          />
        )}
      </Panel>

      {detailLoading && (
        <Panel>
          <p className="skeleton skeleton-line wide" aria-busy="true" />
        </Panel>
      )}

      {detailError && (
        <Panel>
          <InlineNote tone="error">{detailError.message}</InlineNote>
        </Panel>
      )}

      {selected && (
        <Panel>
          <div className="detail-header">
            <div>
              <span className="eyebrow">PATIENT RECORD</span>
              <h1>{selected.name}</h1>
              <p>
                {selected.id} · Born {selected.birthDate} · {selected.sex}
              </p>
            </div>
            <Badge tone="danger">Blood {selected.bloodType}</Badge>
          </div>
          <div className="health-grid">
            <div className="health-item blood">
              <span>Blood type</span>
              <strong>{selected.bloodType}</strong>
              <small>Confirmed {selected.lastConfirmed}</small>
            </div>
            <div className="health-item">
              <span>Allergies</span>
              <strong>{selected.allergies.length ? selected.allergies.map((item) => item.name).join(', ') : 'None recorded'}</strong>
              <small>{selected.allergies[0]?.severity ?? '—'}</small>
            </div>
            <div className="health-item">
              <span>Conditions</span>
              <strong>{selected.conditions.map((item) => item.name).join(', ') || 'None recorded'}</strong>
              <small>{selected.conditions[0]?.note ?? '—'}</small>
            </div>
            <div className="health-item">
              <span>Emergency contact</span>
              <strong>{selected.contact.name}</strong>
              <small>{selected.contact.phone}</small>
            </div>
          </div>
        </Panel>
      )}
    </>
  );
}
