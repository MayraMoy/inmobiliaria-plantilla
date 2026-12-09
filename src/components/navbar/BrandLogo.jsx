import { Link } from 'react-router'
import logoInm from '../../assets/logoInm.png'

export function BrandLogo({ onClick, showSubtitle = true, compact = false }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex items-center gap-2.5 text-obsidian no-underline"
    >
      <img
        src={logoInm}
        alt="Logo Agustin Bienes"
        className={compact ? 'h-8 w-auto object-contain' : 'h-9 w-auto object-contain'}
      />
      <div className="flex flex-col leading-none">
        <span
          className={
            compact
              ? 'text-base font-bold tracking-tight'
              : 'text-lg font-bold tracking-tight'
          }
        >
          Agustin Bienes
        </span>
        {showSubtitle && (
          <span className="text-[10px] font-medium tracking-widest text-charcoal uppercase">
            Estudio Inmobiliario
          </span>
        )}
      </div>
    </Link>
  )
}
