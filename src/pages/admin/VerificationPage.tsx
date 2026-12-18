import { useState } from 'react';
import { api, toApiError, type ApiError } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { InlineNote } from '../../components/ui/InlineNote';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { StateBlock } from '../../components/ui/StateBlock';

export function VerificationPage() {
  const { data, loading, error, reload, setData } = useApi(() => api.admin.listVerification(), []);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [approved, setApproved] = useState<string | null>(null);
  const [failure, setFailure] = useState<ApiError | null>(null);

  const approve = async (id: string, name: string) => {
    setBusyId(id);
    setFailure(null);
    setApproved(null);
    try {
      await api.admin.approveVerification(id);
      setData((current) => (current ?? []).filter((item) => item.id !== id));
      setApproved(name);
    } catch (err) {
      setFailure(toApiError(err));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="ADMIN WORKSPACE"
        title="Doctor verification"
        description="Review clinician documents before granting access to patient records."
        actions={<Button kind="secondary" onClick={reload} disabled={loading}>Refresh</Button>}
      />

      <Panel>
        <SectionTitle eyebrow="QUEUE" title="Waiting for review" />
        {approved && <InlineNote tone="success">{approved} approved. Access is active from their next sign-in.</InlineNote>}
        {failure && <InlineNote tone="error">{failure.message}</InlineNote>}
        {error ? (
          <StateBlock tone="error" title="Could not load the queue" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
        ) : loading ? (
          <div aria-busy="true">
            {[0, 1, 2].map((index) => (
              <p className="skeleton skeleton-line wide" key={index} />
            ))}
          </div>
        ) : data && data.length > 0 ? (
          <div className="review-list">
            {data.map((item) => (
              <div className="review-row" key={item.id}>
                <Avatar name={item.name} small />
                <div>
                  <strong>{item.name}</strong>
                  <small>
                    {item.specialty} · {item.clinic} · submitted {item.submittedAt}
                  </small>
                </div>
                <Badge tone={item.priority ? 'warning' : 'neutral'}>{item.priority ? 'Priority' : 'Pending'}</Badge>
                <Button kind="secondary" loading={busyId === item.id} onClick={() => approve(item.id, item.name)}>
                  Approve
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <StateBlock title="Nothing to review" hint="Every doctor in the queue has been verified." />
        )}
      </Panel>
    </>
  );
}
