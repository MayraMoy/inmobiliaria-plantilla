import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import serviciosImg from '../assets/servicios.webp'
import { ServiceCard } from '../components/services/ServiceCard'
import { SERVICES_LIST, WORK_STEPS } from '../data/services'
import { useInView } from '../hooks/useInView'

export default function ServicesPage() {
  const { hash } = useLocation()
  const { ref, isInView } = useInView(0.1)

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [hash])

  return (
    <>
      {/* Encabezado con imagen de fondo */}
      <section className="animate-hero-enter motion-reduce:animate-none relative flex min-h-[280px] items-center overflow-hidden sm:min-h-[340px]">
        <img
          src={serviciosImg}
          alt="Servicios inmobiliarios de Agustin Bienes"
          className="animate-hero-zoom motion-reduce:animate-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian/75 via-obsidian/60 to-obsidian/45"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1 className="animate-fade-up motion-reduce:animate-none text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-4xl lg:text-5xl">
            Servicios inmobiliarios
          </h1>
          <p className="animate-fade-up [animation-delay:120ms] motion-reduce:animate-none mt-3 max-w-2xl text-sm leading-relaxed text-cream/95 drop-shadow-sm sm:text-base">
            En <strong className="font-semibold text-white">Agustin Bienes</strong>{' '}
            ofrecemos soluciones integrales para propietarios, compradores e
            inquilinos con atención cercana y respaldo profesional.
          </p>
        </div>
      </section>

      {/* Tarjetas de servicios */}
      <section
        ref={ref}
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div
          className={`grid grid-cols-1 gap-6 transition-all duration-700 ease-out motion-reduce:transition-none lg:grid-cols-3 ${
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {SERVICES_LIST.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="border-t border-taupe/40 bg-taupe/15">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
            Cómo trabajamos
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORK_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-taupe/50 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-obsidian text-xs font-bold text-cream">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-obsidian">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA final */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-obsidian p-6 text-cream sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-xl font-bold text-cream sm:text-2xl">
                ¿Querés tasar o publicar tu propiedad?
              </h2>
              <p className="mt-1.5 text-sm text-taupe">
                Escribinos y coordinamos una reunión sin compromiso.
              </p>
            </div>
            <Link
              to="/contacto"
              className="inline-flex h-11 w-full shrink-0 items-center justify-center rounded-lg bg-flame px-6 text-sm font-semibold text-cream no-underline transition-colors hover:bg-flame/90 sm:w-auto"
            >
              Contactar al estudio
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
