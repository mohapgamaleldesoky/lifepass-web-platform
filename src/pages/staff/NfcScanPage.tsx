import { useState, type FormEvent } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Field, TextInput } from '../../components/ui/Field';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { StateBlock } from '../../components/ui/StateBlock';
import type { PatientRow } from '../../types';

export function NfcScanPage() {
  const [cardId, setCardId] = useState('');
  const [result, setResult] = useState<PatientRow | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const scan = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      setResult(await api.staff.identifyByCard(cardId));
    } catch (err) {
      setError(toApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="RECEPTION WORKSPACE" title="NFC scan" description="Tap a LifePass card at the desk, or type the card ID printed on the back." />

      <div className="split-panels">
        <Panel className="grow">
          <SectionTitle eyebrow="CARD READER" title="Identify a card" />
          <form className="toolbar" onSubmit={scan}>
            <Field label="Card ID">
              {({ id }) => (
                <TextInput id={id} value={cardId} onChange={(event) => setCardId(event.target.value)} placeholder="LP-2048-91" autoFocus />
              )}
            </Field>
            <Button type="submit" icon="card" loading={busy}>
              Scan card
            </Button>
          </form>

          {error ? (
            <StateBlock tone="error" title="Card not recognised" hint={error.message} action={<Button kind="secondary" onClick={() => setCardId('')}>Clear</Button>} />
          ) : result ? (
            <div className="identity-result">
              <Avatar name={result.name} />
              <div>
                <strong>{result.name}</strong>
                <span>{result.id}</span>
              </div>
              <Badge tone={result.status === 'Waiting' ? 'warning' : 'success'}>{result.status}</Badge>
            </div>
          ) : (
            <StateBlock icon="card" title="Waiting for a card" hint="Scanning shows identity only. Medical records stay closed to this role." />
          )}
        </Panel>

        <Panel className="focus-panel">
          <SectionTitle title="Privacy boundary" />
          <div className="privacy-note">
            <InlineNote tone="info">A scan returns name, ID and appointment status. Everything else requires clinical access.</InlineNote>
          </div>
        </Panel>
      </div>
    </>
  );
}
