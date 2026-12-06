import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// État partagé du formulaire « Dons & intentions » : les boutons du site le remplissent, le formulaire l'envoie
const Ctx = createContext(null)

const vide = {
  onglet: 'don',
  // don
  cause: null,
  frequence: null,
  moyen: null,
  // messe
  intention: null,
  pourQui: '',
  quand: null,
  // commun
  prenom: '',
}

export function DemandeProvider({ children }) {
  const [demande, setDemande] = useState(vide)

  const choisir = useCallback((champ, valeur) => setDemande((d) => ({ ...d, [champ]: valeur })), [])

  // Depuis un bouton du site : ouvre le bon onglet, pré-remplit, puis descend au formulaire
  const allerAuxDons = useCallback((onglet, champ, valeur) => {
    setDemande((d) => {
      const suite = { ...d, onglet: onglet || d.onglet }
      if (champ) suite[champ] = valeur
      return suite
    })
    requestAnimationFrame(() => document.getElementById('dons')?.scrollIntoView({ behavior: 'smooth' }))
  }, [])

  const valeur = useMemo(() => ({ demande, choisir, allerAuxDons }), [demande, choisir, allerAuxDons])
  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>
}

export const useDemande = () => useContext(Ctx)
