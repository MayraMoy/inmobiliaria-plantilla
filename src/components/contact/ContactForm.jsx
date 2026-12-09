import { useState } from 'react'
import { CONTACT_TOPICS } from '../../data/contact'

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  topic: CONTACT_TOPICS[0],
  message: '',
}

export function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) return
    setSubmitted(true)
  }

  const handleReset = () => {
    setForm(INITIAL_FORM)
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-flame/30 bg-flame/10 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-obsidian">¡Mensaje enviado!</h2>
        <p className="mt-2 text-sm leading-relaxed text-charcoal">
          Gracias por comunicarte con{' '}
          <strong className="font-semibold text-obsidian">
            Agustin Bienes
          </strong>
          . Un asesor de nuestro equipo se pondrá en contacto con vos a la
          brevedad.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-5 cursor-pointer rounded-lg bg-flame px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-flame/90"
        >
          Enviar otra consulta
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full flex-col gap-4 rounded-2xl border border-taupe/60 bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <h2 className="text-xl font-bold text-obsidian">Envianos tu consulta</h2>
        <p className="mt-1 text-sm text-charcoal">
          Completá tus datos y contanos en qué podemos ayudarte.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Nombre y apellido
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Tu nombre"
            className="h-10 w-full rounded-lg border border-taupe bg-white px-3 text-sm text-obsidian placeholder:text-charcoal/55 focus:border-flame focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Teléfono / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="Ej: 010 010 1010"
            className="h-10 w-full rounded-lg border border-taupe bg-white px-3 text-sm text-obsidian placeholder:text-charcoal/55 focus:border-flame focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="tu@email.com"
            className="h-10 w-full rounded-lg border border-taupe bg-white px-3 text-sm text-obsidian placeholder:text-charcoal/55 focus:border-flame focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Motivo de consulta
          </label>
          <div className="relative">
            <select
              id="contact-topic"
              value={form.topic}
              onChange={(e) => handleChange('topic', e.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-taupe bg-white pr-8 pl-3 text-sm text-obsidian focus:border-flame focus:outline-none"
            >
              {CONTACT_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-charcoal"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m19.5 8.25-7.5 7.5-7.5-7.5"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <label
          htmlFor="contact-message"
          className="mb-1 block text-xs font-medium text-charcoal"
        >
          Mensaje
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Contanos qué tipo de propiedad buscás o en qué podemos asesorarte..."
          className="min-h-32 w-full flex-1 resize-none rounded-lg border border-taupe bg-white p-3 text-sm text-obsidian placeholder:text-charcoal/55 focus:border-flame focus:outline-none"
        />
      </div>

      <div>
        <button
          type="submit"
          className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-flame px-6 text-sm font-semibold text-cream transition-colors hover:bg-flame/90 sm:w-auto"
        >
          Enviar consulta
        </button>
      </div>
    </form>
  )
}
