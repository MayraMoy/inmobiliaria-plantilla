import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { PropertyContactCard } from '../components/properties/PropertyContactCard'
import { PropertyGallery } from '../components/properties/PropertyGallery'
import { PropertyMap } from '../components/properties/PropertyMap'
import { ALL_PROPERTIES } from '../data/properties'

export default function PropertyDetailPage() {
  const { id } = useParams()
  const property = ALL_PROPERTIES.find((item) => item.id === id)
  const [highlightContact, setHighlightContact] = useState(false)
  const highlightTimerRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current)
    }
  }, [])

  const handleScrollToContact = () => {
    const target = document.getElementById('consulta')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    setHighlightContact(true)
    if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current)
    highlightTimerRef.current = setTimeout(() => {
      setHighlightContact(false)
    }, 1200)
  }

  if (!property) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-obsidian">
          Propiedad no encontrada
        </h1>
        <p className="mt-2 text-sm text-charcoal">
          La propiedad que estás buscando no está disponible o fue removida.
        </p>
        <Link
          to="/comprar"
          className="mt-6 inline-block rounded-lg bg-flame px-5 py-2.5 text-sm font-semibold text-cream no-underline transition-colors hover:bg-flame/90"
        >
          Ver propiedades en venta
        </Link>
      </section>
    )
  }

  const isSale = property.operation === 'Comprar'

  const specs = [
    { label: 'Superficie', value: property.area },
    property.rooms > 0 && { label: 'Ambientes', value: property.rooms },
    property.bedrooms > 0 && {
      label: 'Dormitorios',
      value: property.bedrooms,
    },
    property.bathrooms > 0 && { label: 'Baños', value: property.bathrooms },
    {
      label: 'Cocheras',
      value: property.garages > 0 ? property.garages : 'No',
    },
    {
      label: 'Antigüedad',
      value: property.ageYears === 0 ? 'A estrenar' : `${property.ageYears} años`,
    },
  ].filter(Boolean)

  return (
    <section className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Navegación superior */}
      <div>
        <Link
          to={property.operationPath}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal no-underline transition-colors hover:text-flame"
        >
          <span aria-hidden="true">←</span>
          Volver a {property.operation}
        </Link>
      </div>

      {/* Galería a ancho completo */}
      <PropertyGallery
        images={property.gallery ?? [property.image]}
        title={property.title}
      />

      {/* Encabezado unificado con jerarquía clara */}
      <div className="border-b border-taupe/40 pb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide text-cream ${
              isSale ? 'bg-flame' : 'bg-obsidian'
            }`}
          >
            {isSale ? 'Venta' : 'Alquiler'}
          </span>
          <span className="text-xs font-semibold tracking-wide text-charcoal uppercase">
            {property.type}
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
          {property.title}
        </h1>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-charcoal sm:text-base">
          <svg
            className="h-4 w-4 shrink-0 text-flame"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
            />
          </svg>
          {property.location}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-3">
            <p className="text-3xl font-extrabold tracking-tight text-obsidian sm:text-4xl">
              {property.price}
            </p>
            <span className="text-sm font-medium text-charcoal">
              {property.expenses > 0
                ? `· Expensas $ ${property.expenses.toLocaleString('es-AR')}`
                : '· Sin expensas'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleScrollToContact}
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-flame px-5 text-sm font-semibold text-cream transition-colors hover:bg-flame/90 sm:w-auto"
          >
            Consultar ahora
          </button>
        </div>
      </div>

      {/* Especificaciones */}
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-taupe/50 bg-taupe/15 p-4 sm:grid-cols-3 sm:p-5 lg:grid-cols-6">
        {specs.map((spec) => (
          <div key={spec.label}>
            <p className="text-xs font-medium text-charcoal/80">{spec.label}</p>
            <p className="mt-0.5 text-base font-bold text-obsidian">
              {spec.value}
            </p>
          </div>
        ))}
      </div>

      {/* Descripción, características y mapa */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <h2 className="text-lg font-bold text-obsidian">Descripción</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-charcoal sm:text-base">
              {property.description}
            </p>
          </div>

          {property.features?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-obsidian">
                Características
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {property.features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-lg border border-taupe/70 bg-white px-3 py-1.5 text-xs font-medium text-obsidian sm:text-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <PropertyMap
            location={property.location}
            mapQuery={property.mapQuery}
            title={property.title}
          />
        </div>
      </div>

      {/* Card de consulta abajo */}
      <PropertyContactCard property={property} highlighted={highlightContact} />
    </section>
  )
}
