import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { useUser } from '../context/UserContext'

const SPORT_DETENTE_PRICE = 30

function todayPlus(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

export default function BookingWidget({ room }) {
  const navigate = useNavigate()
  const { isPremium } = useUser()
  const [checkIn, setCheckIn] = useState(todayPlus(7))
  const [checkOut, setCheckOut] = useState(todayPlus(8))
  const [guests, setGuests] = useState(2)
  const [subscribeSport, setSubscribeSport] = useState(false)

  const nights = useMemo(() => {
    const a = new Date(checkIn)
    const b = new Date(checkOut)
    const diff = Math.round((b - a) / (1000 * 60 * 60 * 24))
    return Math.max(diff, 1)
  }, [checkIn, checkOut])

  const sportPrice = isPremium ? 0 : SPORT_DETENTE_PRICE
  const roomTotal = nights * room.pricePerNight
  const total = roomTotal + (subscribeSport ? sportPrice : 0)

  function handleSubmit(e) {
    e.preventDefault()
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests: String(guests),
      subscribeSport: String(subscribeSport),
    })
    navigate(`/booking/${room.id}?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-baseline justify-between">
        <p className="text-2xl font-semibold text-ink">
          {room.pricePerNight}€<span className="text-sm font-normal text-slate-500"> / nuit</span>
        </p>
        <span className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-gold-dark">
          Annulation gratuite
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 rounded-lg border border-slate-200 p-3 focus-within:border-gold">
          <span className="text-xs font-medium text-slate-500">Arrivée</span>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="bg-transparent text-sm text-ink focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-1 rounded-lg border border-slate-200 p-3 focus-within:border-gold">
          <span className="text-xs font-medium text-slate-500">Départ</span>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            min={checkIn}
            className="bg-transparent text-sm text-ink focus:outline-none"
            required
          />
        </label>
      </div>

      <label className="mt-3 flex flex-col gap-1 rounded-lg border border-slate-200 p-3 focus-within:border-gold">
        <span className="text-xs font-medium text-slate-500">Voyageurs</span>
        <select
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="bg-transparent text-sm text-ink focus:outline-none"
        >
          {Array.from({ length: room.maxGuests }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} personne{n > 1 ? 's' : ''}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-5 rounded-xl border border-slate-200 p-4">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={subscribeSport}
            onChange={(e) => setSubscribeSport(e.target.checked)}
            className="mt-0.5 h-4 w-4 cursor-pointer accent-gold"
          />
          <div className="flex-1">
            <p className="text-sm font-medium text-ink">Abonnement Sport &amp; Détente</p>
            <p className="mt-0.5 text-xs text-slate-500">
              Accès illimité spa, piscine &amp; salle de sport pendant votre séjour
            </p>
          </div>
          <span className="text-sm font-semibold text-gold-dark">
            {isPremium ? (
              <span className="flex flex-col items-end">
                <span className="text-green-600">0€</span>
                <span className="text-xs font-normal text-slate-400 line-through">30€</span>
              </span>
            ) : (
              `${sportPrice}€`
            )}
          </span>
        </label>
      </div>

      <dl className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm">
        <div className="flex justify-between text-slate-600">
          <dt>
            {room.pricePerNight}€ × {nights} nuit{nights > 1 ? 's' : ''}
          </dt>
          <dd>{roomTotal}€</dd>
        </div>
        {subscribeSport && (
          <div className="flex justify-between text-slate-600">
            <dt>Abonnement Sport &amp; Détente</dt>
            <dd>{sportPrice === 0 ? <span className="text-green-600">Offert</span> : `${sportPrice}€`}</dd>
          </div>
        )}
        <div className="flex justify-between text-slate-600">
          <dt>Taxes et frais</dt>
          <dd>Inclus</dd>
        </div>
        <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-semibold text-ink">
          <dt>Total</dt>
          <dd>{total}€</dd>
        </div>
      </dl>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-gold py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark"
      >
        Réserver
      </button>
    </form>
  )
}
