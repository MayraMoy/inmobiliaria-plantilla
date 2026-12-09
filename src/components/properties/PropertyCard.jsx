import { Link } from 'react-router'

export function PropertyCard({ property }) {
  const isSale = property.operation === 'Comprar'

  return (
    <Link
      to={`/propiedad/${property.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-taupe/50 bg-white text-inherit no-underline shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-flame"
    >
      {/* Imagen */}
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 left-3 rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide text-cream ${
            isSale ? 'bg-flame' : 'bg-obsidian'
          }`}
        >
          {isSale ? 'Venta' : 'Alquiler'}
        </span>
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-lg font-bold text-obsidian">{property.price}</p>
        <h3 className="mt-1 text-base font-semibold text-obsidian">
          {property.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-charcoal/80">
          {property.location}
        </p>

        {/* Características */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-taupe/40 pt-3 text-xs font-medium text-charcoal">
          <span>{property.area}</span>
          {property.bedrooms > 0 && (
            <span>
              {property.bedrooms}{' '}
              {property.bedrooms === 1 ? 'dormitorio' : 'dormitorios'}
            </span>
          )}
          <span>
            {property.bathrooms} {property.bathrooms === 1 ? 'baño' : 'baños'}
          </span>
        </div>

        <div className="mt-auto pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-flame transition-colors group-hover:text-obsidian">
            Ver propiedad
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
