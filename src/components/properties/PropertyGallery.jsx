import { useState } from 'react'

export function PropertyGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 })

  const safeImages = images?.length ? images : []
  const currentImage = safeImages[activeIndex]

  if (!safeImages.length) return null

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1))
  }

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    })
  }

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-4">
      {/* Imagen principal con zoom tipo lupa */}
      <div
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
        className={`relative overflow-hidden rounded-2xl border border-taupe/50 bg-taupe/10 md:cursor-zoom-in ${
          safeImages.length > 1 ? 'lg:col-span-9' : 'lg:col-span-12'
        }`}
      >
        <img
          src={currentImage}
          alt={`${title} - foto ${activeIndex + 1}`}
          style={{
            transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
          }}
          className={`h-72 w-full object-cover object-center transition-transform duration-150 ease-out sm:h-[440px] lg:h-[520px] ${
            isZoomed ? 'md:scale-[1.85]' : 'scale-100'
          }`}
        />

        {/* Indicador sutil de lupa en escritorio */}
        {!isZoomed && (
          <span className="pointer-events-none absolute top-3 left-3 hidden items-center gap-1.5 rounded-md bg-obsidian/75 px-2.5 py-1 text-xs font-medium text-cream md:inline-flex">
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6"
              />
            </svg>
            Pasá el cursor para acercar
          </span>
        )}

        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              onMouseEnter={() => setIsZoomed(false)}
              onMouseLeave={() => setIsZoomed(true)}
              aria-label="Foto anterior"
              className="absolute top-1/2 left-3 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-obsidian shadow-md transition-colors hover:bg-white"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleNext}
              onMouseEnter={() => setIsZoomed(false)}
              onMouseLeave={() => setIsZoomed(true)}
              aria-label="Siguiente foto"
              className="absolute top-1/2 right-3 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-obsidian shadow-md transition-colors hover:bg-white"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>

            <span className="pointer-events-none absolute right-3 bottom-3 rounded-md bg-obsidian/80 px-2.5 py-1 text-xs font-medium text-cream">
              {activeIndex + 1} / {safeImages.length}
            </span>
          </>
        )}
      </div>

      {/* Miniaturas: fila en móvil, columna lateral en escritorio */}
      {safeImages.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:col-span-3 lg:grid lg:max-h-[520px] lg:grid-cols-1 lg:gap-3 lg:overflow-y-auto lg:pb-0">
          {safeImages.map((img, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={`${img}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ver foto ${index + 1}`}
                className={`h-18 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all lg:h-28 lg:w-full ${
                  isActive
                    ? 'border-flame opacity-100'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${title} miniatura ${index + 1}`}
                  className="h-full w-full object-cover object-center"
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
