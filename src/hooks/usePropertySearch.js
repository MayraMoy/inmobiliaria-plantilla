import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { OPERATION_TABS, PROPERTY_TYPES } from '../data/searchFilters'

export function usePropertySearch() {
  const navigate = useNavigate()
  const [operation, setOperation] = useState('comprar')
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[0].value)
  const [query, setQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isSearching) return

    const activeTab =
      OPERATION_TABS.find((tab) => tab.id === operation) ?? OPERATION_TABS[1]

    const params = new URLSearchParams()
    if (propertyType) params.set('tipo', propertyType)
    if (query.trim()) params.set('q', query.trim())

    const search = params.toString()
    const targetUrl = search ? `${activeTab.path}?${search}` : activeTab.path

    setIsSearching(true)
    timeoutRef.current = setTimeout(() => {
      navigate(targetUrl)
    }, 800)
  }

  return {
    operation,
    setOperation,
    propertyType,
    setPropertyType,
    query,
    setQuery,
    isSearching,
    handleSubmit,
  }
}
