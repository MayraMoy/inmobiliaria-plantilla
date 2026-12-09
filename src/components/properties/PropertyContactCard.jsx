import { useState } from 'react'

export function PropertyContactCard({ property, highlighted = false }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState(
    `Hola, me interesa consultar por "${property.title}" (${property.location}).`,
  )
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    setSubmitted(true)
  }

  const whatsappText = encodeURIComponent(
    `Hola Agustin Bienes, quiero consultar por "${property.title}" (${property.location}).`,
  )

  return (
    <section
      id="consulta"
      className={`scroll-mt-24 rounded-2xl border bg-white p-6 transition-all duration-500 sm:p-8 ${
        highlighted
          ? 'border-flame ring-4 ring-flame/20 shadow-2xl'
          : 'border-taupe/60 shadow-lg'
      }`}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-obsidian sm:text-2xl">
              ¿Querés conocer esta propiedad?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              Coordiná una visita o recibí asesoramiento personalizado de nuestro
              equipo sobre{' '}
              <strong className="font-semibold text-obsidian">
                {property.title}
              </strong>
              .
            </p>

            <div className="mt-5 space-y-2 border-t border-taupe/40 pt-4 text-sm text-charcoal">
              <p>
                <span className="font-semibold text-obsidian">Teléfono: </span>
                <a
                  href="tel:+5490100101010"
                  className="text-charcoal no-underline transition-colors hover:text-flame"
                >
                  +54 9 010 010-1010
                </a>
              </p>
              <p>
                <span className="font-semibold text-obsidian">Horarios: </span>
                Lun a Vie de 9:00 a 18:00 hs
              </p>
            </div>
          </div>

          <div className="mt-5">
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
              Consultar por WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-xl border border-flame/30 bg-flame/10 p-5 text-sm text-obsidian">
              <p className="font-semibold">¡Consulta enviada!</p>
              <p className="mt-1 text-xs text-charcoal">
                Un asesor de Agustin Bienes se comunicará con vos a la brevedad.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 cursor-pointer text-xs font-semibold text-flame underline underline-offset-2"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <h3 className="text-base font-bold text-obsidian sm:text-lg">
                Dejanos tu consulta
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="mb-1 block text-xs font-medium text-charcoal"
                  >
                    Nombre y apellido
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="h-10 w-full rounded-lg border border-taupe bg-white px-3 text-sm text-obsidian placeholder:text-charcoal/55 focus:border-flame focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="mb-1 block text-xs font-medium text-charcoal"
                  >
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej: 010 010 1010"
                    className="h-10 w-full rounded-lg border border-taupe bg-white px-3 text-sm text-obsidian placeholder:text-charcoal/55 focus:border-flame focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="mb-1 block text-xs font-medium text-charcoal"
                >
                  Mensaje
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-none rounded-lg border border-taupe bg-white p-3 text-sm text-obsidian focus:border-flame focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="h-11 w-full cursor-pointer rounded-lg bg-flame px-6 text-sm font-semibold text-cream transition-colors hover:bg-flame/90 sm:w-auto"
              >
                Solicitar información
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
