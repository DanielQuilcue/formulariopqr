import type { FieldErrors, UseFormRegister, UseFormWatch } from 'react-hook-form'
import { DEPARTAMENTOS } from '../../data/departamentos'
import type { PQRFormValues } from '../../schemas/pqrSchema'
import { CUADRANTES, TIPOS_VIA } from '../../types/pqr'
import { SelectField } from '../form/SelectField'
import { TextField } from '../form/TextField'
import { Icon } from '../layout/Icon'

interface Step2UbicacionProps {
  register: UseFormRegister<PQRFormValues>
  errors: FieldErrors<PQRFormValues>
  watch: UseFormWatch<PQRFormValues>
}

const DEPARTAMENTO_OPTIONS = DEPARTAMENTOS.map((departamento) => ({ value: departamento, label: departamento }))

function buildAddressPreview(values: {
  tipoVia: string
  nombreVia: string
  letra: string
  bis: boolean
  numero: string
  letraSufijo: string
  cuadrante: string
}) {
  const { tipoVia, nombreVia, letra, bis, numero, letraSufijo, cuadrante } = values
  if (!tipoVia && !nombreVia && !numero) {
    return 'Complete los datos para generar la dirección'
  }
  let preview = `${tipoVia} ${nombreVia}${letra}`.trim()
  if (bis) preview += ' Bis'
  preview += ` # ${numero}${letraSufijo}`.trim()
  if (cuadrante) preview += ` ${cuadrante}`
  return preview.trim()
}

export function Step2Ubicacion({ register, errors, watch }: Step2UbicacionProps) {
  const [tipoVia, nombreVia, letra, bis, numero, letraSufijo, cuadrante] = watch([
    'tipoVia',
    'nombreVia',
    'letra',
    'bis',
    'numero',
    'letraSufijo',
    'cuadrante',
  ])

  const addressPreview = buildAddressPreview({ tipoVia, nombreVia, letra, bis, numero, letraSufijo, cuadrante })

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <div className="flex flex-col gap-6 lg:col-span-8">
        <div className="space-y-2 lg:hidden">
          <h2 className="font-display-sm text-display-sm leading-tight text-on-surface">Ubicación y Dirección</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Indique su ubicación geográfica y la dirección de correspondencia donde podemos enviarle notificaciones
            físicas.
          </p>
        </div>

        <section className="flex flex-col gap-6 rounded-lg bg-surface-gray p-6">
          <div className="flex items-center gap-2 border-b border-outline-variant pb-3">
            <Icon name="public" className="text-primary" />
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Ubicación Geográfica</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <SelectField
              id="departamento"
              label="Departamento"
              register={register}
              error={errors.departamento}
              options={DEPARTAMENTO_OPTIONS}
              placeholder="Seleccione un departamento"
              required
            />
            <TextField
              id="ciudad"
              label="Ciudad / Municipio"
              register={register}
              error={errors.ciudad}
              placeholder="Ej: Bogotá D.C."
              required
            />
          </div>
        </section>

        <section className="flex flex-col gap-6 rounded-lg border border-outline-variant bg-surface-container-lowest p-6">
          <div className="flex items-center gap-2 border-b border-outline-variant pb-3">
            <Icon name="location_on" className="text-primary" />
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Dirección de Correspondencia</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <SelectField
              id="tipoVia"
              label="Tipo de vía"
              register={register}
              error={errors.tipoVia}
              options={TIPOS_VIA}
              placeholder="Seleccione..."
              required
            />
            <TextField
              id="nombreVia"
              label="Nombre / Número de vía"
              register={register}
              error={errors.nombreVia}
              placeholder="Ej: 26"
              required
            />
            <TextField id="letra" label="Letra" register={register} error={errors.letra} placeholder="A" />
            <TextField
              id="numero"
              label="Número"
              register={register}
              error={errors.numero}
              placeholder="Ej: 13"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <TextField
              id="letraSufijo"
              label="Letra placa"
              register={register}
              error={errors.letraSufijo}
              placeholder="B"
            />
            <SelectField
              id="cuadrante"
              label="Cuadrante"
              register={register}
              error={errors.cuadrante}
              options={CUADRANTES}
              placeholder="N/A"
            />
            <div className="flex flex-col gap-1.5">
              <span className="font-label-md text-label-md text-on-surface">¿Es Bis?</span>
              <label className="flex h-12 cursor-pointer items-center gap-2 rounded border border-outline-variant bg-surface px-4">
                <input
                  type="checkbox"
                  className="h-5 w-5 rounded border-outline-variant text-primary accent-primary"
                  {...register('bis')}
                />
                <span className="font-body-md text-body-md text-on-surface">Sí, es Bis</span>
              </label>
            </div>
          </div>
          <TextField
            id="complemento"
            label="Complemento / Información adicional"
            register={register}
            error={errors.complemento}
            placeholder="Ej: Apto 301, Torre B, Centro Comercial"
          />

          <div>
            <span className="font-label-md text-label-md text-on-surface">Dirección generada (vista previa)</span>
            <div className="mt-2 flex items-center justify-between gap-4 rounded-lg border border-dashed border-primary/30 bg-surface-container p-4">
              <span className="font-body-lg text-body-lg font-semibold text-primary">{addressPreview}</span>
              <Icon name="lock" className="shrink-0 text-secondary" />
            </div>
            <p className="mt-2 font-label-sm text-label-sm text-secondary">
              Este campo se autocompleta a partir de los datos ingresados arriba para estandarizar la entrega
              postal.
            </p>
          </div>
        </section>
      </div>

      <aside className="hidden lg:sticky lg:top-32 lg:col-span-4 lg:flex lg:flex-col lg:gap-6">
        <div className="flex aspect-square flex-col justify-end rounded-xl bg-gradient-to-t from-institutional-blue to-institutional-blue/50 p-6">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-primary/80">
            Contexto Territorial
          </span>
          <h3 className="font-headline-sm text-headline-sm text-on-primary">Infraestructura Nacional</h3>
          <p className="mt-2 font-label-sm text-label-sm text-on-primary/80">
            Su ubicación nos permite asignar su solicitud al centro administrativo territorial correspondiente.
          </p>
        </div>
        <div className="rounded-xl border border-primary/10 bg-primary-fixed p-6">
          <h4 className="mb-2 font-label-md text-label-md text-on-primary-fixed">¿Por qué solicitamos esto?</h4>
          <p className="font-label-sm text-label-sm text-on-primary-fixed-variant">
            Para garantizar una respuesta formal física si es necesaria y para mapear geográficamente las
            incidencias en la red vial nacional.
          </p>
        </div>
      </aside>
    </div>
  )
}
