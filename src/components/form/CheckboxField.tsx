import type { ReactNode } from 'react'
import type { FieldError, Path, UseFormRegister } from 'react-hook-form'
import type { PQRFormValues } from '../../schemas/pqrSchema'
import { describedBy } from './describedBy'

interface CheckboxFieldProps {
  id: Path<PQRFormValues>
  label: ReactNode
  register: UseFormRegister<PQRFormValues>
  error?: FieldError
}

export function CheckboxField({ id, label, register, error }: CheckboxFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="flex cursor-pointer items-center gap-3 font-body-md text-body-md text-on-surface">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error?.message)}
          className="h-5 w-5 shrink-0 cursor-pointer rounded border-outline-variant text-primary accent-primary"
          {...register(id)}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="font-label-sm text-label-sm text-error-red">
          {error.message}
        </p>
      )}
    </div>
  )
}
