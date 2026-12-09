import { NavLink } from 'react-router'
import { useNavbar } from '../hooks/useNavbar'
import { BrandLogo } from './navbar/BrandLogo'
import { DesktopNav } from './navbar/DesktopNav'
import { MobileDrawer } from './navbar/MobileDrawer'
import { MenuIcon } from './navbar/NavIcons'

export default function Navbar() {
  const {
    isOpen,
    openDropdown,
    setOpenDropdown,
    openMobileSubmenu,
    openDrawer,
    closeDrawer,
    toggleMobileSubmenu,
  } = useNavbar()

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-taupe/50 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo onClick={closeDrawer} />

          <DesktopNav
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
          />

          <div className="hidden items-center gap-3 md:flex">
            <NavLink
              to="/contacto"
              className="rounded-lg bg-flame px-4 py-2 text-sm font-semibold text-cream no-underline transition-colors duration-200 hover:bg-flame/90"
            >
              Contacto
            </NavLink>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Abrir menú de navegación"
            aria-expanded={isOpen}
            aria-controls="mobile-drawer"
            className="inline-flex items-center justify-center rounded-lg p-2 text-obsidian transition-colors hover:bg-taupe/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-flame md:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      <MobileDrawer
        isOpen={isOpen}
        closeDrawer={closeDrawer}
        openMobileSubmenu={openMobileSubmenu}
        toggleMobileSubmenu={toggleMobileSubmenu}
      />
    </>
  )
}
