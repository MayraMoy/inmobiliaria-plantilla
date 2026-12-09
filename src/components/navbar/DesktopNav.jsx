import { Link, NavLink } from 'react-router'
import { NAV_LINKS } from '../../data/navigation'
import { ChevronIcon } from './NavIcons'

const desktopLinkClass = ({ isActive }) =>
  `inline-flex items-center gap-1 border-b-2 pb-1 text-sm font-medium text-obsidian transition-colors duration-200 ${
    isActive ? 'border-flame' : 'border-transparent hover:border-taupe'
  }`

export function DesktopNav({ openDropdown, setOpenDropdown }) {
  return (
    <nav
      className="hidden items-center gap-7 md:flex"
      aria-label="Navegación principal"
    >
      {NAV_LINKS.map((link) =>
        link.items ? (
          <div
            key={link.to}
            className="relative"
            onMouseEnter={() => setOpenDropdown(link.to)}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <NavLink
              to={link.to}
              className={desktopLinkClass}
              onClick={() => setOpenDropdown(null)}
            >
              {link.label}
              <ChevronIcon rotated={openDropdown === link.to} />
            </NavLink>

            <div
              className={`absolute top-full left-0 pt-2 transition-all duration-150 ${
                openDropdown === link.to
                  ? 'pointer-events-auto translate-y-0 opacity-100'
                  : 'pointer-events-none -translate-y-1 opacity-0'
              }`}
            >
              <div className="w-52 rounded-xl border border-taupe/60 bg-white p-1.5 shadow-lg">
                {link.items.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-lg px-3 py-2 text-sm text-charcoal no-underline transition-colors hover:bg-taupe/25 hover:text-obsidian"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={desktopLinkClass}
          >
            {link.label}
          </NavLink>
        ),
      )}
    </nav>
  )
}
