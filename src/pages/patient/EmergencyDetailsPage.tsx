import { useEffect, useState, type FormEvent } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Button } from '../../components/ui/Button';
import { Field, TextInput } from '../../components/ui/Field';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { StateBlock } from '../../components/ui/StateBlock';

export function EmergencyDetailsPage() {
  const { data, loading, error, reload } = useApi(() => api.patient.getEmergencyDetails(), []);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [shareAllergies, setShareAllergies] = useState(true);
  const [shareConditions, setShareConditions] = useState(true);
  const [shareMedications, setShareMedications] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [failure, setFailure] = useState<ApiError | null>(null);

  useEffect(() => {
    if (!data) return;
    setContactName(data.contact.name);
    setContactPhone(data.contact.phone);
  }, [data]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    setFailure(null);
    try {
      await api.patient.updateEmergencyDetails({ contactName, contactPhone, shareAllergies, shareConditions, shareMedications });
      setSaved(true);
    } catch (err) {
      setFailure(toApiError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="PATIENT WORKSPACE"
        title="Emergency details"
        description="Choose who is alerted and exactly which medical details a responder can open."
      />

      {error ? (
        <Panel>
          <StateBlock tone="error" title="We could not load your emergency details" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
        </Panel>
      ) : (
        <div className="detail-grid">
          <Panel className="detail-main">
            <SectionTitle eyebrow="CONTACT" title="Primary emergency contact" />
            <form className="form-grid" onSubmit={submit} noValidate>
              <Field label="Full name" icon="user" error={failure?.fieldErrors?.contactName}>
                {({ id, describedBy }) => <TextInput id={id} describedBy={describedBy} value={contactName} onChange={(event) => setContactName(event.target.value)} disabled={loading} />}
              </Field>
              <Field label="Phone" icon="activity" error={failure?.fieldErrors?.contactPhone}>
                {({ id, describedBy }) => (
                  <TextInput id={id} describedBy={describedBy} value={contactPhone} onChange={(event) => setContactPhone(event.target.value)} inputMode="tel" disabled={loading} />
                )}
              </Field>

              <fieldset className="form-fieldset full">
                <legend>Shared with responders</legend>
                <label className="checkbox">
                  <input type="checkbox" checked={shareAllergies} onChange={(event) => setShareAllergies(event.target.checked)} /> Critical allergies
                </label>
                <label className="checkbox">
                  <input type="checkbox" checked={shareConditions} onChange={(event) => setShareConditions(event.target.checked)} /> Medical conditions
                </label>
                <label className="checkbox">
                  <input type="checkbox" checked={shareMedications} onChange={(event) => setShareMedications(event.target.checked)} /> Current medications
                </label>
              </fieldset>

              {failure && !failure.fieldErrors && <InlineNote tone="error">{failure.message}</InlineNote>}
              {saved && <InlineNote tone="success">Emergency contact updated.</InlineNote>}

              <div className="form-actions">
                <Button type="submit" loading={saving} disabled={loading}>
                  Save changes
                </Button>
              </div>
            </form>
          </Panel>

          <aside className="panel detail-aside">
            <div className="panel-icon">
              <span aria-hidden="true">🔒</span>
            </div>
            <h3>Access policy</h3>
            <p>Only the fields you tick are included in the public emergency view. Every open is logged in the audit trail.</p>
            <div className="policy-item">
              <span aria-hidden="true">✓</span>
              <span>Contact always reachable by responders</span>
            </div>
            <div className="policy-item">
              <span aria-hidden="true">✓</span>
              <span>Full records need verified professional access</span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
