import type { Metric } from '../../types';
import { Icon } from './Icon';

export function MetricGrid({ metrics, loading = false }: { metrics: Metric[] | undefined; loading?: boolean }) {
  if (loading || !metrics) {
    return (
      <div className="metric-grid" aria-busy="true">
        {[0, 1, 2].map((index) => (
          <article className="metric-card skeleton-card" key={index}>
            <span className="skeleton skeleton-icon" />
            <span className="skeleton skeleton-line" />
            <span className="skeleton skeleton-line wide" />
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="metric-grid">
      {metrics.map((item) => (
        <article className="metric-card" key={item.label}>
          <div className="metric-icon">
            <Icon name={item.icon} />
          </div>
          <span>{item.label}</span>
          <strong>{item.value}</strong>
          <small>{item.note}</small>
        </article>
      ))}
    </div>
  );
}
