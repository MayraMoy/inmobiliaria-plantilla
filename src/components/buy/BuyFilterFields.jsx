import { BUY_FILTER_FIELDS } from '../../data/buyFilters'

const MOBILE_GROUPS = [
  'Propiedad y presupuesto',
  'Distribución',
  'Estado y orden',
]

function FilterSelect({ field, value, onChange, isMobile = false }) {
  const isSelected = value !== ''

  return (
    <div className={isMobile && field.fullWidthMobile ? 'col-span-2' : ''}>
      {isMobile && (
        <label
          htmlFor={`mobile-filter-${field.key}`}
          className="mb-1 block text-xs font-medium text-charcoal"
        >
          {field.label}
        </label>
      )}
      <div className="relative">
        <select
          id={isMobile ? `mobile-filter-${field.key}` : undefined}
          value={value}
          onChange={(e) => onChange(field.key, e.target.value)}
          aria-label={field.label}
          className={`h-10 w-full appearance-none rounded-lg border bg-white pr-8 pl-3 text-sm transition-colors focus:border-flame focus:outline-none ${
            isSelected
              ? 'border-flame font-semibold text-obsidian'
              : 'border-taupe text-charcoal'
          }`}
        >
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {isMobile && option.value === '' && field.mobilePlaceholder
                ? field.mobilePlaceholder
                : option.label}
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
  )
}

export function BuyFilterFields({ filters, onChange, layout = 'grid' }) {
  if (layout === 'stack') {
    return (
      <div className="flex flex-col gap-5">
        {MOBILE_GROUPS.map((group) => {
          const groupFields = BUY_FILTER_FIELDS.filter(
            (field) => field.group === group,
          )

          return (
            <div key={group}>
              <h3 className="mb-2.5 text-[11px] font-bold tracking-wider text-charcoal/80 uppercase">
                {group}
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                {groupFields.map((field) => (
                  <FilterSelect
                    key={field.key}
                    field={field}
                    value={filters[field.key]}
                    onChange={onChange}
                    isMobile
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
      {BUY_FILTER_FIELDS.map((field) => (
        <FilterSelect
          key={field.key}
          field={field}
          value={filters[field.key]}
          onChange={onChange}
        />
      ))}
    </div>
  )
}
