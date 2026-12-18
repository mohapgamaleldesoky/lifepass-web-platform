import { useState, type FormEvent } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DataTable, type Column } from '../../components/ui/DataTable';
import { Field, SelectInput, TextInput } from '../../components/ui/Field';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { ROLES, type AdminUser, type Role } from '../../types';

export function UsersPage() {
  const { data, loading, error, reload } = useApi(() => api.admin.listUsers(), []);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('doctor');
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState<AdminUser | null>(null);
  const [failure, setFailure] = useState<ApiError | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setFailure(null);
    setCreated(null);
    try {
      const user = await api.admin.createUser({ name, email, role });
      setCreated(user);
      setName('');
      setEmail('');
      reload();
    } catch (err) {
      setFailure(toApiError(err));
    } finally {
      setBusy(false);
    }
  };

  const columns: Column<AdminUser>[] = [
    {
      key: 'name',
      header: 'User',
      render: (row) => (
        <div className="person-cell">
          <Avatar name={row.name} small />
          <div>
            <strong>{row.name}</strong>
            <small>{row.email}</small>
          </div>
        </div>
      ),
    },
    { key: 'role', header: 'Role', render: (row) => <span className="capitalize">{row.role}</span> },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={row.status === 'Active' ? 'success' : 'warning'}>{row.status}</Badge> },
    { key: 'lastActive', header: 'Last active' },
  ];

  return (
    <>
      <PageHeader eyebrow="ADMIN WORKSPACE" title="Users" description="Everyone with a LifePass account, and the role they hold." />

      <div className="split-panels">
        <Panel className="grow">
          <SectionTitle eyebrow="DIRECTORY" title="All users" action={<Button kind="ghost" onClick={reload} disabled={loading}>Refresh</Button>} />
          <DataTable
            caption="LifePass users"
            columns={columns}
            rows={data}
            rowKey={(row) => row.id}
            loading={loading}
            error={error}
            onRetry={reload}
            emptyTitle="No users yet"
            emptyHint="Invite the first user from the form beside this table."
          />
        </Panel>

        <Panel>
          <SectionTitle title="Create user" />
          <form className="form-grid" onSubmit={submit} noValidate>
            <Field label="Full name" icon="user" error={failure?.fieldErrors?.name}>
              {({ id, describedBy }) => <TextInput id={id} describedBy={describedBy} value={name} onChange={(event) => setName(event.target.value)} />}
            </Field>
            <Field label="Work email" icon="document" error={failure?.fieldErrors?.email}>
              {({ id, describedBy }) => (
                <TextInput id={id} describedBy={describedBy} type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@hospital.org" />
              )}
            </Field>
            <Field label="Role">
              {({ id }) => (
                <SelectInput id={id} value={role} onChange={(event) => setRole(event.target.value as Role)}>
                  {ROLES.map((key) => (
                    <option value={key} key={key}>
                      {key}
                    </option>
                  ))}
                </SelectInput>
              )}
            </Field>
            {failure && !failure.fieldErrors && <InlineNote tone="error">{failure.message}</InlineNote>}
            {created && <InlineNote tone="success">Invitation sent to {created.email}.</InlineNote>}
            <div className="form-actions">
              <Button type="submit" loading={busy}>
                Create user
              </Button>
            </div>
          </form>
        </Panel>
      </div>
    </>
  );
}
