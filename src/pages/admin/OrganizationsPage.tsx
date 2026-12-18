import { api } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DataTable, type Column } from '../../components/ui/DataTable';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import type { Organization } from '../../types';

export function OrganizationsPage() {
  const { data, loading, error, reload } = useApi(() => api.admin.listOrganizations(), []);

  const columns: Column<Organization>[] = [
    { key: 'name', header: 'Organization', render: (row) => <strong>{row.name}</strong> },
    { key: 'type', header: 'Type' },
    { key: 'members', header: 'Members', align: 'right' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Badge tone={row.status === 'Active' ? 'success' : 'warning'}>{row.status}</Badge>,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="ADMIN WORKSPACE"
        title="Organizations"
        description="Hospitals and clinics connected to LifePass, and their member counts."
        actions={<Button kind="secondary" onClick={reload} disabled={loading}>Refresh</Button>}
      />
      <Panel>
        <DataTable
          caption="Organizations"
          columns={columns}
          rows={data}
          rowKey={(row) => row.id}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyTitle="No organizations connected"
          emptyHint="An organization appears here after its first administrator signs up."
        />
      </Panel>
    </>
  );
}
