import type { FieldError, Path, UseFormRegister } from 'react-hook-form'
import type { PQRFormValues } from '../../schemas/pqrSchema'
import { Icon } from '../layout/Icon'
import { describedBy } from './describedBy'
import { FormField } from './FormField'
import { inputClasses } from './inputClasses'

interface TextFieldProps {
  id: Path<PQRFormValues>
  label: string
  register: UseFormRegister<PQRFormValues>
  error?: FieldError
  type?: 'text' | 'email' | 'tel'
  placeholder?: string
  required?: boolean
  hint?: string
  autoComplete?: string
  icon?: string
  disabled?: boolean
}

export function TextField({
  id,
  label,
  register,
  error,
  type = 'text',
  placeholder,
  required,
  hint,
  autoComplete,
  icon,
  disabled,
}: TextFieldProps) {
  return (
    <FormField id={id} label={label} error={error?.message} required={required} hint={hint}>
      <div className="relative">
        {icon && (
          <Icon
            name={icon}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error?.message, hint)}
          className={`${inputClasses}${icon ? ' pl-12' : ''}`}
          {...register(id)}
        />
      </div>
    </FormField>
  )
}
