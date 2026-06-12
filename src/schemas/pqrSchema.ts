import { z } from 'zod'

export type TipoDocumento = 'CC' | 'CE' | 'TI' | 'PA' | 'NIT'
export type TipoPQRSD = 'peticion' | 'queja' | 'reclamo' | 'sugerencia' | 'denuncia'
export type MedioRespuesta = 'correo' | 'fisico' | 'notificacion'
export type TipoVia = 'Calle' | 'Carrera' | 'Avenida' | 'Transversal' | 'Diagonal'
export type Cuadrante = 'Norte' | 'Sur' | 'Este' | 'Oeste'

const TIPOS_DOCUMENTO_VALUES: TipoDocumento[] = ['CC', 'CE', 'TI', 'PA', 'NIT']
const TIPOS_VIA_VALUES: TipoVia[] = ['Calle', 'Carrera', 'Avenida', 'Transversal', 'Diagonal']
const MEDIOS_RESPUESTA_VALUES: MedioRespuesta[] = ['correo', 'fisico', 'notificacion']
const TIPOS_PQRSD_VALUES: TipoPQRSD[] = ['peticion', 'queja', 'reclamo', 'sugerencia', 'denuncia']

const baseSchema = z.object({
  anonimo: z.boolean(),
  tipoDocumento: z.string(),
  numeroDocumento: z.string(),
  primerNombre: z.string(),
  segundoNombre: z.string(),
  primerApellido: z.string(),
  segundoApellido: z.string(),

  departamento: z.string(),
  ciudad: z.string(),
  tipoVia: z.string(),
  nombreVia: z.string(),
  numero: z.string(),
  letra: z.string(),
  bis: z.boolean(),
  letraSufijo: z.string(),
  cuadrante: z.string(),
  complemento: z.string(),

  telefono: z.string(),
  email: z.string(),
  medioRespuesta: z.string(),
  tipoPQRSD: z.string(),
  asuntoDescripcion: z.string(),
})

export const pqrSchema = baseSchema.superRefine((data, ctx) => {
  if (!data.anonimo) {
    if (!TIPOS_DOCUMENTO_VALUES.includes(data.tipoDocumento as TipoDocumento)) {
      ctx.addIssue({ code: 'custom', message: 'Selecciona el tipo de documento', path: ['tipoDocumento'] })
    }
    if (!/^\d{5,15}$/.test(data.numeroDocumento)) {
      ctx.addIssue({
        code: 'custom',
        message: 'El número de documento debe tener entre 5 y 15 dígitos',
        path: ['numeroDocumento'],
      })
    }
    if (data.primerNombre.trim().length < 2) {
      ctx.addIssue({ code: 'custom', message: 'Ingresa tu primer nombre', path: ['primerNombre'] })
    }
    if (data.primerApellido.trim().length < 2) {
      ctx.addIssue({ code: 'custom', message: 'Ingresa tu primer apellido', path: ['primerApellido'] })
    }
  }

  if (!data.departamento) {
    ctx.addIssue({ code: 'custom', message: 'Selecciona un departamento', path: ['departamento'] })
  }
  if (data.ciudad.trim().length < 2) {
    ctx.addIssue({ code: 'custom', message: 'Ingresa tu ciudad o municipio', path: ['ciudad'] })
  }
  if (!TIPOS_VIA_VALUES.includes(data.tipoVia as TipoVia)) {
    ctx.addIssue({ code: 'custom', message: 'Selecciona el tipo de vía', path: ['tipoVia'] })
  }
  if (data.nombreVia.trim().length < 1) {
    ctx.addIssue({ code: 'custom', message: 'Ingresa el nombre o número de la vía', path: ['nombreVia'] })
  }
  if (data.numero.trim().length < 1) {
    ctx.addIssue({ code: 'custom', message: 'Ingresa el número de la dirección', path: ['numero'] })
  }

  if (!/^\d{7,10}$/.test(data.telefono)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Ingresa un número de teléfono válido (7 a 10 dígitos)',
      path: ['telefono'],
    })
  }
  if (!z.email().safeParse(data.email).success) {
    ctx.addIssue({ code: 'custom', message: 'Ingresa un correo electrónico válido', path: ['email'] })
  }
  if (!MEDIOS_RESPUESTA_VALUES.includes(data.medioRespuesta as MedioRespuesta)) {
    ctx.addIssue({ code: 'custom', message: 'Selecciona un medio de respuesta', path: ['medioRespuesta'] })
  }
  if (!TIPOS_PQRSD_VALUES.includes(data.tipoPQRSD as TipoPQRSD)) {
    ctx.addIssue({ code: 'custom', message: 'Selecciona el tipo de PQRSD', path: ['tipoPQRSD'] })
  }
  if (data.asuntoDescripcion.trim().length < 50) {
    ctx.addIssue({
      code: 'custom',
      message: 'Describe tu solicitud con al menos 50 caracteres',
      path: ['asuntoDescripcion'],
    })
  } else if (data.asuntoDescripcion.length > 2000) {
    ctx.addIssue({ code: 'custom', message: 'Máximo 2000 caracteres', path: ['asuntoDescripcion'] })
  }
})

export type PQRFormValues = z.infer<typeof baseSchema>

export const STEP_FIELDS = {
  1: ['anonimo', 'tipoDocumento', 'numeroDocumento', 'primerNombre', 'segundoNombre', 'primerApellido', 'segundoApellido'],
  2: ['departamento', 'ciudad', 'tipoVia', 'nombreVia', 'numero', 'letra', 'bis', 'letraSufijo', 'cuadrante', 'complemento'],
  3: ['telefono', 'email', 'medioRespuesta', 'tipoPQRSD', 'asuntoDescripcion'],
} as const satisfies Record<number, (keyof PQRFormValues)[]>

export const pqrDefaultValues: PQRFormValues = {
  anonimo: false,
  tipoDocumento: '',
  numeroDocumento: '',
  primerNombre: '',
  segundoNombre: '',
  primerApellido: '',
  segundoApellido: '',
  departamento: '',
  ciudad: '',
  tipoVia: '',
  nombreVia: '',
  numero: '',
  letra: '',
  bis: false,
  letraSufijo: '',
  cuadrante: '',
  complemento: '',
  telefono: '',
  email: '',
  medioRespuesta: '',
  tipoPQRSD: '',
  asuntoDescripcion: '',
}
