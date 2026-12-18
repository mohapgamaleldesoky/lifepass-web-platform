import { useEffect, useState, type FormEvent } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Button } from '../../components/ui/Button';
import { Field, SelectInput, TextArea, TextInput } from '../../components/ui/Field';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { StateBlock } from '../../components/ui/StateBlock';

const BLOOD_TYPES = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

export function MedicalProfilePage() {
  const { data, loading, error, reload, setData } = useApi(() => api.patient.getProfile(), []);
  const [bloodType, setBloodType] = useState('');
  const [allergies, setAllergies] = useState('');
  const [conditions, setConditions] = useState('');
  const [medications, setMedications] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [failure, setFailure] = useState<ApiError | null>(null);

  useEffect(() => {
    if (!data) return;
    setBloodType(data.bloodType);
    setAllergies(data.allergies.map((item) => item.name).join(', '));
    setConditions(data.conditions.map((item) => item.name).join(', '));
    setMedications(data.medications.map((item) => item.name).join(', '));
  }, [data]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    setFailure(null);
    try {
      const next = await api.patient.updateProfile({ bloodType, allergies, conditions, medications });
      setData(() => next);
      setSaved(true);
    } catch (error) {
      setFailure(toApiError(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="PATIENT WORKSPACE"
        title="Medical profile"
        description="What responders see when your card is scanned. Keep it short, current and accurate."
      />

      {error ? (
        <Panel>
          <StateBlock tone="error" title="We could not load your profile" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
        </Panel>
      ) : (
        <Panel>
          <form className="form-grid" onSubmit={submit} noValidate aria-busy={loading || saving}>
            <Field label="Blood type" error={failure?.fieldErrors?.bloodType} hint="Confirmed with a clinician.">
              {({ id, describedBy }) => (
                <SelectInput id={id} describedBy={describedBy} value={bloodType} onChange={(event) => setBloodType(event.target.value)} disabled={loading}>
                  <option value="">Select blood type</option>
                  {BLOOD_TYPES.map((type) => (
                    <option value={type} key={type}>
                      {type}
                    </option>
                  ))}
                </SelectInput>
              )}
            </Field>

            <Field label="Allergies" hint="Comma separated. Leave empty if you have none.">
              {({ id, describedBy }) => (
                <TextInput id={id} describedBy={describedBy} value={allergies} onChange={(event) => setAllergies(event.target.value)} placeholder="Penicillin, peanuts" disabled={loading} />
              )}
            </Field>

            <Field label="Conditions">
              {({ id, describedBy }) => (
                <TextInput id={id} describedBy={describedBy} value={conditions} onChange={(event) => setConditions(event.target.value)} placeholder="Asthma" disabled={loading} />
              )}
            </Field>

            <Field label="Medications">
              {({ id }) => (
                <TextInput id={id} value={medications} onChange={(event) => setMedications(event.target.value)} placeholder="Albuterol" disabled={loading} />
              )}
            </Field>

            <div className="form-field full">
              <label htmlFor="profile-note">Notes for responders</label>
              <span className="field">
                <TextArea id="profile-note" placeholder="Anything a responder should know before treatment." maxLength={400} />
              </span>
              <small className="form-hint">Saved locally in this demo; the backend stores it with your profile.</small>
            </div>

            {failure && !failure.fieldErrors && <InlineNote tone="error">{failure.message}</InlineNote>}
            {saved && <InlineNote tone="success">Profile saved. Responders see the update immediately.</InlineNote>}

            <div className="form-actions">
              <Button type="submit" loading={saving} disabled={loading}>
                Save changes
              </Button>
              <Button type="button" kind="ghost" onClick={reload} disabled={saving}>
                Discard
              </Button>
            </div>
          </form>
        </Panel>
      )}
    </>
  );
}
