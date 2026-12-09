import { useEffect } from 'react'
import contactoImg from '../assets/contacto.webp'
import { ContactForm } from '../components/contact/ContactForm'
import { PropertyMap } from '../components/properties/PropertyMap'
import { CONTACT_INFO } from '../data/contact'

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const whatsappText = encodeURIComponent(
    'Hola Agustin Bienes, me gustaría realizar una consulta.',
  )

  return (
    <>
      {/* Encabezado con imagen de fondo */}
      <section className="animate-hero-enter motion-reduce:animate-none relative flex min-h-[280px] items-center overflow-hidden sm:min-h-[340px]">
        <img
          src={contactoImg}
          alt="Contacto con Agustin Bienes"
          className="animate-hero-zoom motion-reduce:animate-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian/75 via-obsidian/60 to-obsidian/45"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="animate-fade-up motion-reduce:animate-none text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-4xl lg:text-5xl">
            Contacto
          </h1>
          <p className="animate-fade-up [animation-delay:120ms] motion-reduce:animate-none mt-3 max-w-2xl text-sm leading-relaxed text-cream/95 drop-shadow-sm sm:text-base">
            Estamos para ayudarte a encontrar tu próximo espacio, tasar tu
            inmueble o resolver cualquier consulta inmobiliaria.
          </p>
        </div>
      </section>

      {/* Contenido principal */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Información del estudio y mapa */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-taupe/60 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-obsidian">
                Información del estudio
              </h2>

              <ul className="mt-4 space-y-3 text-sm text-charcoal">
                {CONTACT_INFO.map((item) => (
                  <li key={item.label}>
                    <span className="font-semibold text-obsidian">
                      {item.label}:{' '}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-charcoal no-underline transition-colors hover:text-flame"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-taupe/40 pt-5">
                <a
                  href={`https://wa.me/5490100101010?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-taupe px-4 text-sm font-semibold text-obsidian no-underline transition-colors hover:border-obsidian hover:bg-taupe/15 sm:w-auto"
                >
                  <svg
                    className="h-4 w-4 shrink-0 text-flame"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.75 14.01c-.24.68-1.39 1.29-1.92 1.37-.49.07-1.12.1-1.8-.11-.42-.13-.95-.31-1.63-.61-2.86-1.24-4.73-4.12-4.87-4.31-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.08.99-2.37.26-.29.57-.36.76-.36.19 0 .38 0 .54.01.17.01.41-.07.64.49.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.66.78 1.94.92.29.14.48.21.55.33.07.12.07.69-.17 1.37Z" />
                  </svg>
                  Escribir por WhatsApp
                </a>
              </div>
            </div>

            <PropertyMap
              location="Av. Principal 420, Centro, Córdoba"
              mapQuery="Av. Colón 420, Córdoba, Argentina"
              title="Agustin Bienes"
            />
          </div>

          {/* Formulario (primero en móvil/tablet, derecha en escritorio) */}
          <div className="order-first lg:order-last lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
