import { Link, useParams } from 'react-router'
import { getRoomById, canAccessRoom } from '../data/rooms'
import RoomGallery from '../components/RoomGallery'
import BookingWidget from '../components/BookingWidget'
import { useUser } from '../context/UserContext'

export default function RoomDetailPage() {
  const { id } = useParams()
  const { isPremium, isVIP } = useUser()
  const room = getRoomById(id)

  if (!room) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold text-ink">Chambre introuvable</h1>
        <p className="mt-3 text-slate-600">
          Cette chambre n'existe pas ou n'est plus disponible.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-2 text-sm font-medium text-white"
        >
          Retour aux chambres
        </Link>
      </div>
    )
  }

  // Accès refusé aux chambres premium/VIP selon le statut utilisateur
  if (!canAccessRoom(room, isPremium, isVIP)) {
    const isVIPRoom = room.type === 'vip'
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <div className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full ${isVIPRoom ? 'bg-vip/10' : 'bg-gold/10'}`}>
          <span className={`text-3xl ${isVIPRoom ? 'text-vip' : 'text-gold'}`}>★</span>
        </div>
        <h1 className="text-3xl font-semibold text-ink">
          {isVIPRoom ? 'Accès VIP requis' : 'Accès Premium requis'}
        </h1>
        <p className="mt-3 text-slate-600">
          {isVIPRoom ? (
            <>
              La Suite VIP Mer est exclusivement réservée aux clients avec le statut{' '}
              <strong className="text-vip-dark">VIP</strong>.
            </>
          ) : (
            <>
              La Chambre XL est exclusivement réservée aux clients avec le statut{' '}
              <strong className="text-gold-dark">Premium</strong>.
            </>
          )}
        </p>
        <p className="mt-2 text-sm text-slate-400">
          {isVIPRoom
            ? 'Activez le statut VIP depuis l\'en-tête pour accéder à cette chambre.'
            : 'Activez le statut Premium depuis l\'en-tête pour accéder à cette chambre.'}
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-2 text-sm font-medium text-white"
        >
          Retour aux chambres
        </Link>
      </div>
    )
  }

  const isVIPRoom = room.type === 'vip'
  const isXL = room.premiumOnly === true && !isVIPRoom
  const isPremiumPlus = room.id === 'premium-plus'

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <nav className="text-sm text-slate-500">
        <Link to="/" className="hover:text-ink">
          Accueil
        </Link>{' '}
        / <span className="text-ink">{room.name}</span>
      </nav>

      <header className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-semibold text-ink sm:text-4xl">{room.name}</h1>
            {isVIPRoom && (
              <span className="rounded-full bg-vip px-3 py-1 text-xs font-semibold text-white">
                ★ VIP
              </span>
            )}
            {isXL && (
              <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">
                {isPremiumPlus ? '★ Premium +' : '★ Premium XL'}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-slate-500">
            {room.surface} m² · {room.bedType} · jusqu'à {room.maxGuests} personne{room.maxGuests > 1 ? 's' : ''}
          </p>
          {isVIPRoom && (
            <p className="mt-1 text-sm font-medium text-vip-dark">
              {room.pricePerNight}€ / nuit · Tarif VIP (4× tarif de base)
            </p>
          )}
          {isXL && (
            <p className="mt-1 text-sm font-medium text-gold-dark">
              {room.pricePerNight}€ / nuit · {isPremiumPlus ? 'Tarif premium (3× tarif de base)' : 'Tarif premium (2× tarif de base)'}
            </p>
          )}
        </div>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <RoomGallery images={room.images} alt={room.name} />

          <section>
            <h2 className="text-xl font-semibold text-ink">À propos de cette chambre</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{room.longDescription}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink">Équipements</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {room.amenities.map((a) => (
                <li key={a} className="flex items-start gap-3 text-sm text-slate-700">
                  <span aria-hidden className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${isVIPRoom ? 'bg-vip' : 'bg-gold'}`} />
                  {a}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl bg-cream p-6">
            <h2 className="text-xl font-semibold text-ink">Politique d'annulation</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Annulation gratuite jusqu'à 24h avant l'arrivée. Au-delà, première nuit
              facturée. Aucun acompte demandé à la réservation.
            </p>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <BookingWidget room={room} />
        </aside>
      </div>
    </div>
  )
}
