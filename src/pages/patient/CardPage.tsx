import { useState } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { InlineNote } from '../../components/ui/InlineNote';
import { Logo } from '../../components/ui/Logo';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { StateBlock } from '../../components/ui/StateBlock';

export function CardPage() {
  const { data, loading, error, reload, setData } = useApi(() => api.patient.getCard(), []);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<ApiError | null>(null);
  const [done, setDone] = useState(false);

  const requestReplacement = async () => {
    setBusy(true);
    setNote(null);
    setDone(false);
    try {
      const next = await api.patient.requestReplacementCard();
      setData(() => next);
      setDone(true);
    } catch (err) {
      setNote(toApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="PATIENT WORKSPACE"
        title="LifePass card"
        description="Your physical NFC card opens the emergency profile you have approved. Nothing else."
        actions={
          <Button kind="secondary" icon="plus" onClick={requestReplacement} loading={busy}>
            Request replacement
          </Button>
        }
      />

      {error ? (
        <Panel>
          <StateBlock tone="error" title="We could not load your card" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
        </Panel>
      ) : (
        <div className="detail-grid">
          <Panel className="detail-main">
            <div className="mini-pass card-large" aria-busy={loading}>
              <div className="pass-top">
                <Logo compact />
                <Icon name="spark" />
              </div>
              <div>
                <small>LIFEPASS MEMBER</small>
                <strong>{data?.member ?? '…'}</strong>
                <span>{data ? `${data.id} · issued ${data.issuedAt}` : 'Loading…'}</span>
              </div>
              <div className="wave-lines" aria-hidden="true" />
            </div>

            <dl className="detail-rows">
              <div className="detail-row-static">
                <dt>Status</dt>
                <dd>{data ? <Badge tone={data.status === 'Active' ? 'success' : 'warning'}>{data.status}</Badge> : '—'}</dd>
              </div>
              <div className="detail-row-static">
                <dt>Last scanned</dt>
                <dd>{data?.lastScan ?? '—'}</dd>
              </div>
              <div className="detail-row-static">
                <dt>Card ID</dt>
                <dd>{data?.id ?? '—'}</dd>
              </div>
            </dl>

            {note && <InlineNote tone="error">{note.message}</InlineNote>}
            {done && <InlineNote tone="success">Replacement ordered. The current card keeps working until the new one is activated.</InlineNote>}
          </Panel>

          <aside className="panel detail-aside">
            <div className="panel-icon">
              <Icon name="shield" />
            </div>
            <h3>What a scan shares</h3>
            <p>Blood type, critical allergies and your emergency contact. Full records stay behind verified professional access.</p>
            <div className="policy-item">
              <Icon name="check" />
              <span>Card cannot be cloned</span>
            </div>
            <div className="policy-item">
              <Icon name="check" />
              <span>Every scan is logged</span>
            </div>
            <div className="policy-item">
              <Icon name="lock" />
              <span>Revoke instantly from Settings</span>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
