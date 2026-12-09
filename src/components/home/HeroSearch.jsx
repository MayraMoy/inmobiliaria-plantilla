import familiaImg from '../../assets/familia.webp'
import { OPERATION_TABS, PROPERTY_TYPES } from '../../data/searchFilters'
import { usePropertySearch } from '../../hooks/usePropertySearch'

export function HeroSearch() {
  const {
    operation,
    setOperation,
    propertyType,
    setPropertyType,
    query,
    setQuery,
    isSearching,
    handleSubmit,
  } = usePropertySearch()

  return (
    <section className="animate-hero-enter motion-reduce:animate-none relative flex min-h-[480px] w-full items-center justify-center overflow-hidden px-4 py-16 sm:min-h-[540px] sm:px-6 lg:px-8">
      {/* Imagen de fondo */}
      <img
        src={familiaImg}
        alt="Familia en su nuevo hogar"
        className="animate-hero-zoom motion-reduce:animate-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Oscurecimiento para contraste */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-obsidian/55 via-obsidian/45 to-obsidian/60"
        aria-hidden="true"
      />

      {/* Contenido centrado */}
      <div className="relative z-10 w-full max-w-4xl">
        <h1 className="animate-fade-up motion-reduce:animate-none mb-6 text-center text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-4xl lg:text-5xl">
          Encontrá tu lugar
        </h1>

        {/* Card de filtro */}
        <form
          onSubmit={handleSubmit}
          className="animate-fade-up [animation-delay:140ms] motion-reduce:animate-none w-full"
        >
          {/* Pestañas superiores */}
          <div className="inline-flex rounded-t-xl bg-white p-1.5 shadow-sm">
            {OPERATION_TABS.map((tab) => {
              const isActive = operation === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  disabled={isSearching}
                  onClick={() => setOperation(tab.id)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-60 sm:px-5 ${
                    isActive
                      ? 'bg-taupe/20 text-obsidian'
                      : 'text-charcoal hover:text-obsidian'
                  }`}
                >
                  <span
                    className={`inline-block border-b-2 pb-0.5 ${
                      isActive ? 'border-flame font-semibold' : 'border-transparent'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Barra principal blanca */}
          <div className="rounded-b-xl rounded-tr-xl bg-white p-3 shadow-2xl">
            <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
              {/* Selector de tipo de propiedad */}
              <div className="relative w-full md:w-52 md:shrink-0">
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  disabled={isSearching}
                  aria-label="Tipo de propiedad"
                  className="h-12 w-full appearance-none rounded-lg border border-taupe bg-white pr-9 pl-3.5 text-sm font-medium text-obsidian transition-colors focus:border-flame focus:outline-none disabled:opacity-60"
                >
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-charcoal"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </div>

              {/* Input de ubicación / características */}
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={isSearching}
                placeholder="Ingresá ubicaciones o características (ej: pileta)"
                aria-label="Ubicaciones o características"
                className="h-12 w-full shrink-0 rounded-lg border border-taupe bg-white px-4 text-sm text-obsidian placeholder:text-charcoal/60 transition-colors focus:border-flame focus:outline-none disabled:opacity-60 md:w-auto md:flex-1"
              />

              {/* Botón Buscar */}
              <button
                type="submit"
                disabled={isSearching}
                className="inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-flame px-7 text-sm font-semibold text-cream transition-colors hover:bg-flame/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-flame focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-85 md:w-auto"
              >
                {isSearching && (
                  <span
                    className="h-4 w-4 animate-spin rounded-full border-2 border-cream/30 border-t-cream"
                    aria-hidden="true"
                  />
                )}
                {isSearching ? 'Buscando...' : 'Buscar'}
              </button>
            </div>

            {isSearching && (
              <p
                role="status"
                aria-live="polite"
                className="mt-2.5 flex items-center gap-2 px-1 text-xs font-medium text-charcoal sm:text-sm"
              >
                <span
                  className="h-2 w-2 animate-pulse rounded-full bg-flame"
                  aria-hidden="true"
                />
                Lo estamos dirigiendo a su búsqueda...
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
