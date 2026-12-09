import { Link } from 'react-router'
import casaImg from '../../assets/casa.webp'
import { useInView } from '../../hooks/useInView'

export function AboutSection() {
  const { ref, isInView } = useInView()

  return (
    <section
      ref={ref}
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="relative flex flex-col lg:flex-row lg:items-center">
        {/* Card trasera con imagen */}
        <div
          className={`w-full overflow-hidden rounded-2xl shadow-lg transition-all duration-700 ease-out motion-reduce:transition-none lg:ml-auto lg:w-[68%] ${
            isInView
              ? 'translate-x-0 opacity-100'
              : 'translate-x-6 opacity-0'
          }`}
        >
          <img
            src={casaImg}
            alt="Propiedad residencial de Agustin Bienes"
            className="block h-72 w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02] sm:h-96 lg:h-[520px]"
          />
        </div>

        {/* Card blanca delantera con texto sobre la inmobiliaria */}
        <div
          className={`relative z-10 mx-4 -mt-14 flex min-h-[400px] flex-col justify-center rounded-2xl bg-white px-6 py-10 shadow-[0_20px_50px_-12px_rgba(37,36,34,0.28)] ring-1 ring-obsidian/5 transition-all duration-700 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-12px_rgba(37,36,34,0.34)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:mx-8 sm:-mt-20 sm:min-h-[420px] sm:px-9 sm:py-12 lg:absolute lg:left-0 lg:mx-0 lg:mt-0 lg:min-h-0 lg:w-[48%] lg:p-9 ${
            isInView
              ? 'translate-y-0 opacity-100 delay-150'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <h2 className="text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
            Tu estudio inmobiliario de confianza
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-charcoal sm:text-base">
            En <strong className="font-semibold text-obsidian">Agustin Bienes</strong>{' '}
            acompañamos a cada cliente de forma cercana y transparente en la
            búsqueda de su próximo hogar, inversión o espacio comercial.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
            Ya sea para comprar, alquilar o tasar una propiedad, nuestro equipo
            combina conocimiento del mercado local con asesoramiento
            personalizado para que tomes la mejor decisión con tranquilidad.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/servicios"
              className="rounded-lg bg-flame px-5 py-2.5 text-sm font-semibold text-cream no-underline transition-colors hover:bg-flame/90"
            >
              Conocer servicios
            </Link>
            <Link
              to="/contacto"
              className="rounded-lg border border-taupe px-5 py-2.5 text-sm font-semibold text-obsidian no-underline transition-colors hover:border-obsidian hover:bg-taupe/15"
            >
              Contactanos
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
