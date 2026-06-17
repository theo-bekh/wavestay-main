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
    id: 'familiale',
    name: 'Chambre Familiale',
    shortDescription: 'Chambre spacieuse de 65 m² pour 6 personnes, avec coin enfants et kitchenette, idéale pour les familles.',
    longDescription:
      "La Chambre Familiale a été conçue pour accueillir toute la famille dans le confort et la sérénité. Avec ses 65 m², elle dispose d'un espace nuit séparé avec un lit King Size et deux lits simples superposés, ainsi que d'un coin salon aménagé pour les enfants. La kitchenette équipée permet de préparer les repas des plus petits à toute heure, tandis que la salle de bain spacieuse facilite les moments du quotidien à plusieurs. Une parenthèse familiale au cœur de Paris.",
    pricePerNight: 459,
    surface: 65,
    bedType: '1 lit King Size + 2 lits simples + 2 couchettes enfants',
    maxGuests: 6,
    images: [
      'https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80',
    ],
    amenities: [
      'Wi-Fi haut débit gratuit',
      'Climatisation',
      'Kitchenette équipée',
      'Coin enfants avec jeux',
      '2 lits simples + 2 couchettes enfants',
      'TV écran plat 55"',
      'Salle de bain spacieuse',
      'Baignoire et douche séparées',
      'Coffre-fort grand format',
      'Lit bébé sur demande',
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
