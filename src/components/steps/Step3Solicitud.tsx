import type { FieldErrors, UseFormRegister, UseFormWatch } from 'react-hook-form'
import type { PQRFormValues } from '../../schemas/pqrSchema'
import { MEDIOS_RESPUESTA, TIPOS_PQRSD } from '../../types/pqr'
import { SelectField } from '../form/SelectField'
import { TextareaField } from '../form/TextareaField'
import { TextField } from '../form/TextField'
import { Icon } from '../layout/Icon'

interface Step3SolicitudProps {
  register: UseFormRegister<PQRFormValues>
  errors: FieldErrors<PQRFormValues>
  watch: UseFormWatch<PQRFormValues>
}

export function Step3Solicitud({ register, errors, watch }: Step3SolicitudProps) {
  const asuntoDescripcion = watch('asuntoDescripcion')

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <div className="space-y-2">
        <h2 className="font-display-sm text-display-sm leading-tight text-on-surface">Detalles de su Requerimiento</h2>
        <p className="font-body-md text-body-md text-secondary">
          Por favor, proporcione la información de contacto y los detalles específicos de su solicitud para poder
          brindarle una respuesta oportuna.
        </p>
      </div>

      <section className="flex flex-col gap-6 rounded-lg bg-surface-gray p-6">
        <div className="flex items-center gap-2 border-b border-outline-variant pb-3">
          <Icon name="contact_mail" className="text-secondary" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Información de Contacto</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <TextField
            id="telefono"
            label="Teléfono de contacto"
            type="tel"
            register={register}
            error={errors.telefono}
            placeholder="Ej: 300 123 4567"
            icon="phone"
            hint="Incluya el código de área si es necesario."
            required
          />
          <TextField
            id="email"
            label="Correo electrónico"
            type="email"
            register={register}
            error={errors.email}
            placeholder="usuario@ejemplo.com"
            icon="mail"
            required
          />
        </div>
        <SelectField
          id="medioRespuesta"
          label="Medio preferido de respuesta"
          register={register}
          error={errors.medioRespuesta}
          options={MEDIOS_RESPUESTA}
          placeholder="Seleccione una opción"
          icon="send_and_archive"
          required
        />
      </section>

      <section className="flex flex-col gap-6 rounded-lg bg-surface-gray p-6">
        <div className="flex items-center gap-2 border-b border-outline-variant pb-3">
          <Icon name="description" className="text-secondary" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Detalles de la Solicitud</h2>
        </div>
        <SelectField
          id="tipoPQRSD"
          label="Tipo de PQRSD"
          register={register}
          error={errors.tipoPQRSD}
          options={TIPOS_PQRSD}
          placeholder="Seleccione el tipo de trámite"
          icon="category"
          hint="Seleccione la categoría que mejor describa su solicitud."
          required
        />
        <TextareaField
          id="asuntoDescripcion"
          label="Asunto / Descripción"
          register={register}
          error={errors.asuntoDescripcion}
          placeholder="Describa de manera detallada los hechos, fechas y lugares relacionados con su solicitud..."
          rows={6}
          hint="Mínimo 50 caracteres para una mejor gestión."
          counter={{ current: asuntoDescripcion?.length ?? 0, max: 2000 }}
          required
        />
      </section>
    </div>
  )
}
