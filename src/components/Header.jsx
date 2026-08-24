import { Link, NavLink } from 'react-router'
import { useUser } from '../context/UserContext'

export default function Header() {
  const { isPremium, setIsPremium, isVIP, setIsVIP } = useUser()

  // Cycle: Standard → Premium → VIP → Standard
  function cycleSubscription() {
    if (!isPremium && !isVIP) {
      // Standard → Premium
      setIsPremium(true)
      setIsVIP(false)
    } else if (isPremium && !isVIP) {
      // Premium → VIP
      setIsPremium(true)
      setIsVIP(true)
    } else {
      // VIP → Standard
      setIsPremium(false)
      setIsVIP(false)
    }
  }

  const label = isVIP ? '★ VIP' : isPremium ? '★ Premium' : '☆ Standard'
  const btnClass = isVIP
    ? 'border-vip bg-vip/10 text-vip-dark hover:bg-vip/20'
    : isPremium
    ? 'border-gold bg-gold/10 text-gold-dark hover:bg-gold/20'
    : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'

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
          {/* Sélecteur de statut abonnement — simulation pour la démo (3 états) */}
          <button
            type="button"
            onClick={cycleSubscription}
            title={
              isVIP
                ? 'Désactiver le statut VIP'
                : isPremium
                ? 'Passer au statut VIP'
                : 'Activer le statut Premium'
            }
            className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${btnClass}`}
          >
            <span>{label}</span>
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
