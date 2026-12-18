import type { ReactNode } from 'react';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
  id?: string;
}

export function SectionTitle({ eyebrow, title, action, id }: SectionTitleProps) {
  return (
    <div className="section-title">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 id={id}>{title}</h2>
      </div>
      {action}
    </div>
  );
}
