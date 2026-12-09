import { BuyFiltersBar } from '../components/buy/BuyFiltersBar'
import { PropertyCard } from '../components/properties/PropertyCard'
import { Pagination } from '../components/ui/Pagination'
import { RENT_FILTER_FIELDS, RENT_PRICE_MAP } from '../data/buyFilters'
import { RENT_PROPERTIES } from '../data/properties'
import { usePagination } from '../hooks/usePagination'
import { usePropertyFilters } from '../hooks/usePropertyFilters'

export default function RentPage() {
  const {
    filters,
    updateFilter,
    clearFilters,
    filteredProperties,
    activeFiltersCount,
    hasActiveFilters,
    isMobileFiltersOpen,
    openMobileFilters,
    closeMobileFilters,
  } = usePropertyFilters(RENT_PROPERTIES, RENT_PRICE_MAP)

  const { currentPage, totalPages, paginatedItems, goToPage, resetPage } =
    usePagination(filteredProperties, 6)

  const handleFilterChange = (key, value) => {
    updateFilter(key, value)
    resetPage()
  }

  const handleClearFilters = () => {
    clearFilters()
    resetPage()
  }

  return (
    <>
      <h1 className="sr-only">Propiedades en alquiler</h1>

      <BuyFiltersBar
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
        activeFiltersCount={activeFiltersCount}
        hasActiveFilters={hasActiveFilters}
        resultsCount={filteredProperties.length}
        isMobileFiltersOpen={isMobileFiltersOpen}
        onOpenMobileFilters={openMobileFilters}
        onCloseMobileFilters={closeMobileFilters}
        fields={RENT_FILTER_FIELDS}
        countSingular="inmueble en alquiler"
        countPlural="inmuebles en alquiler"
        searchAriaLabel="Buscar propiedades en alquiler"
      />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {paginatedItems.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedItems.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={goToPage}
            />
          </>
        ) : (
          <div className="rounded-2xl border border-taupe/50 bg-white px-6 py-14 text-center">
            <p className="text-lg font-semibold text-obsidian">
              No encontramos inmuebles con esos filtros
            </p>
            <p className="mt-2 text-sm text-charcoal">
              Probá ajustando o limpiando los filtros para ver todas las
              propiedades disponibles en alquiler.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-5 cursor-pointer rounded-lg bg-flame px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-flame/90"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </section>
    </>
  )
}
