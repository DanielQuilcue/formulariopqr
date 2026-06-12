import { useEffect } from 'react'
import { Icon } from '../layout/Icon'

interface Step4ExitoProps {
  radicado: string
  onCopyRadicado: () => void
  onDownloadReceipt: () => void
  onPrint: () => void
  onRestart: () => void
}

const CONFETTI_COLORS = ['#994111', '#004884', '#2d7a47', '#ffb595']

export function Step4Exito({ radicado, onCopyRadicado, onDownloadReceipt, onPrint, onRestart }: Step4ExitoProps) {
  useEffect(() => {
    const confettiElements: HTMLDivElement[] = []

    const timeout = setTimeout(() => {
      for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div')
        confetti.style.position = 'fixed'
        confetti.style.left = `${Math.random() * 100}vw`
        confetti.style.top = '-10px'
        confetti.style.width = '8px'
        confetti.style.height = '8px'
        confetti.style.borderRadius = '50%'
        confetti.style.backgroundColor = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]
        confetti.style.zIndex = '60'
        confetti.style.pointerEvents = 'none'
        document.body.appendChild(confetti)
        confettiElements.push(confetti)

        const animation = confetti.animate(
          [
            { transform: 'translate3d(0, 0, 0) rotate(0deg)', opacity: 1 },
            {
              transform: `translate3d(${(Math.random() - 0.5) * 200}px, 100vh, 0) rotate(${Math.random() * 360}deg)`,
              opacity: 0,
            },
          ],
          { duration: 2000 + Math.random() * 2000, easing: 'cubic-bezier(0, .9, .57, 1)', fill: 'forwards' },
        )
        animation.onfinish = () => confetti.remove()
      }
    }, 400)

    return () => {
      clearTimeout(timeout)
      confettiElements.forEach((el) => el.remove())
    }
  }, [])

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
      <div className="success-animation mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success-green/10 md:h-24 md:w-24">
        <Icon name="check_circle" filled className="!text-5xl text-success-green md:!text-6xl" />
      </div>
      <h1 className="mb-2 font-display-sm text-display-sm text-on-surface">¡Confirmación y Éxito!</h1>
      <p className="mb-8 max-w-md font-body-lg text-body-lg text-secondary">
        Su solicitud ha sido recibida correctamente por el sistema de gestión de la Agencia Nacional de
        Infraestructura.
      </p>

      <div className="mb-8 w-full rounded-lg border border-dashed border-outline bg-surface-gray p-6">
        <span className="mb-1 block font-label-sm text-label-sm uppercase tracking-widest text-secondary">
          Número de Radicado
        </span>
        <span className="font-headline-md text-headline-md font-bold tracking-widest text-institutional-blue">
          {radicado}
        </span>
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onCopyRadicado}
            className="flex items-center gap-2 font-label-md text-label-md text-primary transition-all hover:underline"
          >
            <Icon name="content_copy" className="!text-base" />
            Copiar número
          </button>
        </div>
      </div>

      <div className="mb-10 w-full text-left">
        <h3 className="mb-4 font-headline-sm text-headline-sm text-on-surface">Próximos pasos</h3>
        <ul className="space-y-4">
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-fixed font-label-md text-label-md text-on-primary-fixed">
              1
            </span>
            <p className="font-body-md text-body-md text-secondary">
              Recibirá un correo electrónico de confirmación en la dirección registrada en un plazo de 5 minutos.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-fixed font-label-md text-label-md text-on-primary-fixed">
              2
            </span>
            <p className="font-body-md text-body-md text-secondary">
              Nuestros analistas revisarán la información técnica y legal de su solicitud en los próximos 15 días
              hábiles.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-fixed font-label-md text-label-md text-on-primary-fixed">
              3
            </span>
            <p className="font-body-md text-body-md text-secondary">
              Puede realizar el seguimiento de su trámite en el portal ciudadano con su número de radicado.
            </p>
          </li>
        </ul>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={onDownloadReceipt}
          className="flex h-14 items-center justify-center gap-3 rounded-lg bg-primary font-button-text text-button-text text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-[0.98]"
        >
          <Icon name="download" />
          Descargar Recibo
        </button>
        <button
          type="button"
          onClick={onPrint}
          className="flex h-14 items-center justify-center gap-3 rounded-lg border border-secondary font-button-text text-button-text text-secondary transition-all hover:bg-surface-container-high active:scale-[0.98]"
        >
          <Icon name="print" />
          Imprimir Pantalla
        </button>
      </div>
      <button
        type="button"
        onClick={onRestart}
        className="mt-6 flex items-center gap-2 font-label-md text-label-md text-secondary transition-colors hover:text-primary"
      >
        <Icon name="home" className="!text-base" />
        Volver al Inicio
      </button>
    </div>
  )
}
