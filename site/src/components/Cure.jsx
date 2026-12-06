import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import config, { lienWhatsApp } from '../config.js'
import { Croix, Fleche, IconeMessage, IconePlus, Label, Lignes, PhotoArche, Reveal, ease } from './ui.jsx'

// Le mot du curé + la Parole du jour
export function Cure() {
  const c = config.cure
  return (
    <section className="bg-lin py-20 md:py-28" aria-labelledby="titre-cure">
      <div className="conteneur grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
        <div className="relative mx-auto w-full max-w-[460px]">
          <PhotoArche src={c.image} alt={c.alt} className="aspect-[4/5] w-full shadow-[var(--ombre-douce)]" />
          {/* Parole du jour, posée sur la photo */}
          <Reveal delay={0.3} className="sur-sombre relative -mt-24 ml-6 rounded-[22px] bg-olive p-6 text-lin shadow-[var(--ombre-douce)] md:-mr-10 md:ml-14">
            <p className="t-label flex items-center gap-2 text-[11px] text-or">
              <Croix className="h-3 w-3" />
              {c.parole.label}
            </p>
            <blockquote className="t-italique mt-3 text-[19px] leading-[1.45]">« {c.parole.texte} »</blockquote>
            <p className="mt-3 text-[12.5px] font-bold text-lin/75">{c.parole.reference}</p>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <Label>{c.label}</Label>
          </Reveal>
          <Lignes
            id="titre-cure"
            lignes={['« Ici, personne', 'n’est de passage. »']}
            className="t-titre mt-4 text-[clamp(40px,10vw,60px)] text-terre md:text-[clamp(56px,5.2vw,84px)]"
            classeItalique="text-argile"
          />
          {c.texte.map((p, i) => (
            <Reveal as="p" key={i} delay={0.1 + i * 0.08} className="mt-6 max-w-[560px] text-[17.5px] leading-[1.7] text-brun">
              {p}
            </Reveal>
          ))}
          <Reveal delay={0.25} className="mt-8 flex items-center gap-4">
            <span className="h-px w-12 bg-caramel" />
            <span>
              <span className="t-italique block text-[24px] text-terre">{c.signature}</span>
              <span className="text-[13.5px] font-bold text-brun">{c.role}</span>
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Sacrements() {
  const s = config.sacrements
  const [actif, setActif] = useState(0)
  return (
    <section id="sacrements" className="bg-creme py-20 md:py-28" aria-labelledby="titre-sacrements">
      <div className="conteneur grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <Label>{s.label}</Label>
          </Reveal>
          <Lignes id="titre-sacrements" lignes={s.titre} className="t-titre mt-4 text-[clamp(42px,10.5vw,60px)] text-terre md:text-[clamp(56px,5.2vw,84px)]" classeItalique="text-argile" />
          <Reveal as="p" delay={0.1} className="mt-6 max-w-[440px] text-[17px] leading-[1.65] text-brun">
            {s.texte}
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <a
              href={lienWhatsApp(`Bonjour, je souhaite préparer un sacrement (${s.liste[actif]?.titre.toLowerCase() || 'baptême'}) à la paroisse Notre-Dame des Flamboyants.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-olive"
            >
              <IconeMessage size={17} />
              {s.bouton}
              <Fleche size={16} />
            </a>
          </Reveal>
        </div>

        <ul className="flex flex-col gap-3">
          {s.liste.map((item, i) => {
            const ouvert = actif === i
            return (
              <Reveal as="li" key={item.titre} delay={i * 0.05} className={`rounded-[22px] border bg-lin transition-colors ${ouvert ? 'border-argile' : 'border-sable'}`}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left md:px-7"
                  aria-expanded={ouvert}
                  onClick={() => setActif(ouvert ? -1 : i)}
                >
                  <span>
                    <span className="t-titre block text-[26px] text-terre md:text-[30px]">{item.titre}</span>
                    <span className="mt-1 block text-[13.5px] font-bold text-argile">{item.delai}</span>
                  </span>
                  <span className={`grid h-10 w-10 flex-none place-items-center rounded-full border-2 transition-colors ${ouvert ? 'border-argile bg-argile text-lin' : 'border-sable text-argile'}`}>
                    <IconePlus size={15} className={`transition-transform duration-300 ${ouvert ? 'rotate-45' : ''}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {ouvert && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
                      <p className="max-w-[560px] px-5 pb-6 text-[16px] leading-[1.65] text-brun md:px-7">{item.texte}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
