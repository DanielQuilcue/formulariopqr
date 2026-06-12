import type { FieldError, Path, UseFormRegister } from 'react-hook-form'
import type { PQRFormValues } from '../../schemas/pqrSchema'
import { describedBy } from './describedBy'
import { FormField } from './FormField'
import { textareaClasses } from './inputClasses'

interface TextareaFieldProps {
  id: Path<PQRFormValues>
  label: string
  register: UseFormRegister<PQRFormValues>
  error?: FieldError
  placeholder?: string
  required?: boolean
  hint?: string
  rows?: number
  counter?: { current: number; max: number }
}

export function TextareaField({
  id,
  label,
  register,
  error,
  placeholder,
  required,
  hint,
  rows = 6,
  counter,
}: TextareaFieldProps) {
  return (
    <FormField id={id} label={label} required={required}>
      <textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error?.message, hint)}
        className={textareaClasses}
        {...register(id)}
      />
      {(hint || error || counter) && (
        <div className="flex items-start justify-between gap-4">
          {error ? (
            <p id={`${id}-error`} role="alert" className="font-label-sm text-label-sm text-error-red">
              {error.message}
            </p>
          ) : hint ? (
            <p id={`${id}-hint`} className="font-label-sm text-label-sm text-secondary">
              {hint}
            </p>
          ) : (
            <span />
          )}
          {counter && (
            <span
              className={`shrink-0 font-label-sm text-label-sm ${
                counter.current > counter.max * 0.9 ? 'text-error-red' : 'text-secondary'
              }`}
            >
              {counter.current} / {counter.max}
            </span>
          )}
        </div>
      )}
    </FormField>
  )
}
