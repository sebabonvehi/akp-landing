import { getDescribedBy } from '../lib/fieldA11y.js';
import { FieldShell } from './FieldShell.jsx';

const DEFAULT_ROWS = 4;

export function Textarea({
  id,
  label,
  hint = '',
  error = '',
  rows = DEFAULT_ROWS,
  required = false,
  ...props
}) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} isRequired={required}>
      <textarea
        id={id}
        name={id}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={getDescribedBy(id, { hint, error })}
        className="input-field input-area resize-y"
        {...props}
      />
    </FieldShell>
  );
}
