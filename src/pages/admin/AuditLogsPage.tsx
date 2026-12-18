import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DataTable, type Column } from '../../components/ui/DataTable';
import { Field, TextInput } from '../../components/ui/Field';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import type { AuditEvent } from '../../types';

export function AuditLogsPage() {
  const [params] = useSearchParams();
  const [term, setTerm] = useState(params.get('q') ?? '');
  const [query, setQuery] = useState(params.get('q') ?? '');
  const { data, loading, error, reload } = useApi(() => api.admin.listAudit(query), [query]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setQuery(term.trim());
  };

  const columns: Column<AuditEvent>[] = [
    { key: 'event', header: 'Event', render: (row) => <strong>{row.event}</strong> },
    { key: 'actor', header: 'Actor' },
    { key: 'scope', header: 'Scope' },
    { key: 'time', header: 'Time' },
    {
      key: 'result',
      header: 'Result',
      render: (row) => <Badge tone={row.result === 'Blocked' ? 'danger' : 'success'}>{row.result}</Badge>,
    },
  ];

  return (
    <>
      <PageHeader eyebrow="ADMIN WORKSPACE" title="Audit logs" description="Every access and policy change, searchable." />

      <Panel>
        <form className="toolbar" onSubmit={submit} role="search">
          <Field label="Search the audit trail">
            {({ id }) => (
              <TextInput id={id} value={term} onChange={(event) => setTerm(event.target.value)} placeholder="Patient, actor or event" />
            )}
          </Field>
          <Button type="submit" icon="search" loading={loading}>
            Search
          </Button>
          {query && (
            <Button
              kind="ghost"
              type="button"
              onClick={() => {
                setTerm('');
                setQuery('');
              }}
            >
              Clear
            </Button>
          )}
        </form>

        <DataTable
          caption="Audit events"
          columns={columns}
          rows={data}
          rowKey={(row) => row.id}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyTitle={query ? 'No event matches that search' : 'No audit events yet'}
          emptyHint={query ? 'Try an actor name, a patient ID or an event type.' : 'Events appear here as soon as anyone opens a record.'}
        />
      </Panel>
    </>
  );
}
