import { Link } from 'react-router'

export function ServiceCard({ service }) {
  return (
    <article
      id={service.id}
      className="flex scroll-mt-24 flex-col rounded-2xl border border-taupe/60 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-flame/10 text-sm font-bold text-flame">
          {service.number}
        </span>
      </div>

      <h2 className="mt-5 text-xl font-bold tracking-tight text-obsidian">
        {service.title}
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-charcoal">
        {service.description}
      </p>

      <ul className="mt-5 flex-1 space-y-2.5 border-t border-taupe/40 pt-5">
        {service.highlights.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-sm text-charcoal"
          >
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-flame"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-2">
        <Link
          to="/contacto"
          className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-flame px-5 text-sm font-semibold text-cream no-underline transition-colors hover:bg-flame/90"
        >
          {service.ctaLabel}
        </Link>
      </div>
    </article>
  )
}
