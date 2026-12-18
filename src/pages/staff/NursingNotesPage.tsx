import { useEffect, useState, type FormEvent } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Button } from '../../components/ui/Button';
import { Field, SelectInput, TextArea } from '../../components/ui/Field';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { StateBlock } from '../../components/ui/StateBlock';

export function NursingNotesPage() {
  const notes = useApi(() => api.staff.listNotes(), []);
  const patients = useApi(() => api.staff.listAssignedPatients(), []);
  const [patientId, setPatientId] = useState('');
  const [body, setBody] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [failure, setFailure] = useState<ApiError | null>(null);

  useEffect(() => {
    if (!patientId && patients.data?.length) setPatientId(patients.data[0].id);
  }, [patients.data, patientId]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    setFailure(null);
    try {
      await api.staff.addNote({ patientId, body });
      setBody('');
      setSaved(true);
      notes.reload();
    } catch (error) {
      setFailure(toApiError(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="NURSE WORKSPACE" title="Nursing notes" description="Handover notes for the patients on your shift." />

      <div className="split-panels">
        <Panel className="grow">
          <SectionTitle eyebrow="HANDOVER" title="Recent notes" action={<Button kind="ghost" onClick={notes.reload} disabled={notes.loading}>Refresh</Button>} />
          {notes.error ? (
            <StateBlock tone="error" title="Could not load notes" hint={notes.error.message} action={<Button kind="secondary" onClick={notes.reload}>Try again</Button>} />
          ) : notes.loading ? (
            <div aria-busy="true">
              {[0, 1, 2].map((index) => (
                <p className="skeleton skeleton-line wide" key={index} />
              ))}
            </div>
          ) : notes.data && notes.data.length > 0 ? (
            <ul className="note-list">
              {notes.data.map((note) => (
                <li key={note.id}>
                  <div>
                    <strong>{note.patientName}</strong>
                    <span>{note.at}</span>
                  </div>
                  <p>{note.body}</p>
                  <small>{note.author}</small>
                </li>
              ))}
            </ul>
          ) : (
            <StateBlock title="No notes on this shift yet" hint="Add the first handover note on the right." />
          )}
        </Panel>

        <Panel>
          <SectionTitle title="Add a note" />
          <form className="form-grid" onSubmit={submit} noValidate>
            <Field label="Patient">
              {({ id }) => (
                <SelectInput id={id} value={patientId} onChange={(event) => setPatientId(event.target.value)} disabled={patients.loading}>
                  {patients.loading && <option value="">Loading patients…</option>}
                  {patients.data?.map((row) => (
                    <option value={row.id} key={row.id}>
                      {row.name} · {row.id}
                    </option>
                  ))}
                </SelectInput>
              )}
            </Field>
            <Field label="Note" error={failure?.fieldErrors?.body}>
              {({ id, describedBy }) => (
                <TextArea id={id} describedBy={describedBy} value={body} onChange={(event) => setBody(event.target.value)} placeholder="What changed, what you did, what to watch." />
              )}
            </Field>
            {failure && !failure.fieldErrors && <InlineNote tone="error">{failure.message}</InlineNote>}
            {saved && <InlineNote tone="success">Note added to the record.</InlineNote>}
            <div className="form-actions">
              <Button type="submit" loading={saving}>
                Add note
              </Button>
            </div>
          </form>
        </Panel>
      </div>
    </>
  );
}
