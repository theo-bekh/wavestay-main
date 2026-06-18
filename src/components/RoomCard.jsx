import { Link } from 'react-router'

function getPremiumBadgeLabel(room) {
  if (!room.premiumOnly) return null
  if (room.premiumLabel) return room.premiumLabel
  if (room.id === 'premium-plus') return '★ Premium +'
  return '★ Premium XL'
}

function getPremiumPriceNote(room) {
  if (!room.premiumOnly) return null
  if (room.id === 'premium-plus') return 'Tarif premium (3× tarif de base)'
  if (room.id === 'xl') return 'Tarif premium (2× tarif de base)'
  return 'Tarif premium exclusif'
}

export default function RoomCard({ room }) {
  const isXL = room.premiumOnly === true
  const badgeLabel = getPremiumBadgeLabel(room)
  const priceNote = getPremiumPriceNote(room)

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-lg ${
        isXL ? 'border-gold/60 ring-1 ring-gold/30' : 'border-slate-200'
      }`}
    >
      <Link to={`/rooms/${room.id}`} className="relative aspect-[16/10] overflow-hidden">
        <img
          src={room.images[0]}
          alt={room.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isXL && badgeLabel && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white shadow">
            {badgeLabel}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="text-xl font-semibold text-ink">{room.name}</h3>
          <p className="mt-1 text-sm text-slate-500">
            {room.surface} m² · {room.bedType} · jusqu'à {room.maxGuests} personne{room.maxGuests > 1 ? 's' : ''}
          </p>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">{room.shortDescription}</p>
        <div className="mt-auto flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">À partir de</p>
            <p className={`text-2xl font-semibold ${isXL ? 'text-gold-dark' : 'text-ink'}`}>
              {room.pricePerNight}€<span className="text-sm font-normal text-slate-500"> / nuit</span>
            </p>
            {isXL && priceNote && (
              <p className="mt-0.5 text-xs text-slate-400">{priceNote}</p>
            )}
          </div>
          <Link
            to={`/rooms/${room.id}`}
            className={`rounded-full px-5 py-2 text-sm font-medium text-white transition-colors ${
              isXL ? 'bg-gold hover:bg-gold-dark' : 'bg-gold hover:bg-gold-dark'
            }`}
          >
            Voir la chambre
          </Link>
        </div>
      </div>
    </article>
  )
}
