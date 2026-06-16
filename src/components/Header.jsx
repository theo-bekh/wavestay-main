import { Link, NavLink } from 'react-router'
import { useUser } from '../context/UserContext'

export default function Header() {
  const { isPremium, setIsPremium } = useUser()

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-baseline gap-1">
          <span className="text-2xl font-semibold tracking-tight text-ink">Wave</span>
          <span className="text-2xl font-semibold tracking-tight text-gold">Stay</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'text-ink' : 'transition-colors hover:text-ink'
            }
          >
            Nos chambres
          </NavLink>
          <a href="#contact" className="transition-colors hover:text-ink">
            Contact
          </a>
          {/* Sélecteur de statut premium — simulation pour la démo */}
          <button
            type="button"
            onClick={() => setIsPremium((v) => !v)}
            title={isPremium ? 'Désactiver le statut Premium' : 'Activer le statut Premium'}
            className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
              isPremium
                ? 'border-gold bg-gold/10 text-gold-dark hover:bg-gold/20'
                : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'
            }`}
          >
            <span>{isPremium ? '★ Premium' : '☆ Standard'}</span>
          </button>
          <Link
            to="/"
            className="rounded-full bg-ink px-5 py-2 text-white transition-colors hover:bg-slate-700"
          >
            Réserver
          </Link>
        </nav>
      </div>
    </header>
  )
}
