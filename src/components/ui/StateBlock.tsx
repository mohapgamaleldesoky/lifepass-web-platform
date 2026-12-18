import type { ReactNode } from 'react';
import { Icon } from './Icon';
import type { IconName } from '../../types';

interface StateBlockProps {
  tone?: 'empty' | 'error' | 'info';
  icon?: IconName;
  title: string;
  hint?: string;
  action?: ReactNode;
}

export function StateBlock({ tone = 'empty', icon, title, hint, action }: StateBlockProps) {
  const glyph = icon ?? (tone === 'error' ? 'alert' : 'search');
  return (
    <div className={`state-block state-${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <span className="state-icon">
        <Icon name={glyph} size={22} />
      </span>
      <strong>{title}</strong>
      {hint && <p>{hint}</p>}
      {action}
    </div>
  );
}
