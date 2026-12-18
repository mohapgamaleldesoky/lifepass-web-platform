import { useSearchParams } from 'react-router-dom';
import { api } from '../../api';
import { useApi } from '../../hooks/useApi';
import { Button } from '../../components/ui/Button';
import { PageHeader } from '../../components/ui/PageHeader';
import { Panel } from '../../components/ui/Panel';
import { StateBlock } from '../../components/ui/StateBlock';
import { Timeline } from '../../components/ui/Timeline';

export function ActivityPage() {
  const [params] = useSearchParams();
  const query = (params.get('q') ?? '').toLowerCase();
  const { data, loading, error, reload } = useApi(() => api.patient.listActivity(), []);
  const items = data?.filter((item) => !query || `${item.title} ${item.detail}`.toLowerCase().includes(query)) ?? [];

  return (
    <>
      <PageHeader
        eyebrow="PATIENT WORKSPACE"
        title="Activity"
        description="Every scan, view and change on your profile, in order."
        actions={<Button kind="secondary" onClick={reload} disabled={loading}>Refresh</Button>}
      />

      <Panel>
        {error ? (
          <StateBlock tone="error" title="We could not load your activity" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
        ) : loading ? (
          <div aria-busy="true">
            {[0, 1, 2].map((index) => (
              <p className="skeleton skeleton-line wide" key={index} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <StateBlock title="No activity matches that search" hint="Try a different term, or clear the search box." />
        ) : (
          <Timeline items={items.map((item) => ({ title: item.title, detail: item.detail }))} />
        )}
      </Panel>
    </>
  );
}
