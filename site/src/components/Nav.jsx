import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import config from '../config.js'
import { useDemande } from '../demande.jsx'
import { BadgeDemo, Coeur, IconeTel, Logo, ease } from './ui.jsx'

function useDefile(seuil = 40) {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const f = () => setOk(window.scrollY > seuil)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [seuil])
  return ok
}

// Barre de navigation avec l'enseigne « suspendue » : un onglet argile qui pend sous la barre,
// descend avec un ressort au chargement, puis se replie quand on défile.
export default function Nav() {
  const defile = useDefile()
  const [ouvert, setOuvert] = useState(false)
  const { allerAuxDons } = useDemande()

  useEffect(() => {
    if (!ouvert) return
    const f = (e) => e.key === 'Escape' && setOuvert(false)
    document.addEventListener('keydown', f)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', f)
      document.body.style.overflow = ''
    }
  }, [ouvert])

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* barre utilitaire (ordinateur) */}
      <div className="hidden h-[34px] bg-ebene text-[12.5px] font-bold text-sable/85 lg:block">
        <div className="conteneur flex h-full items-center justify-end gap-6">
          {config.utilitaire.map((l) => (
            <a key={l.label} href={l.lien} className="transition-colors hover:text-or">
              {l.label}
            </a>
          ))}
          <BadgeDemo texte={config.demo} className="border-or/60 py-0.5 text-or" />
        </div>
      </div>

      {/* barre principale */}
      <div className={`relative z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${defile ? 'border-sable bg-lin/95 shadow-[0_10px_30px_-20px_rgb(34_24_15/0.6)] backdrop-blur-md' : 'border-transparent bg-lin'}`}>
        <div className="conteneur relative flex h-[64px] items-center justify-end gap-3 lg:h-[72px]">
          {/* l'enseigne suspendue */}
          <motion.a
            href="#haut"
            aria-label={`${config.marque.nom}, retour en haut`}
            className="absolute top-0 left-[var(--gouttiere)] z-10 origin-top"
            initial={{ y: '-115%', rotate: -4 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ y: { type: 'spring', stiffness: 140, damping: 11, delay: 0.9 }, rotate: { type: 'spring', stiffness: 90, damping: 6, delay: 1.0 } }}
          >
            <span
              className={`flex flex-col justify-end rounded-b-[24px] bg-argile px-5 text-lin shadow-[0_22px_40px_-22px_rgb(34_24_15/0.9)] transition-[height,padding] duration-500 lg:rounded-b-[30px] lg:px-7 ${
                defile ? 'h-[64px] pb-2.5 lg:h-[72px] lg:pb-3' : 'h-[84px] pb-3.5 sm:h-[92px] sm:pb-4 lg:h-[124px] lg:pb-6'
              }`}
            >
              <span className="flex items-center gap-3">
                <Logo className="h-7 w-7 flex-none sm:h-8 sm:w-8 lg:h-10 lg:w-10" />
                <span className="leading-none">
                  <span className="t-titre block text-[18px] leading-[1.05] sm:text-[19px] lg:text-[24px]">
                    Notre-Dame <span className="t-italique">des</span>
                    <br />
                    Flamboyants
                  </span>
                  <span className={`mt-1.5 hidden overflow-hidden text-[10.5px] sm:block font-extrabold tracking-[0.16em] text-sable uppercase transition-[max-height,opacity] duration-300 lg:text-[11px] ${defile ? 'max-h-0 opacity-0' : 'max-h-6 opacity-100'}`}>
                    {config.marque.sousTitre}
                  </span>
                </span>
              </span>
            </span>
          </motion.a>

          <nav aria-label="Navigation principale" className="hidden items-center gap-7 xl:flex">
            {config.navigation.map((l) => (
              <a key={l.label} href={l.lien} className="group relative text-[15px] font-bold text-terre">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-argile transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <div className="ml-4 hidden items-center gap-2.5 lg:flex">
            <button type="button" onClick={() => allerAuxDons('messe')} className="btn btn-contour px-5 py-[9px] text-[14px] text-argile">
              {config.boutonMesse}
            </button>
            <button type="button" onClick={() => allerAuxDons('don')} className="btn btn-braise px-5 py-[11px] text-[14px]">
              <Coeur size={15} />
              {config.boutonDon}
            </button>
          </div>

          <button
            type="button"
            className="relative z-50 grid h-11 w-11 place-items-center rounded-full border-2 border-argile text-argile xl:hidden"
            aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={ouvert}
            onClick={() => setOuvert((o) => !o)}
          >
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-[2px] w-5 rounded bg-current transition-transform duration-300 ${ouvert ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute top-1.5 left-0 h-[2px] w-5 rounded bg-current transition-opacity ${ouvert ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-[2px] w-5 rounded bg-current transition-transform duration-300 ${ouvert ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      {/* menu plein écran (téléphone et tablette) */}
      <AnimatePresence>
        {ouvert && (
          <motion.div
            className="sur-sombre fixed inset-0 z-40 flex flex-col bg-argile text-lin xl:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0 round 0 0 40px 40px)' }}
            animate={{ clipPath: 'inset(0 0 0% 0 round 0 0 0px 0px)' }}
            exit={{ clipPath: 'inset(0 0 100% 0 round 0 0 40px 40px)' }}
            transition={{ duration: 0.55, ease }}
          >
            <nav aria-label="Menu" className="gouttiere mt-[96px] flex flex-col">
              {config.navigation.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.lien}
                  onClick={() => setOuvert(false)}
                  className="t-titre border-b border-lin/20 py-3.5 text-[38px]"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="gouttiere mt-auto flex flex-col gap-3 pb-8">
              <button type="button" onClick={() => { setOuvert(false); allerAuxDons('don') }} className="btn btn-braise w-full">
                <Coeur size={16} />
                {config.boutonDon}
              </button>
              <button type="button" onClick={() => { setOuvert(false); allerAuxDons('messe') }} className="btn btn-contour w-full text-lin">
                {config.boutonMesse}
              </button>
              <a href={`tel:${config.contact.telephoneLien}`} className="mt-2 flex items-center justify-center gap-2 text-[15px] font-bold">
                <IconeTel size={16} />
                {config.contact.telephone}
              </a>
              <BadgeDemo texte={config.demo} className="mt-1 self-center border-lin/50 text-lin" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
