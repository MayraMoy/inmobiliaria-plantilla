import { BUY_FILTER_FIELDS } from '../../data/buyFilters'
import { CloseIcon } from '../navbar/NavIcons'
import { BuyFilterFields } from './BuyFilterFields'

export function BuyFiltersBar({
  filters,
  onFilterChange,
  onClearFilters,
  activeFiltersCount,
  hasActiveFilters,
  resultsCount,
  isMobileFiltersOpen,
  onOpenMobileFilters,
  onCloseMobileFilters,
  fields = BUY_FILTER_FIELDS,
  countSingular = 'inmueble a la venta',
  countPlural = 'inmuebles a la venta',
  searchAriaLabel = 'Buscar propiedades en venta',
}) {
  const activeChips = fields.flatMap((field) => {
    const value = filters[field.key]
    if (!value) return []
    const option = field.options.find((opt) => opt.value === value)
    return option ? [{ key: field.key, label: option.label }] : []
  })

  return (
    <>
      <section className="border-b border-taupe/60 bg-taupe/20">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          {/* Buscador + acciones */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-charcoal/70"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
              <input
                type="text"
                value={filters.query}
                onChange={(e) => onFilterChange('query', e.target.value)}
                placeholder="Buscar por ubicación, barrio o características..."
                aria-label={searchAriaLabel}
                className="h-11 w-full rounded-lg border border-taupe bg-white pr-4 pl-10 text-sm text-obsidian placeholder:text-charcoal/60 transition-colors focus:border-flame focus:outline-none"
              />
            </div>

            {/* Botón Filtros (Móvil) */}
            <button
              type="button"
              onClick={onOpenMobileFilters}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border border-taupe bg-white px-4 text-sm font-semibold text-obsidian transition-colors hover:border-obsidian md:hidden"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"
                />
              </svg>
              Filtros
              {activeFiltersCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-flame px-1.5 text-xs font-bold text-cream">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Botón Limpiar filtros (Desktop) */}
            <button
              type="button"
              onClick={onClearFilters}
              disabled={!hasActiveFilters}
              className="hidden h-11 shrink-0 cursor-pointer items-center rounded-lg border border-taupe bg-white px-4 text-sm font-semibold text-obsidian transition-colors hover:border-obsidian hover:bg-cream disabled:cursor-not-allowed disabled:opacity-45 md:inline-flex"
            >
              Limpiar filtros
            </button>
          </div>

          {/* Filtros Desktop */}
          <div className="mt-3 hidden md:block">
            <BuyFilterFields
              filters={filters}
              onChange={onFilterChange}
              layout="grid"
              fields={fields}
            />
          </div>

          {/* Cantidad de inmuebles + Limpiar en móvil si hay activos */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-charcoal">
              <span className="font-bold text-obsidian">{resultsCount}</span>{' '}
              {resultsCount === 1 ? countSingular : countPlural}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="text-xs font-semibold text-flame underline underline-offset-2 md:hidden"
              >
                Limpiar filtros
              </button>
            )}
          </div>

          {/* Chips de filtros activos */}
          {activeChips.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => onFilterChange(chip.key, '')}
                  aria-label={`Quitar filtro ${chip.label}`}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-taupe/80 bg-white px-3 py-1 text-xs font-medium text-obsidian transition-colors hover:border-flame hover:bg-flame/10"
                >
                  {chip.label}
                  <span aria-hidden="true" className="text-charcoal">
                    ×
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Overlay móvil */}
      <div
        onClick={onCloseMobileFilters}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-obsidian/50 backdrop-blur-xs transition-opacity duration-300 md:hidden ${
          isMobileFiltersOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Drawer lateral derecho de filtros (Móvil) */}
      <aside
        aria-label="Filtros de búsqueda"
        className={`fixed inset-y-0 right-0 z-50 flex w-80 max-w-[88vw] flex-col border-l border-taupe/60 bg-white shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          isMobileFiltersOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-taupe/60 px-5">
          <span className="text-base font-bold text-obsidian">
            Filtrar propiedades
          </span>
          <button
            type="button"
            onClick={onCloseMobileFilters}
            aria-label="Cerrar filtros"
            className="rounded-lg p-2 text-charcoal transition-colors hover:bg-taupe/30 hover:text-obsidian"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <BuyFilterFields
            filters={filters}
            onChange={onFilterChange}
            layout="stack"
            fields={fields}
          />
        </div>

        <div className="flex flex-col gap-2.5 border-t border-taupe/60 p-4">
          <button
            type="button"
            onClick={onCloseMobileFilters}
            className="w-full rounded-lg bg-flame px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-flame/90"
          >
            Ver {resultsCount}{' '}
            {resultsCount === 1 ? 'inmueble' : 'inmuebles'}
          </button>
          <button
            type="button"
            onClick={onClearFilters}
            disabled={!hasActiveFilters}
            className="w-full rounded-lg border border-taupe px-4 py-2.5 text-sm font-semibold text-obsidian transition-colors hover:border-obsidian disabled:opacity-45"
          >
            Limpiar filtros
          </button>
        </div>
      </aside>
    </>
  )
}
