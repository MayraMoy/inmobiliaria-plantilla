import { useMemo, useState } from 'react'

export function usePagination(items, itemsPerPage = 6) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage
    return items.slice(start, start + itemsPerPage)
  }, [items, safePage, itemsPerPage])

  const goToPage = (page) => {
    const clamped = Math.max(1, Math.min(page, totalPages))
    setCurrentPage(clamped)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetPage = () => setCurrentPage(1)

  return {
    currentPage: safePage,
    totalPages,
    paginatedItems,
    goToPage,
    resetPage,
  }
}
