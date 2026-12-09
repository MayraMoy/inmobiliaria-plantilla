export const INITIAL_BUY_FILTERS = {
  query: '',
  type: '',
  priceRange: '',
  bedrooms: '',
  expenses: '',
  location: '',
  rooms: '',
  bathrooms: '',
  garages: '',
  age: '',
  sort: '',
}

export const BUY_PROPERTY_TYPES = [
  { value: '', label: 'Todos los tipos' },
  { value: 'casas', label: 'Casas' },
  { value: 'departamentos', label: 'Departamentos' },
  { value: 'terrenos', label: 'Terrenos y lotes' },
  { value: 'locales', label: 'Locales y oficinas' },
]

export const PRICE_RANGES = [
  { value: '', label: 'Cualquier precio' },
  { value: '0-100000', label: 'Hasta USD 100.000' },
  { value: '100000-180000', label: 'USD 100.000 a 180.000' },
  { value: '180000-250000', label: 'USD 180.000 a 250.000' },
  { value: '250000+', label: 'Más de USD 250.000' },
]

export const BEDROOM_OPTIONS = [
  { value: '', label: 'Habitaciones' },
  { value: '1', label: '1+ habitación' },
  { value: '2', label: '2+ habitaciones' },
  { value: '3', label: '3+ habitaciones' },
]

export const EXPENSE_RANGES = [
  { value: '', label: 'Expensas' },
  { value: 'none', label: 'Sin expensas' },
  { value: '0-80000', label: 'Hasta $ 80.000' },
  { value: '0-150000', label: 'Hasta $ 150.000' },
  { value: '150000+', label: 'Más de $ 150.000' },
]

export const LOCATION_OPTIONS = [
  { value: '', label: 'Todas las ubicaciones' },
  { value: 'Centro', label: 'Centro' },
  { value: 'General Paz', label: 'General Paz' },
  { value: 'Nueva Córdoba', label: 'Nueva Córdoba' },
  { value: 'Zona Norte', label: 'Zona Norte' },
  { value: 'Zona Sur', label: 'Zona Sur' },
]

export const ROOM_OPTIONS = [
  { value: '', label: 'Ambientes' },
  { value: '1', label: '1+ ambiente' },
  { value: '2', label: '2+ ambientes' },
  { value: '3', label: '3+ ambientes' },
  { value: '4', label: '4+ ambientes' },
  { value: '5', label: '5+ ambientes' },
]

export const BATHROOM_OPTIONS = [
  { value: '', label: 'Baños' },
  { value: '1', label: '1+ baño' },
  { value: '2', label: '2+ baños' },
  { value: '3', label: '3+ baños' },
]

export const GARAGE_OPTIONS = [
  { value: '', label: 'Cocheras' },
  { value: '0', label: 'Sin cochera' },
  { value: '1', label: '1+ cochera' },
  { value: '2', label: '2+ cocheras' },
]

export const AGE_RANGES = [
  { value: '', label: 'Antigüedad' },
  { value: 'new', label: 'A estrenar' },
  { value: '0-5', label: 'Hasta 5 años' },
  { value: '5-15', label: '5 a 15 años' },
  { value: '15+', label: 'Más de 15 años' },
]

export const SORT_OPTIONS = [
  { value: '', label: 'Ordenar por' },
  { value: 'price-asc', label: 'Menor precio' },
  { value: 'price-desc', label: 'Mayor precio' },
  { value: 'newest', label: 'Más recientes' },
]

export const BUY_PRICE_MAP = {
  '0-100000': [0, 100000],
  '100000-180000': [100000, 180000],
  '180000-250000': [180000, 250000],
  '250000+': [250001, Infinity],
}

export const RENT_PROPERTY_TYPES = [
  { value: '', label: 'Todos los tipos' },
  { value: 'casas', label: 'Casas' },
  { value: 'departamentos', label: 'Departamentos' },
  { value: 'locales', label: 'Locales y oficinas' },
]

export const RENT_PRICE_RANGES = [
  { value: '', label: 'Cualquier precio' },
  { value: '0-450000', label: 'Hasta $ 450.000' },
  { value: '450000-700000', label: '$ 450.000 a $ 700.000' },
  { value: '700000-950000', label: '$ 700.000 a $ 950.000' },
  { value: '950000+', label: 'Más de $ 950.000' },
]

export const RENT_PRICE_MAP = {
  '0-450000': [0, 450000],
  '450000-700000': [450000, 700000],
  '700000-950000': [700000, 950000],
  '950000+': [950001, Infinity],
}

export const BUY_FILTER_FIELDS = [
  {
    key: 'type',
    label: 'Tipo de propiedad',
    options: BUY_PROPERTY_TYPES,
    group: 'Propiedad y presupuesto',
    fullWidthMobile: true,
  },
  {
    key: 'priceRange',
    label: 'Precio',
    options: PRICE_RANGES,
    group: 'Propiedad y presupuesto',
    fullWidthMobile: true,
  },
  {
    key: 'bedrooms',
    label: 'Habitaciones',
    options: BEDROOM_OPTIONS,
    mobilePlaceholder: 'Todas',
    group: 'Distribución',
  },
  {
    key: 'expenses',
    label: 'Expensas',
    options: EXPENSE_RANGES,
    mobilePlaceholder: 'Cualquiera',
    group: 'Propiedad y presupuesto',
    fullWidthMobile: true,
  },
  {
    key: 'location',
    label: 'Ubicación',
    options: LOCATION_OPTIONS,
    group: 'Propiedad y presupuesto',
    fullWidthMobile: true,
  },
  {
    key: 'rooms',
    label: 'Ambientes',
    options: ROOM_OPTIONS,
    mobilePlaceholder: 'Todos',
    group: 'Distribución',
  },
  {
    key: 'bathrooms',
    label: 'Baños',
    options: BATHROOM_OPTIONS,
    mobilePlaceholder: 'Todos',
    group: 'Distribución',
  },
  {
    key: 'garages',
    label: 'Cocheras',
    options: GARAGE_OPTIONS,
    mobilePlaceholder: 'Todas',
    group: 'Distribución',
  },
  {
    key: 'age',
    label: 'Antigüedad',
    options: AGE_RANGES,
    mobilePlaceholder: 'Cualquiera',
    group: 'Estado y orden',
  },
  {
    key: 'sort',
    label: 'Ordenar por',
    options: SORT_OPTIONS,
    mobilePlaceholder: 'Relevantes',
    group: 'Estado y orden',
  },
]

export const RENT_FILTER_FIELDS = BUY_FILTER_FIELDS.map((field) => {
  if (field.key === 'type') {
    return { ...field, options: RENT_PROPERTY_TYPES }
  }
  if (field.key === 'priceRange') {
    return { ...field, options: RENT_PRICE_RANGES }
  }
  return field
})
