interface TimelineItem {
  title: string;
  detail: string;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <div className="timeline-item" key={`${item.title}-${index}`}>
          <span className={index === 0 ? 'active' : ''} aria-hidden="true" />
          <div>
            <strong>{item.title}</strong>
            <small>{item.detail}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
