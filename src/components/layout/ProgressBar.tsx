const STEP_LABELS = ['Identidad', 'Ubicación', 'Solicitud', 'Éxito']

interface ProgressBarProps {
  step: 1 | 2 | 3 | 4
}

export function ProgressBar({ step }: ProgressBarProps) {
  const percent = (step / STEP_LABELS.length) * 100

  return (
    <nav className="sticky top-16 z-30 bg-surface px-4 pb-2 pt-6 md:static md:px-0 md:pb-0">
      <div className="mx-auto max-w-md md:max-w-3xl">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">
            Paso {step} de {STEP_LABELS.length}
          </span>
          <span className="font-label-md text-label-md text-secondary md:text-primary">{STEP_LABELS[step - 1]}</span>
        </div>
        <div className="relative flex h-2 w-full overflow-hidden rounded-full bg-surface-gray">
          <div
            className="absolute left-0 top-0 h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="mt-3 flex justify-between px-1 md:hidden">
          {STEP_LABELS.map((label, index) => {
            const nodeStep = index + 1
            const isActive = nodeStep === step
            const isDone = nodeStep < step
            return (
              <div
                key={label}
                className={`flex h-4 w-4 items-center justify-center rounded-full ${
                  isActive
                    ? 'bg-primary shadow-[0_0_0_4px_rgba(153,65,17,0.15)]'
                    : isDone
                      ? 'bg-primary'
                      : 'border border-outline-variant bg-surface-gray'
                }`}
              >
                {(isActive || isDone) && <div className="h-1.5 w-1.5 rounded-full bg-on-primary" />}
              </div>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
