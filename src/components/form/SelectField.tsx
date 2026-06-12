import type { FieldError, Path, UseFormRegister } from 'react-hook-form'
import type { PQRFormValues } from '../../schemas/pqrSchema'
import { Icon } from '../layout/Icon'
import { describedBy } from './describedBy'
import { FormField } from './FormField'
import { inputClasses } from './inputClasses'

interface SelectFieldProps {
  id: Path<PQRFormValues>
  label: string
  register: UseFormRegister<PQRFormValues>
  error?: FieldError
  options: { value: string; label: string }[]
  placeholder?: string
  required?: boolean
  hint?: string
  icon?: string
  disabled?: boolean
}

export function SelectField({
  id,
  label,
  register,
  error,
  options,
  placeholder,
  required,
  hint,
  icon,
  disabled,
}: SelectFieldProps) {
  return (
    <FormField id={id} label={label} error={error?.message} required={required} hint={hint}>
      <div className="relative">
        {icon && (
          <Icon
            name={icon}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
        )}
        <select
          id={id}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error?.message, hint)}
          className={`${inputClasses} cursor-pointer${icon ? ' pl-12' : ''}`}
          {...register(id)}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </FormField>
  )
}
