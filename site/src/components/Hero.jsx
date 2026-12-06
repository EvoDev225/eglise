import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import config from '../config.js'
import { useDemande } from '../demande.jsx'
import { prochaineMesse, useMaintenant } from '../temps.js'
import { Bougie, Coeur, Fleche, Lignes, doux, ease } from './ui.jsx'

function useOrdinateur() {
  const q = '(min-width: 768px)'
  const [ok, setOk] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const f = () => setOk(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return ok
}

// SIGNATURE « l'arche de lumière » : la nef s'ouvre dans une arche qui s'élargit jusqu'à remplir l'écran,
// des rais de lumière dorés glissent dessus, puis l'enseigne descend (voir Nav) et le titre monte.
export default function Hero() {
  const h = config.hero
  const ordi = useOrdinateur()
  const maintenant = useMaintenant()
  const messe = prochaineMesse(maintenant, config.planning)
  const { allerAuxDons } = useDemande()

  const arche = ordi ? 'inset(24% 40% 0% 40% round 9999px 9999px 0px 0px)' : 'inset(30% 28% 0% 28% round 9999px 9999px 0px 0px)'

  return (
    <section
      id="haut"
      className="sur-sombre relative mt-[64px] flex min-h-[calc(100svh-64px-88px)] flex-col overflow-hidden bg-ebene text-lin lg:mt-[106px] lg:h-[calc(100svh-106px)] lg:min-h-[620px]"
      aria-label="Accueil"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: arche }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)' }}
        transition={{ duration: 1.5, delay: 0.15, ease: doux }}
      >
        <motion.img
          src={h.image}
          alt={h.alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: '50% 40%' }}
          initial={{ scale: 1.18 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, delay: 0.15, ease }}
        />
        {/* voile chaud pour la lisibilité */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(34_24_15/0.92)_0%,rgb(34_24_15/0.55)_42%,rgb(34_24_15/0.12)_75%),linear-gradient(to_right,rgb(34_24_15/0.55),transparent_60%)]" />
        <div className="absolute inset-0 bg-[rgb(143_90_46/0.18)] mix-blend-multiply" />
      </motion.div>

      {/* rais de lumière */}
      <motion.div className="pointer-events-none absolute inset-0 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.3 }} aria-hidden="true">
        <div className="rais" />
      </motion.div>

      <div className="conteneur relative mt-auto flex flex-col gap-8 pt-[72px] pb-10 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
        <div className="max-w-[760px]">
          <motion.p
            className="t-label flex items-center gap-3 text-or"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05, ease }}
          >
            <span className="h-px w-10 bg-or" />
            {config.marque.sousTitre}
          </motion.p>
          <Lignes
            as="h1"
            auto
            delai={1.15}
            lignes={h.titre}
            className="t-titre mt-4 text-[clamp(44px,11.5vw,64px)] md:text-[clamp(64px,6.6vw,108px)]"
            classeItalique="text-or"
          />
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.7, ease }}>
            <p className="mt-5 max-w-[520px] text-[16px] leading-[1.6] text-lin/85 md:text-[17.5px]">{h.texte}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => allerAuxDons('don')} className="btn btn-braise">
                <Coeur size={16} />
                {config.boutonDon}
              </button>
              <a href="#agenda" className="btn btn-verre">
                {h.boutonAgenda}
                <Fleche size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        {messe && (
          <motion.a
            href="#horaires"
            className="group flex w-full max-w-[380px] items-center gap-4 rounded-[22px] border border-lin/25 bg-ebene/45 p-4 pr-5 backdrop-blur-md transition-colors hover:bg-ebene/60 lg:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.9, ease }}
          >
            <span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-or/90 text-ebene">
              <Bougie size={24} />
            </span>
            <span className="min-w-0">
              <span className="t-label block text-[11px] text-or">{h.prochaine}</span>
              <span className="t-titre mt-1 block text-[22px] leading-tight sm:text-[25px]">
                {messe.quand} <span className="whitespace-nowrap">· {messe.heure}</span>
              </span>
              <span className="block truncate text-[13.5px] text-lin/75">
                {messe.precision ? messe.precision.charAt(0).toUpperCase() + messe.precision.slice(1) : 'Tous les horaires de la semaine'}
              </span>
            </span>
            <Fleche size={18} className="ml-auto flex-none text-or transition-transform group-hover:translate-x-1" />
          </motion.a>
        )}
      </div>
    </section>
  )
}
