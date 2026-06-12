import { Icon } from './Icon'

export function TopAppBar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-outline-variant bg-surface px-4 md:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-institutional-blue text-on-primary">
          <Icon name="account_balance" />
        </div>
        <h1 className="font-headline-sm text-headline-sm font-bold text-primary md:hidden">ANI PQRSD</h1>
        <span className="hidden font-headline-md text-headline-md font-bold tracking-tight text-institutional-blue md:inline">
          ANI - PQRSD Institucional
        </span>
      </div>
      <nav className="hidden items-center gap-6 md:flex">
        <a
          className="rounded px-3 py-2 font-label-md text-label-md text-secondary transition-colors hover:bg-surface-container-low"
          href="#"
        >
          Inicio
        </a>
        <a
          className="rounded px-3 py-2 font-label-md text-label-md text-secondary transition-colors hover:bg-surface-container-low"
          href="#"
        >
          Consulta
        </a>
        <div className="ml-4 flex items-center gap-4">
          <Icon name="help" className="cursor-pointer text-primary" />
          <Icon name="info" className="cursor-pointer text-primary" />
        </div>
      </nav>
      <button
        type="button"
        aria-label="Ayuda"
        className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-surface-container-high md:hidden"
      >
        <Icon name="help_outline" className="text-secondary" />
      </button>
    </header>
  )
}
