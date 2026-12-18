import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { useId } from 'react';
import { Icon } from './Icon';
import type { IconName } from '../../types';

interface FieldProps {
  label: string;
  icon?: IconName;
  error?: string;
  hint?: string;
  children: (props: { id: string; describedBy?: string }) => ReactNode;
}

export function Field({ label, icon, error, hint, children }: FieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? hint;
  return (
    <div className={`form-field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <span className="field">
        {icon && <Icon name={icon} size={17} />}
        {children({ id, describedBy: message ? messageId : undefined })}
      </span>
      {message && (
        <small id={messageId} className={error ? 'form-error' : 'form-hint'} role={error ? 'alert' : undefined}>
          {message}
        </small>
      )}
    </div>
  );
}

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id?: string;
  describedBy?: string;
  invalid?: boolean;
  trailing?: ReactNode;
}

export function TextInput({ id, describedBy, invalid, trailing, ...rest }: TextInputProps) {
  return (
    <>
      <input id={id} aria-describedby={describedBy} aria-invalid={invalid || undefined} {...rest} />
      {trailing}
    </>
  );
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  id?: string;
  describedBy?: string;
}

export function SelectInput({ id, describedBy, children, ...rest }: SelectFieldProps) {
  return (
    <select id={id} aria-describedby={describedBy} {...rest}>
      {children}
    </select>
  );
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id?: string;
  describedBy?: string;
}

export function TextArea({ id, describedBy, ...rest }: TextAreaProps) {
  return <textarea id={id} aria-describedby={describedBy} rows={4} {...rest} />;
}
