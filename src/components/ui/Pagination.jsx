export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav
      aria-label="Paginación de resultados"
      className="mt-10 flex items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="inline-flex h-10 cursor-pointer items-center rounded-lg border border-taupe bg-white px-3.5 text-sm font-medium text-obsidian transition-colors hover:border-obsidian hover:bg-taupe/15 disabled:cursor-not-allowed disabled:opacity-45"
      >
        Anterior
      </button>

      <div className="flex items-center gap-1.5">
        {pages.map((page) => {
          const isActive = page === currentPage
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={`Página ${page}`}
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-flame text-cream'
                  : 'border border-taupe bg-white text-obsidian hover:border-obsidian hover:bg-taupe/15'
              }`}
            >
              {page}
            </button>
          )
        })}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="inline-flex h-10 cursor-pointer items-center rounded-lg border border-taupe bg-white px-3.5 text-sm font-medium text-obsidian transition-colors hover:border-obsidian hover:bg-taupe/15 disabled:cursor-not-allowed disabled:opacity-45"
      >
        Siguiente
      </button>
    </nav>
  )
}
