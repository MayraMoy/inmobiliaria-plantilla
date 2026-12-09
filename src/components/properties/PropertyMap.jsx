export function PropertyMap({ location, mapQuery, title }) {
  const query = encodeURIComponent(mapQuery ?? `${location}, Argentina`)
  const mapUrl = `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`

  return (
    <div className="overflow-hidden rounded-2xl border border-taupe/50 bg-white shadow-sm">
      <div className="border-b border-taupe/40 px-5 py-3.5">
        <h2 className="text-base font-bold text-obsidian">Ubicación</h2>
        <p className="mt-0.5 text-xs font-medium text-charcoal">{location}</p>
      </div>

      <div className="h-56 w-full bg-taupe/15">
        <iframe
          title={`Mapa de ubicación de ${title}`}
          src={mapUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      </div>
    </div>
  )
}
