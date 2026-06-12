import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { pqrDefaultValues, pqrSchema, STEP_FIELDS, type PQRFormValues } from '../schemas/pqrSchema'
import { MEDIOS_RESPUESTA, TIPOS_DOCUMENTO, TIPOS_PQRSD } from '../types/pqr'
import { Icon } from './layout/Icon'
import { TopAppBar } from './layout/TopAppBar'
import { ProgressBar } from './layout/ProgressBar'
import { WizardFooter } from './layout/WizardFooter'
import { Step1Identidad } from './steps/Step1Identidad'
import { Step2Ubicacion } from './steps/Step2Ubicacion'
import { Step3Solicitud } from './steps/Step3Solicitud'
import { Step4Exito } from './steps/Step4Exito'

const DRAFT_KEY = 'pqrsd-draft'

function findLabel<T extends string>(options: { value: T; label: string }[], value: string) {
  return options.find((option) => option.value === value)?.label ?? value
}

function generateRadicado() {
  const year = new Date().getFullYear()
  const randomDigits = Math.floor(Math.random() * 1_000_000)
    .toString()
    .padStart(6, '0')
  return `${year}-ANI-${randomDigits}`
}

function buildReceipt(data: PQRFormValues, radicado: string) {
  const direccion = [
    data.tipoVia,
    data.nombreVia,
    data.letra,
    data.bis ? 'Bis' : '',
    data.numero ? `# ${data.numero}${data.letraSufijo}` : '',
    data.cuadrante,
  ]
    .filter(Boolean)
    .join(' ')

  const solicitante = data.anonimo
    ? 'Anónimo'
    : [data.primerNombre, data.segundoNombre, data.primerApellido, data.segundoApellido].filter(Boolean).join(' ')

  const lines = [
    'ANI - PQRSD Institucional',
    `Número de Radicado: ${radicado}`,
    `Fecha de radicación: ${new Date().toLocaleDateString('es-CO')}`,
    '',
    'Datos del solicitante',
    `Solicitante: ${solicitante}`,
    ...(!data.anonimo ? [`Documento: ${findLabel(TIPOS_DOCUMENTO, data.tipoDocumento)} ${data.numeroDocumento}`] : []),
    '',
    'Ubicación',
    `Dirección: ${direccion}${data.complemento ? `, ${data.complemento}` : ''}`,
    `Ciudad / Municipio: ${data.ciudad}`,
    `Departamento: ${data.departamento}`,
    '',
    'Contacto',
    `Teléfono: ${data.telefono}`,
    `Correo electrónico: ${data.email}`,
    `Medio de respuesta preferido: ${findLabel(MEDIOS_RESPUESTA, data.medioRespuesta)}`,
    '',
    'Solicitud',
    `Tipo de PQRSD: ${findLabel(TIPOS_PQRSD, data.tipoPQRSD)}`,
    'Asunto / Descripción:',
    data.asuntoDescripcion,
  ]

  return lines.join('\n')
}

export function PQRForm() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [radicado, setRadicado] = useState('')
  const [submittedData, setSubmittedData] = useState<PQRFormValues | null>(null)
  const [draftMessage, setDraftMessage] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PQRFormValues>({
    resolver: zodResolver(pqrSchema),
    defaultValues: pqrDefaultValues,
  })

  useEffect(() => {
    const draft = localStorage.getItem(DRAFT_KEY)
    if (!draft) return
    try {
      reset({ ...pqrDefaultValues, ...JSON.parse(draft) })
    } catch {
      localStorage.removeItem(DRAFT_KEY)
    }
  }, [reset])

  useEffect(() => {
    if (!draftMessage) return
    const timeout = setTimeout(() => setDraftMessage(null), 3000)
    return () => clearTimeout(timeout)
  }, [draftMessage])

  const handleNext = async () => {
    if (step === 4) return
    const valid = await trigger(STEP_FIELDS[step])
    if (valid) {
      setStep((current) => (current + 1) as 1 | 2 | 3 | 4)
      window.scrollTo(0, 0)
    }
  }

  const handleBack = () => {
    setStep((current) => (current > 1 ? ((current - 1) as 1 | 2 | 3 | 4) : current))
    window.scrollTo(0, 0)
  }

  const handleSaveDraft = () => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(getValues()))
    setDraftMessage('Borrador guardado correctamente')
  }

  const onSubmit = (data: PQRFormValues) => {
    setRadicado(generateRadicado())
    setSubmittedData(data)
    localStorage.removeItem(DRAFT_KEY)
    setStep(4)
    window.scrollTo(0, 0)
  }

  const handleCopyRadicado = () => {
    navigator.clipboard.writeText(radicado)
  }

  const handleDownloadReceipt = () => {
    if (!submittedData) return
    const blob = new Blob([buildReceipt(submittedData, radicado)], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `recibo-${radicado}.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handlePrint = () => {
    window.print()
  }

  const handleRestart = () => {
    localStorage.removeItem(DRAFT_KEY)
    setSubmittedData(null)
    setRadicado('')
    reset(pqrDefaultValues)
    setStep(1)
    window.scrollTo(0, 0)
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <TopAppBar />
      <ProgressBar step={step} />

      <main className="mx-auto w-full max-w-7xl flex-grow px-4 py-8 pb-32 md:px-8 lg:px-16">
        <form id="pqrsd-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {step === 1 && <Step1Identidad register={register} errors={errors} watch={watch} />}
          {step === 2 && <Step2Ubicacion register={register} errors={errors} watch={watch} />}
          {step === 3 && <Step3Solicitud register={register} errors={errors} watch={watch} />}
        </form>
        {step === 4 && (
          <Step4Exito
            radicado={radicado}
            onCopyRadicado={handleCopyRadicado}
            onDownloadReceipt={handleDownloadReceipt}
            onPrint={handlePrint}
            onRestart={handleRestart}
          />
        )}
      </main>

      {step !== 4 && (
        <WizardFooter
          step={step}
          onBack={handleBack}
          onNext={handleNext}
          onSaveDraft={handleSaveDraft}
          isSubmitting={isSubmitting}
        />
      )}

      {draftMessage && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-on-surface px-4 py-3 font-label-md text-label-md text-surface shadow-lg"
        >
          <Icon name="check_circle" filled className="!text-base text-success-green" />
          {draftMessage}
        </div>
      )}

      <footer className="mt-auto flex w-full flex-col items-center gap-4 bg-surface-container-high px-4 py-8">
        <div className="flex flex-wrap justify-center gap-6">
          <a className="font-label-sm text-label-sm text-secondary transition-colors hover:text-primary" href="#">
            Privacidad
          </a>
          <a className="font-label-sm text-label-sm text-secondary transition-colors hover:text-primary" href="#">
            Términos y Condiciones
          </a>
          <a className="font-label-sm text-label-sm text-secondary transition-colors hover:text-primary" href="#">
            Contacto
          </a>
        </div>
        <p className="text-center font-label-sm text-label-sm text-secondary">
          © {new Date().getFullYear()} Agencia Nacional de Infraestructura - ANI. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  )
}
