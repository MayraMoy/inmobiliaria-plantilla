export const NAV_LINKS = [
  { to: '/', label: 'Inicio' },
  {
    to: '/comprar',
    label: 'Comprar',
    items: [
      { to: '/comprar?tipo=casas', label: 'Casas' },
      { to: '/comprar?tipo=departamentos', label: 'Departamentos' },
      { to: '/comprar?tipo=terrenos', label: 'Terrenos y lotes' },
      { to: '/comprar?tipo=locales', label: 'Locales y oficinas' },
    ],
  },
  {
    to: '/alquilar',
    label: 'Alquilar',
    items: [
      { to: '/alquilar?tipo=casas', label: 'Casas' },
      { to: '/alquilar?tipo=departamentos', label: 'Departamentos' },
      { to: '/alquilar?tipo=locales', label: 'Locales y oficinas' },
    ],
  },
  {
    to: '/servicios',
    label: 'Servicios',
    items: [
      { to: '/servicios#tasaciones', label: 'Tasaciones' },
      { to: '/servicios#administracion', label: 'Administración' },
      { to: '/servicios#asesoria', label: 'Asesoría inmobiliaria' },
    ],
  },
]
