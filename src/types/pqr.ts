import type { Cuadrante, MedioRespuesta, TipoDocumento, TipoPQRSD, TipoVia } from '../schemas/pqrSchema'

export interface SelectOption<T extends string> {
  value: T
  label: string
}

export const TIPOS_DOCUMENTO: SelectOption<TipoDocumento>[] = [
  { value: 'CC', label: 'Cédula de ciudadanía' },
  { value: 'CE', label: 'Cédula de extranjería' },
  { value: 'TI', label: 'Tarjeta de identidad' },
  { value: 'PA', label: 'Pasaporte' },
  { value: 'NIT', label: 'NIT' },
]

export const TIPOS_PQRSD: SelectOption<TipoPQRSD>[] = [
  { value: 'peticion', label: 'Petición' },
  { value: 'queja', label: 'Queja' },
  { value: 'reclamo', label: 'Reclamo' },
  { value: 'sugerencia', label: 'Sugerencia' },
  { value: 'denuncia', label: 'Denuncia' },
]

export const MEDIOS_RESPUESTA: SelectOption<MedioRespuesta>[] = [
  { value: 'correo', label: 'Correo electrónico' },
  { value: 'fisico', label: 'Dirección física / Correspondencia' },
  { value: 'notificacion', label: 'Notificación en sede' },
]

export const TIPOS_VIA: SelectOption<TipoVia>[] = [
  { value: 'Calle', label: 'Calle' },
  { value: 'Carrera', label: 'Carrera' },
  { value: 'Avenida', label: 'Avenida' },
  { value: 'Transversal', label: 'Transversal' },
  { value: 'Diagonal', label: 'Diagonal' },
]

export const CUADRANTES: SelectOption<Cuadrante>[] = [
  { value: 'Norte', label: 'Norte' },
  { value: 'Sur', label: 'Sur' },
  { value: 'Este', label: 'Este' },
  { value: 'Oeste', label: 'Oeste' },
]
