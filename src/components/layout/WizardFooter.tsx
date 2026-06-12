import { Icon } from './Icon'

interface WizardFooterProps {
  step: 1 | 2 | 3 | 4
  onBack: () => void
  onNext: () => void
  onSaveDraft: () => void
  isSubmitting?: boolean
}

export function WizardFooter({ step, onBack, onNext, onSaveDraft, isSubmitting }: WizardFooterProps) {
  const isFirstStep = step === 1
  const isLastStep = step === 3

  return (
    <footer className="fixed bottom-0 left-0 z-50 w-full border-t border-outline-variant bg-surface-container-lowest px-4 py-4 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
      <div className="mx-auto flex max-w-3xl items-center gap-3 md:gap-4">
        {!isFirstStep && (
          <button
            type="button"
            onClick={onBack}
            className="flex h-14 flex-1 items-center justify-center gap-2 rounded border border-secondary font-button-text text-button-text text-secondary transition-colors hover:bg-surface-container-low active:scale-95 md:flex-initial md:px-8"
          >
            <Icon name="arrow_back" />
            <span>Atrás</span>
          </button>
        )}
        <button
          type="button"
          onClick={onSaveDraft}
          className="hidden h-14 flex-initial items-center justify-center gap-2 rounded border border-secondary px-6 font-button-text text-button-text text-secondary transition-colors hover:bg-surface-container-low active:scale-95 md:flex"
        >
          <Icon name="save" />
          <span>Guardar borrador</span>
        </button>
        <button
          type={isLastStep ? 'submit' : 'button'}
          form={isLastStep ? 'pqrsd-form' : undefined}
          onClick={isLastStep ? undefined : onNext}
          disabled={isSubmitting}
          className="flex h-14 flex-[2] items-center justify-center gap-2 rounded bg-primary font-button-text text-button-text text-on-primary shadow-md transition-all hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{isLastStep ? 'Enviar PQRSD' : 'Siguiente'}</span>
          <Icon name={isLastStep ? 'send' : 'arrow_forward'} />
        </button>
      </div>
    </footer>
  )
}
