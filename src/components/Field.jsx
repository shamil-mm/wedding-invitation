import { useId } from 'react';

/** Text input or textarea with a leading icon. The label is visually hidden; the placeholder shows it. */
export default function Field({ icon: Icon, label, multiline = false, className = '', ...rest }) {
  const id = useId();
  const Control = multiline ? 'textarea' : 'input';

  return (
    <div className={`field ${multiline ? 'field--multiline' : ''} ${className}`}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      {Icon && <Icon className="field__icon" aria-hidden="true" strokeWidth={1.5} />}
      <Control id={id} className="field__control" placeholder={label} {...(multiline ? {} : { type: 'text' })} {...rest} />
    </div>
  );
}
