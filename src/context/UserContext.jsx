import { createContext, useContext, useState } from 'react'

/**
 * Contexte utilisateur simplifié pour gérer le statut premium et VIP.
 * Dans une vraie app, ce statut viendrait du backend / JWT.
 */
const UserContext = createContext(null)

export function UserProvider({ children }) {
  // État initial : non-premium. Peut être basculé via le sélecteur en header.
  const [isPremium, setIsPremium] = useState(false)
  const [isVIP, setIsVIP] = useState(false)

  return (
    <UserContext.Provider value={{ isPremium, setIsPremium, isVIP, setIsVIP }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser doit être utilisé dans un UserProvider')
  return ctx
}
