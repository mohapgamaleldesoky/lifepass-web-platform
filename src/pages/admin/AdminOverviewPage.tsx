import { Link } from 'react-router-dom';
import { api } from '../../api';
import { useApi } from '../../hooks/useApi';
import { paths } from '../../routes/paths';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { MetricGrid } from '../../components/ui/MetricGrid';
import { Panel } from '../../components/ui/Panel';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { StateBlock } from '../../components/ui/StateBlock';
import type { AuditEvent } from '../../types';

function downloadReport(rows: AuditEvent[]) {
  const header = 'event,actor,scope,time,result';
  const body = rows.map((row) => [row.event, row.actor, row.scope, row.time, row.result].map((cell) => `"${cell.replace(/"/g, '""')}"`).join(','));
  const blob = new Blob([[header, ...body].join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'lifepass-audit-report.csv';
  link.click();
  URL.revokeObjectURL(url);
}

export function AdminOverviewPage() {
  const { data, loading, error, reload } = useApi(() => api.admin.getOverview(), []);

  return (
    <div className="main-column full">
      <section className="welcome-strip admin-welcome">
        <div>
          <Badge tone="purple">Platform health · 99.98%</Badge>
          <h1>System overview</h1>
          <p>Monitor access, verification, and organization health across LifePass.</p>
        </div>
        <div className="button-row">
          <Button kind="secondary" icon="document" onClick={() => downloadReport(data?.audit ?? [])} disabled={!data}>
            Export report
          </Button>
          <Link className="btn btn-primary" to={paths.app('admin', 'users')}>
            <Icon name="plus" size={17} /> Create user
          </Link>
        </div>
      </section>

      <MetricGrid metrics={data?.metrics} loading={loading} />

      <div className="admin-grid">
        <Panel className="analytics-panel">
          <SectionTitle
            eyebrow="LAST 30 DAYS"
            title="Platform activity"
            action={
              <Link className="filter-button" to={paths.app('admin', 'audit-logs')}>
                All activity <Icon name="chevron" size={15} />
              </Link>
            }
          />
          {error ? (
            <StateBlock tone="error" title="Chart unavailable" hint={error.message} action={<Button kind="secondary" onClick={reload}>Try again</Button>} />
          ) : loading || !data ? (
            <div className="chart" aria-busy="true">
              <div className="bars">
                {Array.from({ length: 12 }).map((_, index) => (
                  <span className="skeleton" style={{ height: '40%' }} key={index} />
                ))}
              </div>
            </div>
          ) : (
            <div className="chart">
              <div className="chart-labels">
                <span>30k</span>
                <span>20k</span>
                <span>10k</span>
                <span>0</span>
              </div>
              <div className="bars" role="img" aria-label="Weekly profile access volume for the last 12 weeks">
                {data.chart.map((point, index) => (
                  <span style={{ height: `${point.value}%` }} key={`${point.label}-${index}`} title={`${point.label}: ${point.value}`} />
                ))}
              </div>
            </div>
          )}
          <div className="chart-legend">
            <span>
              <i className="purple-key" /> Secure profile access
            </span>
            <span>
              <i className="gold-key" /> NFC scans
            </span>
          </div>
        </Panel>

        <Panel>
          <SectionTitle
            title="Verification queue"
            action={
              <Link className="text-action" to={paths.app('admin', 'doctor-verification')}>
                Review all <Icon name="arrow" size={16} />
              </Link>
            }
          />
          {loading || !data ? (
            <div aria-busy="true">
              {[0, 1, 2].map((index) => (
                <p className="skeleton skeleton-line wide" key={index} />
              ))}
            </div>
          ) : data.verification.length === 0 ? (
            <StateBlock title="Queue is clear" hint="No doctor is waiting for verification." />
          ) : (
            <div className="review-list">
              {data.verification.map((item) => (
                <div className="review-row" key={item.id}>
                  <Avatar name={item.name} small />
                  <div>
                    <strong>{item.name}</strong>
                    <small>
                      {item.specialty} · {item.clinic}
                    </small>
                  </div>
                  <Badge tone={item.priority ? 'warning' : 'neutral'}>{item.priority ? 'Priority' : 'Pending'}</Badge>
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>

      <Panel>
        <SectionTitle
          eyebrow="SECURITY & COMPLIANCE"
          title="Recent audit events"
          action={
            <Link className="filter-button" to={paths.app('admin', 'audit-logs')}>
              <Icon name="search" size={16} /> Search logs
            </Link>
          }
        />
        {loading || !data ? (
          <div aria-busy="true">
            {[0, 1, 2].map((index) => (
              <p className="skeleton skeleton-line wide" key={index} />
            ))}
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Recent audit events</caption>
              <thead>
                <tr>
                  <th scope="col">Event</th>
                  <th scope="col">Actor</th>
                  <th scope="col">Scope</th>
                  <th scope="col">Time</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {data.audit.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <strong>{row.event}</strong>
                    </td>
                    <td>{row.actor}</td>
                    <td>{row.scope}</td>
                    <td>{row.time}</td>
                    <td>
                      <Badge tone={row.result === 'Blocked' ? 'danger' : 'success'}>{row.result}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
