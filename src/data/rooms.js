// Prix de base de référence pour le calcul du tarif XL (2×)
export const BASE_PRICE_REFERENCE = 189

export const rooms = [
  {
    id: 'classique',
    name: 'Chambre Classique',
    shortDescription: 'Chambre élégante de 22 m² avec lit double, idéale pour un séjour parisien tout en confort.',
    longDescription:
      "Une chambre raffinée au cœur de Paris, pensée pour le voyageur en quête d'un séjour authentique. Décoration contemporaine aux tons chauds, literie haut de gamme, et tout le nécessaire pour une nuit reposante après une journée à découvrir la capitale.",
    pricePerNight: 189,
    surface: 22,
    bedType: 'Lit double Queen Size',
    maxGuests: 2,
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80',
    ],
    amenities: [
      'Wi-Fi haut débit gratuit',
      'Climatisation',
      'TV écran plat 42"',
      'Salle de bain privative',
      'Sèche-cheveux',
      'Coffre-fort',
      'Bouteille d\'eau offerte',
    ],
  },
  {
    id: 'executive',
    name: 'Suite Exécutive',
    shortDescription: 'Suite spacieuse de 38 m² avec coin salon et vue sur la cour intérieure, parfaite pour les voyages d\'affaires.',
    longDescription:
      "Notre Suite Exécutive offre 38 m² de confort raffiné. Espace de travail dédié, coin salon avec canapé, et tous les services premium attendus pour un séjour professionnel ou un week-end privilégié à Paris.",
    pricePerNight: 289,
    surface: 38,
    bedType: 'Lit King Size',
    maxGuests: 2,
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80',
      'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80',
    ],
    amenities: [
      'Wi-Fi haut débit gratuit',
      'Climatisation',
      'Bureau et coin salon',
      'TV écran plat 55"',
      'Machine Nespresso',
      'Minibar',
      'Peignoir et chaussons',
      'Service en chambre 24/7',
    ],
  },
  {
    id: 'presidentielle',
    name: 'Suite Présidentielle',
    shortDescription: 'Suite d\'exception de 75 m² avec terrasse privée et vue panoramique sur les toits de Paris.',
    longDescription:
      "L'expérience ultime à Paris. 75 m² d'élégance avec terrasse privative offrant une vue à couper le souffle sur la capitale. Dressing, salle de bain en marbre avec baignoire îlot, et services personnalisés pour un séjour d'exception.",
    pricePerNight: 689,
    surface: 75,
    bedType: 'Lit King Size + canapé convertible',
    maxGuests: 4,
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80',
      'https://images.unsplash.com/photo-1551776235-dde6d482980b?w=1200&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80',
    ],
    amenities: [
      'Terrasse privée 20 m²',
      'Wi-Fi haut débit gratuit',
      'Climatisation',
      'Salon séparé',
      'Salle de bain en marbre',
      'Baignoire îlot',
      'TV écran plat 75"',
      'Bar privatif',
      'Conciergerie dédiée',
      'Petit-déjeuner inclus',
    ],
  },
  {
    id: 'premium-plus',
    name: 'Chambre Premium +',
    type: 'premium-plus',
    premiumOnly: true,
    shortDescription: 'Suite XXL exclusive de 80 m² avec jacuzzi privé et décoration d\'exception, réservée aux clients premium.',
    longDescription:
      "La Chambre Premium + représente le summum du luxe au sein de WaveStay. Ses 80 m² XXL entièrement repensés allient espace généreux, matériaux nobles et équipements de prestige. Profitez d'un jacuzzi privatif, d'un lit King Size XXL sur mesure, d'une double salle de bain en marbre et d'un salon séparé face aux toits de Paris. Un service de conciergerie dédié 24h/24 répond à chacune de vos demandes pour une expérience hôtelière sans pareil.",
    pricePerNight: BASE_PRICE_REFERENCE * 3,
    surface: 80,
    bedType: 'Lit King Size XXL sur mesure',
    maxGuests: 4,
    images: [
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80',
    ],
    amenities: [
      'Jacuzzi privé',
      'Chambre XXL 80 m²',
      'Accès exclusif clients premium',
      'Wi-Fi haut débit dédié fibre',
      'Climatisation & purificateur d\'air premium',
      'Double salle de bain en marbre',
      'Salon séparé avec canapé grand confort',
      'TV OLED 85"',
      'Bar privatif & cave à vins',
      'Machine Nespresso & minibar grand cru',
      'Peignoir, chaussons & kit soins luxe',
      'Conciergerie dédiée 24/7',
      'Petit-déjeuner gastronomique inclus',
      'Transfert aéroport offert',
    ],
  },
  {
    id: 'xl',
    name: 'Chambre XL Premium',
    type: 'xl',
    premiumOnly: true,
    shortDescription: 'Chambre XL exclusive de 55 m² réservée aux clients premium, avec espace lounging et vue sur Paris.',
    longDescription:
      "La Chambre XL Premium est notre nouvelle référence en matière de confort exclusif. Conçue spécialement pour nos clients premium, elle offre 55 m² repensés pour allier espace, élégance et services sur mesure. Grand lit King Size, coin salon avec canapé, vue dégagée sur les toits parisiens et accès prioritaire à tous les services de l'hôtel.",
    pricePerNight: BASE_PRICE_REFERENCE * 2,
    surface: 55,
    bedType: 'Lit King Size XL',
    maxGuests: 3,
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80',
    ],
    amenities: [
      'Accès réservé clients premium',
      'Wi-Fi haut débit dédié',
      'Climatisation & purificateur d\'air',
      'Coin salon privé',
      'TV OLED 65"',
      'Machine Nespresso & minibar premium',
      'Peignoir, chaussons & kit soins',
      'Service en chambre 24/7 prioritaire',
      'Petit-déjeuner inclus',
      'Transfert aéroport offert',
    ],
  },
  {
    id: 'suite-familiale-a',
    name: 'Suite Familiale Vue Mer A',
    type: 'family-suite',
    premiumOnly: true,
    shortDescription: 'Suite familiale premium de 95 m² avec vue mer panoramique et jacuzzi privé, idéale pour une famille de 4 personnes.',
    longDescription:
      "La Suite Familiale Vue Mer A est un espace d'exception pensé pour les familles exigeantes. Ses 95 m² baignés de lumière naturelle offrent une vue mer panoramique à couper le souffle depuis chaque pièce. Deux chambres séparées (une King Size et une twin) permettent à chacun de profiter d'un espace intime, tandis que le vaste salon commun invite au repos. Sur la terrasse privée, le jacuzzi privé face à l'horizon marin achève d'en faire une adresse inoubliable. Réservée aux clients premium, cette suite conjugue confort familial et luxe absolu.",
    pricePerNight: BASE_PRICE_REFERENCE * 4,
    surface: 95,
    bedType: 'Lit King Size + 2 lits simples',
    maxGuests: 4,
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80',
    ],
    amenities: [
      'Vue mer panoramique',
      'Jacuzzi privé en terrasse',
      'Suite familiale 95 m²',
      'Accès exclusif clients premium',
      'Deux chambres séparées',
      'Terrasse privée face à la mer',
      'Wi-Fi haut débit dédié fibre',
      'Climatisation & purificateur d\'air premium',
      'Double salle de bain',
      'Salon familial séparé',
      'TV OLED 75" dans chaque chambre',
      'Machine Nespresso & minibar grand cru',
      'Peignoirs & kit soins luxe pour tous',
      'Conciergerie dédiée 24/7',
      'Petit-déjeuner gastronomique inclus',
    ],
  },
  {
    id: 'suite-familiale-b',
    name: 'Suite Familiale Vue Mer B',
    type: 'family-suite',
    premiumOnly: true,
    shortDescription: 'Suite familiale premium de 95 m² avec vue mer et jacuzzi privé, réservée aux clients premium pour une famille de 4 personnes.',
    longDescription:
      "La Suite Familiale Vue Mer B est le pendant de la Suite A, offrant la même expérience de luxe familial face à la mer. Ses 95 m² lumineux avec vue mer directe depuis le salon et les chambres, son jacuzzi privé sur la terrasse et ses deux chambres séparées en font le choix idéal pour une famille de 4 souhaitant profiter du grand large dans un cadre résolument premium. Deux suites côte à côte peuvent être réservées simultanément pour accueillir deux familles lors d'un séjour commun.",
    pricePerNight: BASE_PRICE_REFERENCE * 4,
    surface: 95,
    bedType: 'Lit King Size + 2 lits simples',
    maxGuests: 4,
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&q=80',
    ],
    amenities: [
      'Vue mer panoramique',
      'Jacuzzi privé en terrasse',
      'Suite familiale 95 m²',
      'Accès exclusif clients premium',
      'Deux chambres séparées',
      'Terrasse privée face à la mer',
      'Wi-Fi haut débit dédié fibre',
      'Climatisation & purificateur d\'air premium',
      'Double salle de bain',
      'Salon familial séparé',
      'TV OLED 75" dans chaque chambre',
      'Machine Nespresso & minibar grand cru',
      'Peignoirs & kit soins luxe pour tous',
      'Conciergerie dédiée 24/7',
      'Petit-déjeuner gastronomique inclus',
    ],
  },
]

export function getRoomById(id) {
  return rooms.find((room) => room.id === id)
}

/**
 * Retourne les chambres accessibles selon le statut premium de l'utilisateur.
 * Les chambres de type XL (premiumOnly: true) sont exclues pour les non-premium.
 */
export function getAvailableRooms(isPremium = false) {
  return rooms.filter((room) => !room.premiumOnly || isPremium)
}

/**
 * Vérifie si une chambre est accessible à un utilisateur.
 * Renvoie false si la chambre est premiumOnly et l'utilisateur non-premium.
 */
export function canAccessRoom(room, isPremium = false) {
  if (!room) return false
  return !room.premiumOnly || isPremium
}
