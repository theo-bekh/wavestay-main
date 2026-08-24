import { Link } from 'react-router'

export default function RoomCard({ room }) {
  const isVIP = room.type === 'vip'
  const isXL = room.premiumOnly === true && !isVIP
  const isPremiumPlus = room.id === 'premium-plus'

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-lg ${
        isVIP
          ? 'border-vip/60 ring-1 ring-vip/30'
          : isXL
          ? 'border-gold/60 ring-1 ring-gold/30'
          : 'border-slate-200'
      }`}
    >
      <Link to={`/rooms/${room.id}`} className="relative aspect-[16/10] overflow-hidden">
        <img
          src={room.images[0]}
          alt={room.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isVIP && (
          <span className="absolute left-3 top-3 rounded-full bg-vip px-3 py-1 text-xs font-semibold text-white shadow">
            ★ VIP
          </span>
        )}
        {isXL && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white shadow">
            {isPremiumPlus ? '★ Premium +' : '★ Premium XL'}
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
            <p className={`text-2xl font-semibold ${isVIP ? 'text-vip-dark' : isXL ? 'text-gold-dark' : 'text-ink'}`}>
              {room.pricePerNight}€<span className="text-sm font-normal text-slate-500"> / nuit</span>
            </p>
            {isVIP && (
              <p className="mt-0.5 text-xs text-slate-400">
                Tarif VIP (4× tarif de base)
              </p>
            )}
            {isXL && (
              <p className="mt-0.5 text-xs text-slate-400">
                {isPremiumPlus ? 'Tarif premium (3× tarif de base)' : 'Tarif premium (2× tarif de base)'}
              </p>
            )}
          </div>
          <Link
            to={`/rooms/${room.id}`}
            className={`rounded-full px-5 py-2 text-sm font-medium text-white transition-colors ${
              isVIP ? 'bg-vip hover:bg-vip-dark' : 'bg-gold hover:bg-gold-dark'
            }`}
          >
            Voir la chambre
          </Link>
        </div>
      </div>
    </article>
  )
}
