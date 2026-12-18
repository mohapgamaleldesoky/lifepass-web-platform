import type { ReactNode } from 'react';

interface PanelProps {
  children: ReactNode;
  className?: string;
  as?: 'section' | 'div' | 'aside';
  labelledBy?: string;
}

export function Panel({ children, className, as = 'section', labelledBy }: PanelProps) {
  const Tag = as;
  return (
    <Tag className={['panel', className].filter(Boolean).join(' ')} aria-labelledby={labelledBy}>
      {children}
    </Tag>
  );
}
