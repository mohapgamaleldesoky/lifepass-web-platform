import { useEffect, useState, type FormEvent } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Button } from '../../components/ui/Button';
import { DataTable, type Column } from '../../components/ui/DataTable';
import { Field, SelectInput, TextInput } from '../../components/ui/Field';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { StateBlock } from '../../components/ui/StateBlock';
import type { VitalReading } from '../../types';

export function RecordVitalsPage() {
  const patients = useApi(() => api.staff.listAssignedPatients(), []);
  const readings = useApi(() => api.staff.listVitals(), []);
  const [patientId, setPatientId] = useState('');
  const [heartRate, setHeartRate] = useState('');
  const [oxygen, setOxygen] = useState('');
  const [bloodPressure, setBloodPressure] = useState('');
  const [temperature, setTemperature] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  const [failure, setFailure] = useState<ApiError | null>(null);

  useEffect(() => {
    if (!patientId && patients.data?.length) setPatientId(patients.data[0].id);
  }, [patients.data, patientId]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setSaved(null);
    setFailure(null);
    try {
      const reading = await api.staff.recordVitals({ patientId, heartRate, oxygen, bloodPressure, temperature });
      setSaved(`${reading.patientName} · ${reading.at}`);
      setHeartRate('');
      setOxygen('');
      setBloodPressure('');
      setTemperature('');
      readings.reload();
    } catch (error) {
      setFailure(toApiError(error));
    } finally {
      setSaving(false);
    }
  };

  const columns: Column<VitalReading>[] = [
    { key: 'patientName', header: 'Patient', render: (row) => <strong>{row.patientName}</strong> },
    { key: 'at', header: 'Recorded' },
    { key: 'heartRate', header: 'Heart rate' },
    { key: 'oxygen', header: 'SpO₂' },
    { key: 'bloodPressure', header: 'Blood pressure' },
    { key: 'temperature', header: 'Temp' },
  ];

  return (
    <>
      <PageHeader eyebrow="NURSE WORKSPACE" title="Record vitals" description="Log a reading against one of your assigned patients." />

      <div className="split-panels">
        <Panel className="grow">
          <SectionTitle eyebrow="NEW READING" title="Vital signs" />
          {patients.error ? (
            <StateBlock tone="error" title="Could not load your patients" hint={patients.error.message} action={<Button kind="secondary" onClick={patients.reload}>Try again</Button>} />
          ) : (
            <form className="form-grid" onSubmit={submit} noValidate>
              <Field label="Patient" error={failure?.fieldErrors?.patientId}>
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
              <Field label="Heart rate (bpm)" error={failure?.fieldErrors?.heartRate}>
                {({ id }) => <TextInput id={id} inputMode="numeric" value={heartRate} onChange={(event) => setHeartRate(event.target.value)} placeholder="88" />}
              </Field>
              <Field label="Oxygen saturation (%)" error={failure?.fieldErrors?.oxygen}>
                {({ id }) => <TextInput id={id} inputMode="numeric" value={oxygen} onChange={(event) => setOxygen(event.target.value)} placeholder="96" />}
              </Field>
              <Field label="Blood pressure" error={failure?.fieldErrors?.bloodPressure}>
                {({ id }) => <TextInput id={id} value={bloodPressure} onChange={(event) => setBloodPressure(event.target.value)} placeholder="118/74" />}
              </Field>
              <Field label="Temperature" hint="Optional">
                {({ id }) => <TextInput id={id} value={temperature} onChange={(event) => setTemperature(event.target.value)} placeholder="36.8 °C" />}
              </Field>

              {failure && !failure.fieldErrors && <InlineNote tone="error">{failure.message}</InlineNote>}
              {saved && <InlineNote tone="success">Reading recorded for {saved}.</InlineNote>}

              <div className="form-actions">
                <Button type="submit" loading={saving}>
                  Save reading
                </Button>
              </div>
            </form>
          )}
        </Panel>

        <Panel className="focus-panel">
          <SectionTitle title="Shift note" />
          <div className="privacy-note">
            <p>Readings are timestamped and attached to the patient record. Corrections are additive; nothing is overwritten.</p>
          </div>
        </Panel>
      </div>

      <Panel>
        <SectionTitle eyebrow="RECENT" title="Latest readings" action={<Button kind="ghost" onClick={readings.reload} disabled={readings.loading}>Refresh</Button>} />
        <DataTable
          caption="Recent vital sign readings"
          columns={columns}
          rows={readings.data}
          rowKey={(row) => row.id}
          loading={readings.loading}
          error={readings.error}
          onRetry={readings.reload}
          emptyTitle="No readings yet"
          emptyHint="The first reading you record will appear here."
        />
      </Panel>
    </>
  );
}
