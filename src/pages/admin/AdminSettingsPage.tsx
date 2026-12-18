import { useEffect, useState } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Button } from '../../components/ui/Button';
import { Field, TextInput } from '../../components/ui/Field';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { StateBlock } from '../../components/ui/StateBlock';

export function AdminSettingsPage() {
  const { data, loading, error, reload } = useApi(() => api.admin.getSettings(), []);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [productUpdates, setProductUpdates] = useState(true);
  const [retention, setRetention] = useState('365');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [failure, setFailure] = useState<ApiError | null>(null);

  useEffect(() => {
    if (!data) return;
    setSecurityAlerts(data.securityAlerts);
    setProductUpdates(data.productUpdates);
    setRetention(String(data.auditRetentionDays));
  }, [data]);

  const save = async () => {
    setSaving(true);
    setSaved(false);
    setFailure(null);
    try {
      await api.admin.updateSettings({
        securityAlerts,
        productUpdates,
        auditRetentionDays: Number(retention) || 365,
      });
      setSaved(true);
    } catch (err) {
      setFailure(toApiError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="ADMIN WORKSPACE" title="System settings" description="Platform-wide defaults for alerts and audit retention." />

      {error ? (
        <Panel>
          <StateBlock tone="error" title="Could not load settings" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
        </Panel>
      ) : (
        <div className="split-panels">
          <Panel className="grow">
            <SectionTitle eyebrow="NOTIFICATIONS" title="Platform alerts" />
            <label className="checkbox">
              <input type="checkbox" checked={securityAlerts} onChange={(event) => setSecurityAlerts(event.target.checked)} />
              Email administrators on blocked access attempts
            </label>
            <label className="checkbox">
              <input type="checkbox" checked={productUpdates} onChange={(event) => setProductUpdates(event.target.checked)} />
              Send monthly product updates to organization owners
            </label>

            <SectionTitle eyebrow="RETENTION" title="Audit retention" />
            <Field label="Days to keep audit events" hint="Between 30 and 3650 days.">
              {({ id }) => <TextInput id={id} inputMode="numeric" value={retention} onChange={(event) => setRetention(event.target.value)} />}
            </Field>

            {failure && <InlineNote tone="error">{failure.message}</InlineNote>}
            {saved && <InlineNote tone="success">Settings saved for the whole platform.</InlineNote>}

            <div className="form-actions">
              <Button onClick={save} loading={saving} disabled={loading}>
                Save settings
              </Button>
            </div>
          </Panel>

          <Panel className="focus-panel">
            <SectionTitle title="Compliance" />
            <div className="privacy-note">
              <p>Audit events are immutable. Retention changes apply to future events and never delete access records that are under review.</p>
            </div>
          </Panel>
        </div>
      )}
    </>
  );
}
