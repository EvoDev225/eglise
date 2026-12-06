import { useEffect, useState } from 'react'

export const JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']

// Heure au format français : 18 h 30, 7 h 00
export const heureFr = (h, m) => `${h} h ${String(m).padStart(2, '0')}`

// Date et heure courantes, rafraîchies chaque minute
export function useMaintenant() {
  const [d, setD] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setD(new Date()), 60000)
    return () => clearInterval(t)
  }, [])
  return d
}

// Prochaine messe d'après le planning (0 = dimanche … 6 = samedi)
export function prochaineMesse(maintenant, planning) {
  const minutes = maintenant.getHours() * 60 + maintenant.getMinutes()
  for (let decalage = 0; decalage < 8; decalage++) {
    const jour = (maintenant.getDay() + decalage) % 7
    for (const [h, m, precision] of planning[jour] || []) {
      if (decalage > 0 || h * 60 + m > minutes) {
        const quand = decalage === 0 ? 'Aujourd’hui' : decalage === 1 ? 'Demain' : JOURS[jour]
        return { quand, heure: heureFr(h, m), precision, dansMinutes: decalage === 0 ? h * 60 + m - minutes : null }
      }
    }
  }
  return null
}
