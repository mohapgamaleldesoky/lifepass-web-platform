import { useState, type FormEvent } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Field, TextArea, TextInput } from '../../components/ui/Field';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import type { PatientRow } from '../../types';

export function RegistrationPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState<PatientRow | null>(null);
  const [failure, setFailure] = useState<ApiError | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setFailure(null);
    setCreated(null);
    try {
      const row = await api.staff.registerPatient({ name, email, dateOfBirth, reason });
      setCreated(row);
      setName('');
      setEmail('');
      setDateOfBirth('');
      setReason('');
    } catch (error) {
      setFailure(toApiError(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="RECEPTION WORKSPACE" title="Registration" description="Create a new patient record and issue a LifePass ID." />

      <div className="split-panels">
        <Panel className="grow">
          <SectionTitle eyebrow="NEW PATIENT" title="Patient details" />
          <form className="form-grid" onSubmit={submit} noValidate>
            <Field label="Full name" icon="user" error={failure?.fieldErrors?.name}>
              {({ id, describedBy }) => <TextInput id={id} describedBy={describedBy} value={name} onChange={(event) => setName(event.target.value)} placeholder="First and last name" />}
            </Field>
            <Field label="Email" icon="document" error={failure?.fieldErrors?.email} hint="Used for the LifePass invitation.">
              {({ id, describedBy }) => (
                <TextInput id={id} describedBy={describedBy} type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="patient@example.com" />
              )}
            </Field>
            <Field label="Date of birth" error={failure?.fieldErrors?.dateOfBirth}>
              {({ id, describedBy }) => (
                <TextInput id={id} describedBy={describedBy} type="date" value={dateOfBirth} onChange={(event) => setDateOfBirth(event.target.value)} />
              )}
            </Field>
            <Field label="Reason for visit" hint="Optional">
              {({ id }) => <TextInput id={id} value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Consultation" />}
            </Field>
            <div className="form-field full">
              <label htmlFor="registration-notes">Reception notes</label>
              <span className="field">
                <TextArea id="registration-notes" placeholder="Accessibility needs, interpreter, mobility support." />
              </span>
            </div>

            {failure && !failure.fieldErrors && <InlineNote tone="error">{failure.message}</InlineNote>}

            <div className="form-actions">
              <Button type="submit" loading={busy}>
                Register patient
              </Button>
            </div>
          </form>
        </Panel>

        <Panel>
          <SectionTitle title="After registration" />
          {created ? (
            <>
              <InlineNote tone="success">Registered {created.name} as {created.id}.</InlineNote>
              <dl className="detail-rows">
                <div className="detail-row-static">
                  <dt>LifePass ID</dt>
                  <dd>{created.id}</dd>
                </div>
                <div className="detail-row-static">
                  <dt>Status</dt>
                  <dd>
                    <Badge tone="success">{created.status}</Badge>
                  </dd>
                </div>
                <div className="detail-row-static">
                  <dt>Visit</dt>
                  <dd>{created.flag}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="muted">A LifePass ID is generated on save and the patient receives an invitation by email.</p>
          )}
        </Panel>
      </div>
    </>
  );
}
