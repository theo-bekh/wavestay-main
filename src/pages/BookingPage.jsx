import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { getRoomById, canAccessRoom } from '../data/rooms'
import { useUser } from '../context/UserContext'

const SPORT_DETENTE_PRICE = 30

function todayPlus(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

export default function BookingPage() {
  const { roomId } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { isPremium } = useUser()
  const room = getRoomById(roomId)

  const checkIn = searchParams.get('checkIn') || todayPlus(7)
  const checkOut = searchParams.get('checkOut') || todayPlus(8)
  const guests = Number(searchParams.get('guests') || 2)
  const [subscribeSport, setSubscribeSport] = useState(
    searchParams.get('subscribeSport') === 'true'
  )

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!room) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold text-ink">Chambre introuvable</h1>
        <Link to="/" className="mt-4 inline-block text-gold underline">
          Retour à l'accueil
        </Link>
      </div>
    )
  }

  // Accès refusé aux chambres XL pour les non-premium (403)
  if (!canAccessRoom(room, isPremium)) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
          <span className="text-3xl text-gold">★</span>
        </div>
        <h1 className="text-2xl font-semibold text-ink">Accès Premium requis</h1>
        <p className="mt-3 text-slate-600">
          La réservation d'une chambre XL est réservée aux clients{' '}
          <strong className="text-gold-dark">Premium</strong>.
        </p>
        <Link to="/" className="mt-6 inline-block rounded-full bg-ink px-6 py-2 text-sm font-medium text-white">
          Retour à l'accueil
        </Link>
      </div>
    )
  }

  const nights = Math.max(
    Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000),
    1
  )
  const sportPrice = isPremium ? 0 : SPORT_DETENTE_PRICE
  const roomTotal = nights * room.pricePerNight
  const total = roomTotal + (subscribeSport ? sportPrice : 0)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setTimeout(() => {
      const reservation = {
        roomId: room.id,
        roomName: room.name,
        roomType: room.premiumOnly ? 'xl' : room.id,
        isPremiumRoom: room.premiumOnly === true,
        firstName,
        lastName,
        email,
        phone,
        checkIn,
        checkOut,
        guests,
        nights,
        pricePerNight: room.pricePerNight,
        roomTotal,
        subscribeSport,
        sportPrice: subscribeSport ? sportPrice : 0,
        total,
        reference: 'WS-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      }
      navigate('/confirmation', { state: reservation })
    }, 600)
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <nav className="text-sm text-slate-500">
        <Link to="/" className="hover:text-ink">
          Accueil
        </Link>{' '}
        /{' '}
        <Link to={`/rooms/${room.id}`} className="hover:text-ink">
          {room.name}
        </Link>{' '}
        / <span className="text-ink">Réservation</span>
      </nav>

      <h1 className="mt-4 text-3xl font-semibold text-ink">Finaliser votre réservation</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="space-y-6">
          <fieldset className="rounded-2xl border border-slate-200 p-6">
            <legend className="px-2 text-sm font-semibold text-ink">Vos coordonnées</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Prénom" value={firstName} onChange={setFirstName} required />
              <Field label="Nom" value={lastName} onChange={setLastName} required />
              <Field
                label="Email"
                value={email}
                onChange={setEmail}
                type="email"
                required
                full
              />
              <Field label="Téléphone" value={phone} onChange={setPhone} type="tel" full />
            </div>
          </fieldset>

          <fieldset className="rounded-2xl border border-slate-200 p-6">
            <legend className="px-2 text-sm font-semibold text-ink">Options</legend>
            <label className="flex cursor-pointer items-start gap-4">
              <input
                type="checkbox"
                checked={subscribeSport}
                onChange={(e) => setSubscribeSport(e.target.checked)}
                className="mt-1 h-4 w-4 cursor-pointer accent-gold"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-ink">Abonnement Sport &amp; Détente</p>
                <p className="mt-1 text-xs text-slate-500">
                  Accès illimité spa, piscine &amp; salle de sport pendant votre séjour
                </p>
              </div>
              <div className="text-right">
                {isPremium ? (
                  <>
                    <p className="text-sm font-semibold text-green-600">0€</p>
                    <p className="text-xs text-slate-400 line-through">30€</p>
                    <p className="text-xs text-gold-dark font-medium">Offert Premium</p>
                  </>
                ) : (
                  <p className="text-sm font-semibold text-ink">{sportPrice}€</p>
                )}
              </div>
            </label>
          </fieldset>

          <fieldset className="rounded-2xl border border-slate-200 p-6">
            <legend className="px-2 text-sm font-semibold text-ink">Paiement</legend>
            <p className="text-sm text-slate-600">
              Aucun paiement n'est demandé à la réservation. Le règlement s'effectue sur place
              à votre arrivée.
            </p>
          </fieldset>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-gold py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark disabled:opacity-60"
          >
            {submitting ? 'Confirmation en cours…' : `Confirmer la réservation · ${total}€`}
          </button>
        </form>

        <aside className={`rounded-2xl border bg-cream p-6 ${room.premiumOnly ? 'border-gold/50' : 'border-slate-200'}`}>
          <img
            src={room.images[0]}
            alt={room.name}
            className="aspect-[16/10] w-full rounded-lg object-cover"
          />
          <div className="mt-4 flex items-center gap-2">
            <h3 className="text-lg font-semibold text-ink">{room.name}</h3>
            {room.premiumOnly && (
              <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-semibold text-white">
                ★ XL
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-600">
            {room.surface} m² · {room.bedType}
          </p>
          {room.premiumOnly && (
            <p className="mt-1 text-xs text-gold-dark font-medium">Tarif premium · 2× tarif de base</p>
          )}

          <dl className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm">
            <Row label="Arrivée" value={formatDate(checkIn)} />
            <Row label="Départ" value={formatDate(checkOut)} />
            <Row label="Voyageurs" value={`${guests} personne${guests > 1 ? 's' : ''}`} />
            <Row label="Nuits" value={nights} />
            <Row label={`${room.pricePerNight}€ × ${nights}`} value={`${roomTotal}€`} />
            {subscribeSport && (
              <Row
                label="Sport & Détente"
                value={sportPrice === 0 ? 'Offert' : `${sportPrice}€`}
              />
            )}
          </dl>

          <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 text-base font-semibold text-ink">
            <span>Total (TVA incluse)</span>
            <span>{total}€</span>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text', required = false, full = false }) {
  return (
    <label className={`flex flex-col gap-1 ${full ? 'sm:col-span-2' : ''}`}>
      <span className="text-xs font-medium text-slate-500">
        {label}
        {required && ' *'}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-ink focus:border-gold focus:outline-none"
      />
    </label>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between text-slate-600">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
