import type { FieldErrors, UseFormRegister, UseFormWatch } from 'react-hook-form'
import type { PQRFormValues } from '../../schemas/pqrSchema'
import { TIPOS_DOCUMENTO } from '../../types/pqr'
import { SelectField } from '../form/SelectField'
import { TextField } from '../form/TextField'
import { Icon } from '../layout/Icon'

interface Step1IdentidadProps {
  register: UseFormRegister<PQRFormValues>
  errors: FieldErrors<PQRFormValues>
  watch: UseFormWatch<PQRFormValues>
}

export function Step1Identidad({ register, errors, watch }: Step1IdentidadProps) {
  const anonimo = watch('anonimo')

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
      <div className="hidden lg:block lg:w-1/3">
        <div className="sticky top-32 flex flex-col gap-6">
          <h1 className="font-display-sm text-display-sm text-on-surface">Validación de Identidad</h1>
          <p className="font-body-lg text-body-lg text-secondary">
            Para garantizar la transparencia y el seguimiento efectivo de su solicitud, por favor complete sus
            datos básicos. Sus datos personales están protegidos bajo la Ley de Habeas Data.
          </p>
          <div className="flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-primary-container/20 to-institutional-blue/20">
            <Icon name="badge" className="!text-6xl text-primary" />
          </div>
        </div>
      </div>

      <div className="flex-grow">
        <div className="mb-8 space-y-2 lg:hidden">
          <h2 className="font-display-sm text-display-sm leading-tight text-on-surface">Identidad y Datos Básicos</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Complete su información personal para iniciar el proceso de radicación de su solicitud.
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:rounded-xl lg:border lg:border-outline-variant lg:bg-surface-container-low lg:p-10 lg:shadow-sm">
          <div className="flex items-start gap-4 rounded-xl bg-surface-gray p-5">
            <div className="pt-0.5">
              <input
                id="anonimo"
                type="checkbox"
                className="h-6 w-6 rounded border-outline-variant text-primary accent-primary"
                {...register('anonimo')}
              />
            </div>
            <label htmlFor="anonimo" className="flex cursor-pointer flex-col gap-1">
              <span className="font-label-md text-label-md text-on-surface">
                Marque si desea mantener su identidad reservada (anónimo)
              </span>
              <p className="font-label-sm text-label-sm leading-relaxed text-secondary">
                Su información personal no será visible para los funcionarios que gestionen el trámite,
                manteniendo total confidencialidad.
              </p>
            </label>
          </div>

          <div
            className={`flex flex-col gap-6 transition-all ${anonimo ? 'pointer-events-none opacity-40 grayscale' : ''}`}
          >
            <SelectField
              id="tipoDocumento"
              label="Tipo de documento"
              register={register}
              error={errors.tipoDocumento}
              options={TIPOS_DOCUMENTO}
              placeholder="Seleccione una opción"
              required
              disabled={anonimo}
            />
            <TextField
              id="numeroDocumento"
              label="Número de documento"
              register={register}
              error={errors.numeroDocumento}
              placeholder="Ej: 1020304050"
              required
              disabled={anonimo}
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <TextField
                id="primerNombre"
                label="Primer nombre"
                register={register}
                error={errors.primerNombre}
                required
                disabled={anonimo}
              />
              <TextField
                id="segundoNombre"
                label="Segundo nombre (opcional)"
                register={register}
                error={errors.segundoNombre}
                disabled={anonimo}
              />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <TextField
                id="primerApellido"
                label="Primer apellido"
                register={register}
                error={errors.primerApellido}
                required
                disabled={anonimo}
              />
              <TextField
                id="segundoApellido"
                label="Segundo apellido (opcional)"
                register={register}
                error={errors.segundoApellido}
                disabled={anonimo}
              />
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-lg border border-outline-variant bg-surface-container-low p-4">
            <Icon name="info" className="text-institutional-blue" />
            <p className="font-label-sm text-label-sm text-on-surface-variant">
              Toda la información suministrada será tratada bajo la ley de protección de datos personales.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
