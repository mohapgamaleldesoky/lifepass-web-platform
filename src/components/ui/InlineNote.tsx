import type { ReactNode } from 'react';
import { Icon } from './Icon';

export function InlineNote({ tone = 'info', children }: { tone?: 'info' | 'success' | 'error'; children: ReactNode }) {
  const icon = tone === 'success' ? 'check' : tone === 'error' ? 'alert' : 'shield';
  return (
    <p className={`inline-note note-${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon name={icon} size={16} />
      <span>{children}</span>
    </p>
  );
}
