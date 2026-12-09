import { FEATURED_PROPERTIES } from '../../data/properties'
import { useInView } from '../../hooks/useInView'
import { PropertyCard } from '../properties/PropertyCard'

export function FeaturedProperties() {
  const { ref, isInView } = useInView(0.1)

  return (
    <section
      ref={ref}
      className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8"
    >
      <div
        className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
          isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <h2 className="text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
          Algunas de nuestras propiedades
        </h2>
        <p className="mt-2 text-sm text-charcoal sm:text-base">
          Explorá opciones seleccionadas para comprar o alquilar según lo que estás buscando.
        </p>
      </div>

      <div
        className={`-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 transition-all duration-700 delay-150 ease-out [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:transition-none sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 ${
          isInView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        {FEATURED_PROPERTIES.slice(0, 3).map((property) => (
          <div
            key={property.id}
            className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-auto"
          >
            <PropertyCard property={property} />
          </div>
        ))}
      </div>
    </section>
  )
}
