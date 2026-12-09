import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { INITIAL_BUY_FILTERS } from '../data/buyFilters'
import { SALE_PROPERTIES } from '../data/properties'

function matchesPriceRange(priceValue, range) {
  if (!range) return true
  if (range === '0-100000') return priceValue <= 100000
  if (range === '100000-180000') return priceValue >= 100000 && priceValue <= 180000
  if (range === '180000-250000') return priceValue >= 180000 && priceValue <= 250000
  if (range === '250000+') return priceValue > 250000
  return true
}

function matchesExpenses(expenses, range) {
  if (!range) return true
  if (range === 'none') return expenses === 0
  if (range === '0-80000') return expenses <= 80000
  if (range === '0-150000') return expenses <= 150000
  if (range === '150000+') return expenses > 150000
  return true
}

function matchesAge(ageYears, range) {
  if (!range) return true
  if (range === 'new') return ageYears === 0
  if (range === '0-5') return ageYears <= 5
  if (range === '5-15') return ageYears >= 5 && ageYears <= 15
  if (range === '15+') return ageYears > 15
  return true
}

export function useBuyFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)
  const [localFilters, setLocalFilters] = useState(INITIAL_BUY_FILTERS)

  const filters = useMemo(
    () => ({
      ...localFilters,
      type: searchParams.get('tipo') ?? '',
      query: searchParams.get('q') ?? '',
    }),
    [localFilters, searchParams],
  )

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileFiltersOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (!isMobileFiltersOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMobileFiltersOpen])

  const updateFilter = (key, value) => {
    if (key === 'type' || key === 'query') {
      const next = new URLSearchParams(searchParams)
      const paramKey = key === 'type' ? 'tipo' : 'q'
      if (value) {
        next.set(paramKey, value)
      } else {
        next.delete(paramKey)
      }
      setSearchParams(next, { replace: true })
      return
    }

    setLocalFilters((prev) => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setLocalFilters(INITIAL_BUY_FILTERS)
    if (searchParams.toString()) {
      setSearchParams({}, { replace: true })
    }
  }

  const filteredProperties = useMemo(() => {
    const q = filters.query.trim().toLowerCase()

    const results = SALE_PROPERTIES.filter((property) => {
      if (q) {
        const haystack =
          `${property.title} ${property.location} ${property.type}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }

      if (filters.type && property.typeKey !== filters.type) return false
      if (!matchesPriceRange(property.priceValue, filters.priceRange)) return false
      if (filters.bedrooms && property.bedrooms < Number(filters.bedrooms))
        return false
      if (!matchesExpenses(property.expenses, filters.expenses)) return false
      if (filters.location && property.zone !== filters.location) return false
      if (filters.rooms && property.rooms < Number(filters.rooms)) return false
      if (filters.bathrooms && property.bathrooms < Number(filters.bathrooms))
        return false

      if (filters.garages !== '') {
        const minGarages = Number(filters.garages)
        if (minGarages === 0 && property.garages !== 0) return false
        if (minGarages > 0 && property.garages < minGarages) return false
      }

      if (!matchesAge(property.ageYears, filters.age)) return false

      return true
    })

    if (filters.sort === 'price-asc') {
      return [...results].sort((a, b) => a.priceValue - b.priceValue)
    }
    if (filters.sort === 'price-desc') {
      return [...results].sort((a, b) => b.priceValue - a.priceValue)
    }
    if (filters.sort === 'newest') {
      return [...results].sort((a, b) => a.ageYears - b.ageYears)
    }

    return results
  }, [filters])

  const activeFiltersCount = useMemo(
    () =>
      Object.entries(filters).filter(
        ([key, val]) => key !== 'query' && val !== '',
      ).length,
    [filters],
  )

  const hasActiveFilters = activeFiltersCount > 0 || filters.query.trim() !== ''

  return {
    filters,
    updateFilter,
    clearFilters,
    filteredProperties,
    activeFiltersCount,
    hasActiveFilters,
    isMobileFiltersOpen,
    openMobileFilters: () => setIsMobileFiltersOpen(true),
    closeMobileFilters: () => setIsMobileFiltersOpen(false),
  }
}
