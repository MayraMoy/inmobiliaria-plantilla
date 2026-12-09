import { Link } from 'react-router'
import logoInm from '../assets/logoInm.png'
import { FOOTER_CONTACT, FOOTER_NAV, FOOTER_SERVICES } from '../data/footer'

export default function Footer() {
  return (
    <footer className="border-t border-charcoal bg-obsidian text-taupe">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-cream no-underline"
            >
              <img
                src={logoInm}
                alt="Logo Agustin Bienes"
                className="h-9 w-auto object-contain"
              />
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight">
                  Agustin Bienes
                </span>
                <span className="text-[10px] font-medium tracking-widest text-taupe uppercase">
                  Estudio Inmobiliario
                </span>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-taupe/85">
              Acompañamos cada operación inmobiliaria con cercanía,
              transparencia y asesoramiento profesional.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-cream uppercase">
              Navegación
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-taupe/85 no-underline transition-colors hover:text-flame"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-cream uppercase">
              Servicios
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-taupe/85 no-underline transition-colors hover:text-flame"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-cream uppercase">
              Contacto
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {FOOTER_CONTACT.map((item) => (
                <li key={item.label} className="text-taupe/85">
                  <span className="font-medium text-cream">{item.label}: </span>
                  {item.value}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-charcoal pt-6 text-xs text-taupe/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Agustin Bienes. Todos los derechos reservados.
          </p>
          <p>Estudio Inmobiliario</p>
        </div>
      </div>
    </footer>
  )
}
