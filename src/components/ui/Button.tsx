import type { ButtonHTMLAttributes } from 'react';
import { Icon } from './Icon';
import type { IconName } from '../../types';

type ButtonKind = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: IconName;
  kind?: ButtonKind;
  loading?: boolean;
  block?: boolean;
}

export function Button({ children, icon, kind = 'primary', loading = false, block = false, className, disabled, ...rest }: ButtonProps) {
  const classes = ['btn', `btn-${kind}`, block ? 'btn-block' : '', className].filter(Boolean).join(' ');
  return (
    <button {...rest} className={classes} disabled={disabled || loading} aria-busy={loading || undefined}>
      {loading ? <span className="btn-spinner" aria-hidden="true" /> : icon ? <Icon name={icon} size={17} /> : null}
      {children}
    </button>
  );
}
