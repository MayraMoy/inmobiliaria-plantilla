import { Link, NavLink } from 'react-router'
import { NAV_LINKS } from '../../data/navigation'
import { BrandLogo } from './BrandLogo'
import { ChevronIcon, CloseIcon } from './NavIcons'

const mobileLinkClass = ({ isActive }) =>
  `inline-block border-b-2 pb-0.5 text-base font-medium text-obsidian transition-colors duration-200 ${
    isActive ? 'border-flame' : 'border-transparent'
  }`

export function MobileDrawer({
  isOpen,
  closeDrawer,
  openMobileSubmenu,
  toggleMobileSubmenu,
}) {
  return (
    <>
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-obsidian/50 backdrop-blur-xs transition-opacity duration-300 md:hidden ${
          isOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        id="mobile-drawer"
        aria-label="Menú móvil"
        className={`fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85vw] flex-col border-l border-taupe/60 bg-white shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-18 items-center justify-between border-b border-taupe/60 px-5">
          <BrandLogo onClick={closeDrawer} showSubtitle={false} compact />

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Cerrar menú de navegación"
            className="rounded-lg p-2 text-charcoal transition-colors hover:bg-taupe/30 hover:text-obsidian focus:outline-none focus-visible:ring-2 focus-visible:ring-flame"
          >
            <CloseIcon />
          </button>
        </div>

        <nav
          className="flex flex-1 flex-col gap-1 overflow-y-auto p-4"
          aria-label="Navegación móvil"
        >
          {NAV_LINKS.map((link) => {
            const isSubmenuOpen = openMobileSubmenu === link.to

            return link.items ? (
              <div key={link.to} className="rounded-lg">
                <div className="flex items-center justify-between px-3 py-2.5">
                  <NavLink
                    to={link.to}
                    onClick={closeDrawer}
                    className={mobileLinkClass}
                  >
                    {link.label}
                  </NavLink>

                  <button
                    type="button"
                    onClick={() => toggleMobileSubmenu(link.to)}
                    aria-label={`Desplegar submenú de ${link.label}`}
                    aria-expanded={isSubmenuOpen}
                    className="rounded-md p-1.5 text-charcoal transition-colors hover:bg-taupe/30 hover:text-obsidian"
                  >
                    <ChevronIcon rotated={isSubmenuOpen} className="h-4 w-4" />
                  </button>
                </div>

                {isSubmenuOpen && (
                  <div className="ml-4 flex flex-col gap-1 border-l border-taupe/60 pl-3 pb-2">
                    {link.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={closeDrawer}
                        className="rounded-md px-3 py-2 text-sm text-charcoal no-underline transition-colors hover:bg-taupe/20 hover:text-obsidian"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div key={link.to} className="px-3 py-2.5">
                <NavLink
                  to={link.to}
                  end
                  onClick={closeDrawer}
                  className={mobileLinkClass}
                >
                  {link.label}
                </NavLink>
              </div>
            )
          })}

          <div className="mt-4 border-t border-taupe/50 pt-4">
            <NavLink
              to="/contacto"
              onClick={closeDrawer}
              className="block w-full rounded-lg bg-flame px-4 py-3 text-center text-base font-semibold text-cream no-underline transition-colors hover:bg-flame/90"
            >
              Contacto
            </NavLink>
          </div>
        </nav>
      </aside>
    </>
  )
}
