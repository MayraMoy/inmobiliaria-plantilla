import { useEffect, useState } from 'react'

export function useNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        setOpenDropdown(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  const openDrawer = () => setIsOpen(true)

  const closeDrawer = () => {
    setIsOpen(false)
    setOpenMobileSubmenu(null)
  }

  const toggleMobileSubmenu = (key) => {
    setOpenMobileSubmenu((prev) => (prev === key ? null : key))
  }

  return {
    isOpen,
    openDropdown,
    setOpenDropdown,
    openMobileSubmenu,
    openDrawer,
    closeDrawer,
    toggleMobileSubmenu,
  }
}
