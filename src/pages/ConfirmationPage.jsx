import { Link, Navigate, useLocation } from 'react-router'

export default function ConfirmationPage() {
  const { state } = useLocation()

  if (!state) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
          <svg
            className="h-8 w-8 text-gold"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="mt-6 text-3xl font-semibold text-ink">Réservation confirmée</h1>
        <p className="mt-3 text-slate-600">
          Merci {state.firstName} ! Un email de confirmation a été envoyé à{' '}
          <span className="font-medium text-ink">{state.email}</span>.
        </p>

        <div className="mt-8 rounded-xl bg-cream p-6 text-left">
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Numéro de réservation
          </p>
          <p className="mt-1 text-2xl font-semibold text-ink">{state.reference}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-slate-500">Chambre</dt>
              <dd className="mt-1 font-medium text-ink">
                {state.roomName}
                {state.isPremiumRoom && (
                  <span className="ml-2 inline-block rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-white align-middle">
                    ★ XL Premium
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Voyageurs</dt>
              <dd className="mt-1 font-medium text-ink">
                {state.guests} personne{state.guests > 1 ? 's' : ''}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Arrivée</dt>
              <dd className="mt-1 font-medium text-ink">{formatDate(state.checkIn)}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Départ</dt>
              <dd className="mt-1 font-medium text-ink">{formatDate(state.checkOut)}</dd>
            </div>
            {state.pricePerNight && (
              <div className="col-span-2">
                <dt className="text-slate-500">Tarif appliqué</dt>
                <dd className="mt-1 font-medium text-ink">
                  {state.pricePerNight}€ / nuit
                  {state.isPremiumRoom && (
                    <span className="ml-1 text-xs text-gold-dark">(tarif premium, TVA incluse)</span>
                  )}
                </dd>
              </div>
            )}
            {state.subscribeSport && (
              <div className="col-span-2 rounded-lg bg-white p-3 border border-slate-200">
                <dt className="text-slate-500">Abonnement Sport &amp; Détente</dt>
                <dd className="mt-1 font-medium text-ink flex items-center gap-2">
                  <span>Spa, piscine &amp; salle de sport inclus</span>
                  {state.sportPrice === 0 ? (
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                      Offert Premium
                    </span>
                  ) : (
                    <span className="text-sm text-slate-600">+{state.sportPrice}€</span>
                  )}
                </dd>
              </div>
            )}
            <div className="col-span-2 border-t border-slate-200 pt-4 space-y-1">
              {state.roomTotal != null && state.subscribeSport && (
                <>
                  <div className="flex justify-between text-sm text-slate-500">
                    <dt>Chambre ({state.nights} nuit{state.nights > 1 ? 's' : ''})</dt>
                    <dd>{state.roomTotal}€</dd>
                  </div>
                  <div className="flex justify-between text-sm text-slate-500">
                    <dt>Sport &amp; Détente</dt>
                    <dd>{state.sportPrice === 0 ? <span className="text-green-600">Offert</span> : `${state.sportPrice}€`}</dd>
                  </div>
                </>
              )}
              <div className="flex justify-between">
                <dt className="text-slate-500">Total · TVA incluse</dt>
                <dd className="mt-1 text-xl font-semibold text-ink">{state.total}€</dd>
              </div>
            </div>
          </dl>
        </div>

        <Link
          to="/"
          className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  )
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
